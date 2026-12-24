"use client";

import Link from "next/link";
import AnimeCardGrid from "@/components/anime-card-grid";
import { useFavorites } from "@/lib/favorites";

export default function FavoriteCollection() {
  const { favorites, available, hydrated } = useFavorites();

  if (!hydrated) {
    return (
      <div aria-busy="true" className="feedback-panel">
        Chargement de tes favoris...
      </div>
    );
  }

  if (!available) {
    return (
      <div className="feedback-panel" role="alert">
        Le stockage local est indisponible. Tes favoris ne peuvent pas être
        chargés sur cet appareil.
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="empty-favorites">
        <span aria-hidden="true" className="empty-favorites-icon">
          ♡
        </span>
        <h2>Ta watchlist commence ici.</h2>
        <p>
          Ajoute un anime à tes favoris depuis le catalogue pour le retrouver
          rapidement.
        </p>
        <Link className="primary-link" href="/catalogue">
          Explorer le catalogue <span aria-hidden="true">↗</span>
        </Link>
      </div>
    );
  }

  return <AnimeCardGrid anime={favorites} />;
}
