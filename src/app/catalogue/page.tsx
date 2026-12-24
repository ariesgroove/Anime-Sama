import Link from "next/link";
import AnimeCardGrid from "@/components/anime-card-grid";
import AnimeSearchForm from "@/components/anime-search-form";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { ANIME_GENRES, searchAnime } from "@/lib/anilist";

interface CataloguePageProps {
  searchParams: Promise<{ q?: string | string[]; genre?: string | string[] }>;
}

export default async function CataloguePage({
  searchParams,
}: CataloguePageProps) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const genre = ANIME_GENRES.find((item) => item === params.genre) ?? null;
  const result = await searchAnime(query, genre);

  return (
    <>
      <SiteHeader activePage="catalogue" />
      <main className="inner-page">
        <section aria-labelledby="catalogue-title" className="inner-page-heading">
          <p className="eyebrow">Le catalogue Sama</p>
          <h1 id="catalogue-title">
            Trouve ton prochain
            <br />
            <span>anime coup de cœur.</span>
          </h1>
          <p className="inner-page-description">
            Explore les séries du moment ou cherche un titre précis.
          </p>
        </section>

        <AnimeSearchForm defaultValue={query} id="catalogue-search" />

        <section aria-labelledby="results-title" className="catalogue-results">
          <div className="suggestions-heading">
            <div>
              <p className="eyebrow">
                {query
                  ? "Résultats de recherche"
                  : genre
                    ? "Sélection par genre"
                    : "En cours de diffusion"}
              </p>
              <h2 id="results-title">
                {query
                  ? `Pour « ${query} »`
                  : genre
                    ? genre
                    : "À découvrir maintenant"}
              </h2>
            </div>
            {result.status === "success" && (
              <span className="section-index">
                {result.anime.length} TITRES
              </span>
            )}
          </div>

          <form action="/catalogue" className="genre-filter-form" method="get">
            {query && <input name="q" type="hidden" value={query} />}
            <label htmlFor="catalogue-genre">Genre</label>
            <select
              defaultValue={genre ?? ""}
              id="catalogue-genre"
              name="genre"
            >
              <option value="">Tous les genres</option>
              {ANIME_GENRES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <button type="submit">Filtrer</button>
          </form>

          {result.status === "error" ? (
            <div className="feedback-panel" role="alert">
              <span aria-hidden="true" className="feedback-mark">
                !
              </span>
              <div>
                <h3>Le catalogue ne répond pas.</h3>
                <p>{result.message}</p>
              </div>
            </div>
          ) : result.anime.length === 0 ? (
            <div className="feedback-panel" role="status">
              <div>
                <h3>Aucun anime trouvé.</h3>
                <p>Essaie un autre titre ou sélectionne un autre genre.</p>
              </div>
                {(query || genre) && (
                <Link className="feedback-link" href="/catalogue">
                    Réinitialiser la recherche
                </Link>
              )}
            </div>
          ) : (
            <AnimeCardGrid anime={result.anime} />
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
