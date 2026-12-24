import Link from "next/link";
import AnimeSearchForm from "@/components/anime-search-form";

interface SiteHeaderProps {
  activePage?: "catalogue" | "favorites";
}

export default function SiteHeader({ activePage }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link aria-label="Sama Anime, accueil" className="brand" href="/">
        <span aria-hidden="true" className="brand-mark">
          S
        </span>
        <span className="brand-name">
          SAMA<span>ANIME</span>
        </span>
        <span className="brand-edition">CLUB 01</span>
      </Link>

      <nav aria-label="Navigation principale" className="main-nav">
        <Link
          aria-current={activePage === "catalogue" ? "page" : undefined}
          href="/catalogue"
        >
          Catalogue
        </Link>
        <Link
          aria-current={activePage === "favorites" ? "page" : undefined}
          href="/favoris"
        >
          Favoris
        </Link>
      </nav>

      <AnimeSearchForm id="header-anime-search" variant="header" />
    </header>
  );
}
