import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function AnimeLoading() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <section
          aria-busy="true"
          aria-label="Chargement de la fiche anime"
          className="feedback-panel"
        >
          <div>
            <h1>Chargement de la fiche…</h1>
            <p>Les informations de cet anime arrivent.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
