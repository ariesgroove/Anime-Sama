"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { AnimeSuggestion } from "@/lib/anilist";

interface AnimeSpotlightCarouselProps {
  anime: AnimeSuggestion[];
}

export default function AnimeSpotlightCarousel({
  anime,
}: AnimeSpotlightCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeAnime = anime[activeIndex];
  const backdropUrl = activeAnime?.bannerUrl ?? activeAnime?.imageUrl;
  const mobilePoster = activeAnime?.imageUrl
    ? getImageProps({
        alt: "",
        fill: true,
        sizes: "100vw",
        src: activeAnime.imageUrl,
      }).props
    : null;

  useEffect(() => {
    if (
      isPaused ||
      anime.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % anime.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [anime.length, isPaused]);

  if (!activeAnime || !backdropUrl) {
    return null;
  }

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + anime.length) % anime.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % anime.length);
  }

  return (
    <section
      aria-label="Sélection d’anime à la une"
      className="spotlight-carousel"
    >
      <div
        aria-live="off"
        aria-label={`À la une : ${activeAnime.title}`}
        role="group"
        aria-roledescription="diapositive"
        className="spotlight-slide"
        key={activeAnime.id}
      >
        <picture className="spotlight-picture">
          {mobilePoster?.srcSet && (
            <source
              media="(max-width: 700px)"
              sizes={mobilePoster.sizes}
              srcSet={mobilePoster.srcSet}
            />
          )}
          <Image
            alt=""
            className="spotlight-image"
            fill
            loading={activeIndex === 0 ? "eager" : "lazy"}
            sizes="100vw"
            src={backdropUrl}
          />
        </picture>
        <span aria-hidden="true" className="spotlight-wash" />
        <span aria-hidden="true" className="spotlight-stamp">
          <span>TENDANCE</span>
          <strong>À VOIR</strong>
          <span>SAMA PICK</span>
        </span>

        <div aria-labelledby="spotlight-title" className="spotlight-content">
          <p className="spotlight-kicker">
            <span aria-hidden="true" className="spotlight-dot" />
            La tendance du moment
          </p>
          <h1 className="spotlight-title" id="spotlight-title">
            {activeAnime.title}
          </h1>
          <p className="spotlight-description">
            {activeAnime.synopsis ?? "Résumé indisponible pour le moment."}
          </p>
          <div
            aria-label="Informations sur l’anime"
            className="spotlight-meta"
            role="group"
          >
            {activeAnime.score !== null && (
              <span className="spotlight-fact spotlight-rating">
                <span aria-hidden="true">★</span> {activeAnime.score.toFixed(1)}
              </span>
            )}
            {activeAnime.year !== null && (
              <span className="spotlight-fact">{activeAnime.year}</span>
            )}
            {activeAnime.episodes !== null && (
              <span className="spotlight-fact">
                {activeAnime.episodes}{" "}
                {activeAnime.episodes > 1 ? "épisodes" : "épisode"}
              </span>
            )}
            {activeAnime.genres.slice(0, 3).map((genre) => (
              <span className="spotlight-fact spotlight-genre" key={genre}>
                {genre}
              </span>
            ))}
          </div>
          <div className="spotlight-actions">
            <Link className="primary-link spotlight-cta" href="/catalogue">
              <span aria-hidden="true" className="spotlight-play-mark">
                ▶
              </span>
              Explorer le catalogue <span aria-hidden="true">↗</span>
            </Link>
            <div
              aria-label="Commandes du carrousel"
              className="spotlight-controls"
              role="group"
            >
              <button
                aria-label="Anime précédent"
                className="spotlight-control"
                onClick={showPrevious}
                type="button"
              >
                <span aria-hidden="true">←</span>
              </button>
              <div
                aria-label="Choisir un anime"
                className="spotlight-pagination"
                role="group"
              >
                {anime.map((item, index) => (
                  <button
                    aria-current={index === activeIndex ? "true" : undefined}
                    aria-label={`Afficher ${item.title}`}
                    className={`spotlight-dot-button${index === activeIndex ? " is-active" : ""}`}
                    key={item.id}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  />
                ))}
              </div>
              <button
                aria-label={
                  isPaused
                    ? "Reprendre le carrousel"
                    : "Mettre le carrousel en pause"
                }
                aria-pressed={isPaused}
                className="spotlight-control"
                onClick={() => setIsPaused((paused) => !paused)}
                type="button"
              >
                <span aria-hidden="true">{isPaused ? "▶" : "Ⅱ"}</span>
              </button>
              <button
                aria-label="Anime suivant"
                className="spotlight-control"
                onClick={showNext}
                type="button"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
