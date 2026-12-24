import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link
        aria-label="Sama Anime, accueil"
        className="brand footer-brand"
        href="/"
      >
        <span aria-hidden="true" className="brand-mark">
          S
        </span>
        <span className="brand-name">
          SAMA<span>ANIME</span>
        </span>
      </Link>
      <nav aria-label="Navigation de pied de page" className="footer-nav">
        <Link href="/catalogue">Catalogue</Link>
        <Link href="/favoris">Favoris</Link>
      </nav>
      <p>Un monde à explorer, une série à la fois.</p>
      <span className="footer-tag">DEPUIS 2026 · SAMA ANIME</span>
    </footer>
  );
}
