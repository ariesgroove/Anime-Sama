"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import type { AnimeSuggestion } from "@/lib/anilist";

interface AnimeCardGridProps {
  anime: AnimeSuggestion[];
}

export default function AnimeCardGrid({ anime }: AnimeCardGridProps) {
  const { favorites, available, hydrated } = useFavorites();
  const [message, setMessage] = useState("");

  function handleFavorite(animeItem: AnimeSuggestion) {
    try {
      toggleFavorite(animeItem);
      setMessage(
        favorites.some((favorite) => favorite.id === animeItem.id)
          ? `${animeItem.title} retiré des favoris.`
          : `${animeItem.title} ajouté aux favoris.`,
      );
    } catch (error) {
      console.error("Could not update local anime favorites.", error);
      setMessage("Impossible d’enregistrer les favoris sur cet appareil.");
    }
  }

  if (hydrated && !available) {
    return (
      <>
        <p className="feedback-panel" role="alert">
          Le stockage local est indisponible. Les favoris ne peuvent pas être
          chargés sur cet appareil.
        </p>
        <AnimeCards
          anime={anime}
          favoriteIds={new Set()}
          onToggleFavorite={handleFavorite}
          storageAvailable={false}
        />
      </>
    );
  }

  return (
    <>
      {message && (
        <p aria-live="polite" className="sr-only">
          {message}
        </p>
      )}
      <AnimeCards
        anime={anime}
        favoriteIds={new Set(favorites.map((favorite) => favorite.id))}
        onToggleFavorite={handleFavorite}
      />
    </>
  );
}

function AnimeCards({
  anime,
  favoriteIds,
  onToggleFavorite,
  storageAvailable = true,
}: {
  anime: AnimeSuggestion[];
  favoriteIds: Set<number>;
  onToggleFavorite: (anime: AnimeSuggestion) => void;
  storageAvailable?: boolean;
}) {
  return (
    <div className="anime-grid">
      {anime.map((item, index) => {
        const isFavorite = favoriteIds.has(item.id);

        return (
          <article className="anime-card" key={item.id}>
            <Link
              aria-label={`Voir la fiche de ${item.title}`}
              className="anime-card-link"
              href={`/anime/${item.id}`}
            >
              <div className="poster-wrap">
                {item.imageUrl ? (
                  <Image
                    alt={`Affiche de ${item.title}`}
                    className="poster-image"
                    fill
                    sizes="(max-width: 480px) calc((100vw - 44px) / 2), (max-width: 700px) calc((100vw - 66px) / 3), (max-width: 1100px) calc((100vw - 126px) / 4), (max-width: 1352px) calc((100vw - 162px) / 6), 198px"
                    src={item.imageUrl}
                  />
                ) : (
                  <div className="poster-placeholder">
                    <span>SÉLECTION SAMA</span>
                    <strong>{item.title}</strong>
                  </div>
                )}
                <span className="poster-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.score !== null && (
                  <span className="score-badge">
                    <span aria-hidden="true">★</span> {item.score.toFixed(1)}
                  </span>
                )}
              </div>

              <div className="anime-details">
                <div className="anime-meta">
                  {item.year !== null && <span>{item.year}</span>}
                  {item.episodes !== null && (
                    <span>{item.episodes} épisodes</span>
                  )}
                </div>
                <h3>{item.title}</h3>
                {item.synopsis && (
                  <p className="anime-synopsis">{item.synopsis}</p>
                )}
                <span className="card-link">
                  Voir la fiche <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>

            <button
              aria-label={
                isFavorite
                  ? `Retirer ${item.title} des favoris`
                  : `Ajouter ${item.title} aux favoris`
              }
              aria-pressed={isFavorite}
              className={`favorite-toggle${isFavorite ? " is-favorite" : ""}`}
              onClick={() => onToggleFavorite(item)}
              disabled={!storageAvailable}
              type="button"
            >
              <svg
                aria-hidden="true"
                fill={isFavorite ? "currentColor" : "none"}
                height="17"
                viewBox="0 0 24 24"
                width="17"
              >
                <path
                  d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
              </svg>
            </button>
          </article>
        );
      })}
    </div>
  );
}
