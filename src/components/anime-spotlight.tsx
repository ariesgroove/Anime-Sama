import Link from "next/link";
import { getAnimeSuggestions } from "@/lib/anilist";
import AnimeSpotlightCarousel from "@/components/anime-spotlight-carousel";

export default async function AnimeSpotlight() {
  const result = await getAnimeSuggestions();
  const featuredAnime =
    result.status === "success"
      ? result.anime
          .filter(
            (anime) =>
              anime.imageUrl !== null ||
              (anime.bannerUrl !== null && anime.bannerUrl !== undefined),
          )
          .slice(0, 5)
      : [];

  if (result.status === "error" || featuredAnime.length === 0) {
    return (
      <section
        aria-label="Sélection à la une"
        className="spotlight-carousel spotlight-empty"
        role="status"
      >
        <div>
          <p className="eyebrow">Sama Anime · Tendances</p>
          <h1>
            {result.status === "error"
              ? "La sélection du moment est indisponible."
              : "Aucune affiche n’est disponible pour le moment."}
          </h1>
          {result.status === "error" && <p>{result.message}</p>}
          <Link className="primary-link" href="/catalogue">
            Explorer le catalogue <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    );
  }

  return <AnimeSpotlightCarousel anime={featuredAnime} />;
}
