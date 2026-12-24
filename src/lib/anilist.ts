import { cacheLife } from "next/cache";

export interface AnimeSuggestion {
  id: number;
  title: string;
  imageUrl: string | null;
  bannerUrl?: string | null;
  score: number | null;
  year: number | null;
  episodes: number | null;
  synopsis: string | null;
  genres: string[];
  status: string | null;
  trailerUrl: string | null;
}

export const ANIME_GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Ecchi",
  "Fantasy",
  "Horror",
  "Mahou Shoujo",
  "Mecha",
  "Music",
  "Mystery",
  "Psychological",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Thriller",
] as const;

export type AnimeGenre = (typeof ANIME_GENRES)[number];

export type AnimeSuggestionsResult =
  | { status: "success"; anime: AnimeSuggestion[] }
  | { status: "error"; message: string };

export type AnimeDetailsResult =
  | { status: "success"; anime: AnimeSuggestion }
  | { status: "not-found" }
  | { status: "error"; message: string };

const ANILIST_API = "https://graphql.anilist.co";
const ANIME_FIELDS = `
  id
  title { english romaji native }
  coverImage { extraLarge large medium }
  bannerImage
  averageScore
  seasonYear
  startDate { year }
  episodes
  description
  genres
  status
  trailer { site id }
`;
const ANIME_LIST_QUERY = `
  query AnimeList($page: Int!, $perPage: Int!, $search: String, $genres: [String], $sort: [MediaSort!]!) {
    Page(page: $page, perPage: $perPage) {
      media(type: ANIME, sort: $sort, isAdult: false, search: $search, genre_in: $genres) {
        ${ANIME_FIELDS}
      }
    }
  }
`;
const ANIME_DETAILS_QUERY = `
  query AnimeDetails($id: Int!) {
    Media(id: $id, type: ANIME) {
      ${ANIME_FIELDS}
    }
  }
`;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : null;
}

function safeImageUrl(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      /^s[1-4]\.anilist\.co$/.test(url.hostname)
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function cleanDescription(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const description = value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(?:p|div|li)>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return description || null;
}

function toAnimeSuggestion(value: unknown): AnimeSuggestion | null {
  const anime = asRecord(value);
  const title = asRecord(anime?.title);

  if (
    !anime ||
    typeof anime.id !== "number" ||
    !Number.isSafeInteger(anime.id) ||
    anime.id < 1
  ) {
    return null;
  }

  const animeTitle = [title?.english, title?.romaji, title?.native].find(
    (candidate): candidate is string =>
      typeof candidate === "string" && candidate.trim().length > 0,
  );

  if (!animeTitle) {
    return null;
  }

  const coverImage = asRecord(anime.coverImage);
  const startDate = asRecord(anime.startDate);
  const trailer = asRecord(anime.trailer);
  const score =
    typeof anime.averageScore === "number" &&
    Number.isFinite(anime.averageScore) &&
    anime.averageScore >= 0 &&
    anime.averageScore <= 100
      ? anime.averageScore / 10
      : null;
  const year =
    typeof anime.seasonYear === "number"
      ? anime.seasonYear
      : typeof startDate?.year === "number"
        ? startDate.year
        : null;
  const trailerUrl =
    trailer?.site === "youtube" &&
    typeof trailer.id === "string" &&
    trailer.id.length > 0
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(trailer.id)}`
      : null;
  const statuses: Record<string, string> = {
    FINISHED: "Terminé",
    RELEASING: "En cours",
    NOT_YET_RELEASED: "À venir",
    CANCELLED: "Annulé",
    HIATUS: "En pause",
  };

  return {
    id: anime.id,
    title: animeTitle.trim(),
    imageUrl:
      safeImageUrl(coverImage?.extraLarge) ??
      safeImageUrl(coverImage?.large) ??
      safeImageUrl(coverImage?.medium),
    bannerUrl: safeImageUrl(anime.bannerImage),
    score,
    year:
      typeof year === "number" && Number.isFinite(year) ? year : null,
    episodes:
      typeof anime.episodes === "number" &&
      Number.isFinite(anime.episodes) &&
      anime.episodes >= 0
        ? anime.episodes
        : null,
    synopsis: cleanDescription(anime.description),
    genres: Array.isArray(anime.genres)
      ? anime.genres.filter(
          (genre): genre is string => typeof genre === "string",
        )
      : [],
    status:
      typeof anime.status === "string" ? (statuses[anime.status] ?? null) : null,
    trailerUrl,
  };
}

function getGraphQLErrors(payload: unknown): string[] {
  const errors = asRecord(payload)?.errors;
  if (!Array.isArray(errors)) {
    return [];
  }

  return errors.flatMap((error) => {
    const message = asRecord(error)?.message;
    return typeof message === "string" ? [message] : [];
  });
}

async function requestAniList(
  query: string,
  variables: Record<string, string | number | null | string[]>,
): Promise<unknown> {
  let response: Response;

  try {
    response = await fetch(ANILIST_API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(10000),
    });
  } catch (error) {
    console.error(
      "AniList request failed.",
      error instanceof Error ? error.message : error,
    );
    throw new Error("AniList is unavailable.");
  }

  if (!response.ok) {
    console.error(`AniList request returned ${response.status}.`);
    throw new Error(
      response.status === 429
        ? "AniList is receiving too many requests."
        : "AniList returned an unsuccessful response.",
    );
  }

  try {
    const payload: unknown = await response.json();
    const errors = getGraphQLErrors(payload);
    if (errors.length > 0) {
      console.error("AniList returned GraphQL errors.", errors);
      throw new Error("AniList could not complete the request.");
    }
    return payload;
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("AniList")) {
      throw error;
    }

    console.error(
      "AniList returned invalid JSON.",
      error instanceof Error ? error.message : error,
    );
    throw new Error("AniList returned an invalid response.");
  }
}

function getUserFacingError(error: unknown): string {
  if (error instanceof Error && error.message.includes("too many requests")) {
    return "AniList est très sollicité. Réessaie dans un instant.";
  }
  if (error instanceof Error && error.message.includes("invalid response")) {
    return "La réponse du catalogue est invalide pour le moment.";
  }

  return "Le catalogue AniList est indisponible pour le moment. Réessaie bientôt.";
}

async function fetchAnimeList(
  search: string | null,
  genre: AnimeGenre | null,
): Promise<AnimeSuggestionsResult> {
  try {
    const payload = await requestAniList(ANIME_LIST_QUERY, {
      page: 1,
      perPage: search || genre ? 18 : 6,
      search,
      genres: genre ? [genre] : null,
      sort: [search ? "SEARCH_MATCH" : "TRENDING_DESC"],
    });
    const media = asRecord(asRecord(payload)?.data);
    const page = asRecord(media?.Page);
    const data = page?.media;

    if (!Array.isArray(data)) {
      console.error("AniList response did not contain an anime list.");
      return {
        status: "error",
        message: "La réponse du catalogue est invalide pour le moment.",
      };
    }

    const anime = data
      .map(toAnimeSuggestion)
      .filter((suggestion): suggestion is AnimeSuggestion => suggestion !== null);

    if (data.length > 0 && anime.length === 0) {
      console.error("AniList returned anime entries with an invalid shape.");
      return {
        status: "error",
        message: "La réponse du catalogue est invalide pour le moment.",
      };
    }

    return { status: "success", anime };
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("could not complete the request")
    ) {
      return {
        status: "error",
        message: "AniList n’a pas pu traiter la demande. Réessaie bientôt.",
      };
    }
    return { status: "error", message: getUserFacingError(error) };
  }
}

export async function getAnimeSuggestions(): Promise<AnimeSuggestionsResult> {
  "use cache";

  const result = await fetchAnimeList(null, null);
  if (result.status === "success") {
    cacheLife("hours");
  } else {
    cacheLife("seconds");
  }
  return result;
}

export async function searchAnime(
  query: string,
  genre: AnimeGenre | null = null,
): Promise<AnimeSuggestionsResult> {
  "use cache";

  const normalizedQuery = query.trim().slice(0, 100);
  const result = await fetchAnimeList(normalizedQuery || null, genre);
  if (result.status === "success") {
    cacheLife("hours");
  } else {
    cacheLife("seconds");
  }
  return result;
}

export async function getAnimeDetails(
  id: number,
): Promise<AnimeDetailsResult> {
  "use cache";

  try {
    const payload = await requestAniList(ANIME_DETAILS_QUERY, { id });
    const data = asRecord(asRecord(payload)?.data);

    if (data?.Media === null) {
      cacheLife("hours");
      return { status: "not-found" };
    }

    const anime = toAnimeSuggestion(data?.Media);
    if (!anime) {
      console.error(`AniList returned an invalid shape for anime ${id}.`);
      cacheLife("seconds");
      return {
        status: "error",
        message: "La réponse de la fiche est invalide pour le moment.",
      };
    }

    cacheLife("hours");
    return { status: "success", anime };
  } catch (error) {
    cacheLife("seconds");
    if (
      error instanceof Error &&
      error.message.includes("could not complete the request")
    ) {
      return {
        status: "error",
        message: "AniList n’a pas pu charger cette fiche. Réessaie bientôt.",
      };
    }
    return {
      status: "error",
      message: "La fiche est indisponible pour le moment. Réessaie bientôt.",
    };
  }
}
