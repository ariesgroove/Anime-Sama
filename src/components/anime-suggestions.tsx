import Link from "next/link";
import { getAnimeSuggestions } from "@/lib/anilist";
import AnimeSuggestionList from "@/components/anime-suggestion-list";

export default async function AnimeSuggestions() {
  const result = await getAnimeSuggestions();

  return (
    <section
      aria-labelledby="suggestions-title"
      className="suggestions-section popular-section"
      id="suggestions"
    >
      <div className="suggestions-heading">
        <div>
          <p className="eyebrow">Tendances · sélection AniList</p>
          <h2 id="suggestions-title">Populaires en ce moment</h2>
        </div>
        <Link className="suggestions-view-all" href="/catalogue">
          Tout voir <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <AnimeSuggestionList result={result} />

      <p className="data-credit">
        Anime tendance · Données via AniList
      </p>
    </section>
  );
}
