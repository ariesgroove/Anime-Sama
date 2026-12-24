# Sama Anime

Catalogue et outil de découverte d’anime construit avec Next.js, React et TypeScript. Les données anime proviennent d’AniList.

## Fonctionnalités prévues

- Accueil : tendances et recherche.
- Résultats : filtres par genre.
- Fiche anime : synopsis, score et bande-annonce.
- Favoris : stockage local.

## Conventions de développement

- Suivre les compétences du projet dans `.github/skills/` pour les changements React et UI.
- Respecter les frontières serveur/client de Next.js et ne mettre `"use client"` que lorsqu’une interaction ou une API du navigateur le nécessite.
- Réutiliser les dépendances, composants et styles existants; ne pas ajouter de dépendance sans besoin concret.
- Garder TypeScript strict, traiter les états de chargement, erreur et absence de données, et ne pas masquer les erreurs.
- Lancer les vérifications disponibles dans `package.json` après les modifications.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
