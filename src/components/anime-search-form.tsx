interface AnimeSearchFormProps {
  defaultValue?: string;
  id?: string;
  variant?: "header" | "hero" | "catalogue";
}

export default function AnimeSearchForm({
  defaultValue = "",
  id = "anime-search",
  variant = "catalogue",
}: AnimeSearchFormProps) {
  return (
    <form action="/catalogue" className={`search-form search-form-${variant}`}>
      <label className="search-field" htmlFor={id}>
        <span className="sr-only">Rechercher un anime par son titre</span>
        <svg
          aria-hidden="true"
          fill="none"
          height="18"
          viewBox="0 0 24 24"
          width="18"
        >
          <circle
            cx="10.8"
            cy="10.8"
            r="6.8"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="m16 16 4 4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
        <input
          autoComplete="off"
          defaultValue={defaultValue}
          id={id}
          maxLength={100}
          name="q"
          placeholder={
            variant === "header"
              ? "Rechercher un anime..."
              : "Quel anime tu cherches ?"
          }
          type="search"
        />
        <span aria-hidden="true" className="search-shortcut">
          /
        </span>
      </label>
      <button
        aria-label={variant === "header" ? "Lancer la recherche" : undefined}
        className="search-submit"
        type="submit"
      >
        <span className={variant === "header" ? "search-submit-text" : undefined}>
          Rechercher
        </span>
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
