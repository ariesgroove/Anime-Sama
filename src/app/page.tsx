import { Suspense } from "react";
import Link from "next/link";
import AnimeSpotlight from "@/components/anime-spotlight";
import AnimeSuggestions from "@/components/anime-suggestions";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

function SuggestionsSkeleton() {
  return (
    <section
      aria-label="Chargement des suggestions anime"
      aria-busy="true"
      className="suggestions-section"
      id="suggestions"
    >
      <div className="suggestions-heading">
        <div>
          <p className="eyebrow">Tendances · sélection AniList</p>
          <h2>Populaires en ce moment</h2>
        </div>
        <Link className="suggestions-view-all" href="/catalogue">
          Tout voir <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="anime-grid">
        {Array.from({ length: 6 }, (_, index) => (
          <div className="anime-skeleton" key={index}>
            <div className="skeleton-poster" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-line-short" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Suspense
          fallback={
            <section
              aria-busy="true"
              aria-label="Chargement de la sélection à la une"
              className="spotlight-carousel spotlight-loading"
            >
              <span>Préparation de la sélection...</span>
            </section>
          }
        >
          <AnimeSpotlight />
        </Suspense>

        <Suspense fallback={<SuggestionsSkeleton />}>
          <AnimeSuggestions />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
