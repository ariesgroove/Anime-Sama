import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getAnimeDetails } from "@/lib/anilist";

interface AnimePageProps {
  params: Promise<{ id: string }>;
}

export default async function AnimePage({ params }: AnimePageProps) {
  const { id: rawId } = await params;
  const id = Number(rawId);

  if (!Number.isSafeInteger(id) || id < 1) {
    return <AnimeUnavailable message="Cette fiche anime est introuvable." />;
  }

  const result = await getAnimeDetails(id);

  if (result.status === "not-found") {
    return <AnimeUnavailable message="Cette fiche anime est introuvable." />;
  }

  if (result.status === "error") {
    return <AnimeUnavailable message={result.message} />;
  }

  const { anime } = result;

  return (
    <>
      <SiteHeader />
      <main className="inner-page anime-detail-page">
        <Link className="back-link" href="/catalogue">
          <span aria-hidden="true">←</span> Retour au catalogue
        </Link>

        <article className="anime-detail">
          <div className="detail-poster">
            {anime.imageUrl ? (
              <Image
                alt={`Affiche de ${anime.title}`}
                className="poster-image"
                fill
                priority
                sizes="(max-width: 700px) 72vw, 340px"
                src={anime.imageUrl}
              />
            ) : (
              <div className="poster-placeholder">
                <span>SÉLECTION SAMA</span>
                <strong>{anime.title}</strong>
              </div>
            )}
          </div>

          <div className="detail-copy">
            <p className="eyebrow">Fiche anime · #{anime.id}</p>
            <h1>{anime.title}</h1>
            <div className="detail-meta">
              {anime.year !== null && <span>{anime.year}</span>}
              {anime.episodes !== null && (
                <span>{anime.episodes} épisodes</span>
              )}
              {anime.status && <span>{anime.status}</span>}
              {anime.score !== null && (
                <span className="detail-score">
                  <span aria-hidden="true">★</span> {anime.score.toFixed(1)}
                </span>
              )}
            </div>

            {anime.genres.length > 0 && (
              <ul aria-label="Genres" className="genre-list">
                {anime.genres.map((genre) => (
                  <li key={genre}>{genre}</li>
                ))}
              </ul>
            )}

            <section aria-labelledby="synopsis-title" className="synopsis">
              <h2 id="synopsis-title">Synopsis</h2>
              <p>{anime.synopsis || "Aucun synopsis n’est disponible."}</p>
            </section>

            {getYouTubeEmbedUrl(anime.trailerUrl) && (
              <section aria-labelledby="trailer-title" className="trailer-section">
                <h2 id="trailer-title">Bande-annonce</h2>
                <iframe
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="trailer-player"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={getYouTubeEmbedUrl(anime.trailerUrl) ?? undefined}
                  title={`Bande-annonce de ${anime.title}`}
                />
              </section>
            )}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

function getYouTubeEmbedUrl(trailerUrl: string | null): string | null {
  if (!trailerUrl) {
    return null;
  }

  try {
    const url = new URL(trailerUrl);
    const videoId = url.searchParams.get("v");

    return url.hostname === "www.youtube.com" &&
      url.pathname === "/watch" &&
      videoId &&
      /^[\w-]{11}$/.test(videoId)
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : null;
  } catch {
    return null;
  }
}

function AnimeUnavailable({ message }: { message: string }) {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <section className="feedback-panel" role="status">
          <div>
            <h1>La fiche est indisponible.</h1>
            <p>{message}</p>
          </div>
          <Link className="feedback-link" href="/catalogue">
            Revenir au catalogue
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
