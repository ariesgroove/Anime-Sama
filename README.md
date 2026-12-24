# Sama Anime

Sama Anime est un catalogue de découverte d’anime construit avec Next.js, React et TypeScript. Le projet utilisera Jikan pour les données du catalogue et le stockage local du navigateur pour les favoris.

## Prérequis

- Node.js 20.9 ou une version ultérieure.
- npm.

## Développement local

```bash
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

## Vérifications

```bash
npm run lint
npm run typecheck
npm run build
```

## Structure

- `src/app/` : routes, layout racine et styles globaux de l’App Router.
- `public/` : ressources statiques.
- `.github/skills/` : compétences de direction visuelle et de développement React du projet.

## Fonctionnalités prévues

- Accueil avec tendances et recherche.
- Résultats filtrables par genre.
- Fiche anime avec synopsis, score et bande-annonce.
- Favoris enregistrés localement.
