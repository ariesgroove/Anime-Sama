import Link from "next/link";
import AnimeCardGrid from "@/components/anime-card-grid";
import type { AnimeSuggestionsResult } from "@/lib/anilist";

interface AnimeSuggestionListProps {
  result: AnimeSuggestionsResult;
}

export default function AnimeSuggestionList({
  result,
}: AnimeSuggestionListProps) {
  if (result.status === "error") {
    return (
      <div className="feedback-panel" role="alert">
        <span aria-hidden="true" className="feedback-mark">
          !
        </span>
        <div>
          <h3>On n’a pas pu charger la sélection.</h3>
          <p>{result.message}</p>
        </div>
        <Link className="feedback-link" href="/catalogue">
          Ouvrir le catalogue
        </Link>
      </div>
    );
  }

  if (result.anime.length === 0) {
    return (
      <p className="feedback-panel" role="status">
        Aucune suggestion n’est disponible pour le moment.
        <Link className="feedback-link" href="/catalogue">
          Explorer le catalogue
        </Link>
      </p>
    );
  }

  return <AnimeCardGrid anime={result.anime} />;
}
