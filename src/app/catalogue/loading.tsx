import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function CatalogueLoading() {
  return (
    <>
      <SiteHeader activePage="catalogue" />
      <main className="inner-page">
        <section
          aria-label="Chargement du catalogue"
          aria-busy="true"
          className="catalogue-results"
        >
          <div className="anime-grid">
            {Array.from({ length: 12 }, (_, index) => (
              <div className="anime-skeleton" key={index}>
                <div className="skeleton-poster" />
                <div className="skeleton-line" />
                <div className="skeleton-line skeleton-line-short" />
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
