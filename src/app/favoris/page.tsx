import FavoriteCollection from "@/components/favorite-collection";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function FavoritesPage() {
  return (
    <>
      <SiteHeader activePage="favorites" />
      <main className="inner-page">
        <section aria-labelledby="favorites-title" className="inner-page-heading">
          <p className="eyebrow">Ta collection personnelle</p>
          <h1 id="favorites-title">
            Tes anime,
            <br />
            <span>tes favoris.</span>
          </h1>
          <p className="inner-page-description">
            Tous les titres que tu as gardés pour plus tard, réunis au même
            endroit.
          </p>
        </section>

        <section aria-label="Anime favoris" className="catalogue-results">
          <FavoriteCollection />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
