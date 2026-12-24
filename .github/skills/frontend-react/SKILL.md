---
name: frontend-react
description: Applique les bonnes pratiques senior de React et TypeScript pour créer, refactorer ou déboguer des composants, pages, hooks, formulaires et états UI, notamment dans Sama Anime avec Next.js.
---

# React senior — Sama Anime

Utilise cette compétence pour toute tâche d'interface ou de logique côté client en React/TypeScript : création et refactorisation de composants, gestion d'état, hooks, interactions, chargement de données, accessibilité et performance.

Le projet Sama Anime utilise React, Next.js et TypeScript, avec AniList comme source de données et les favoris enregistrés localement. Vérifie toujours les versions, l'architecture et les conventions réelles du dépôt avant d'appliquer une API ou un motif : ne présume pas de l'App Router, d'une bibliothèque d'état ou d'un système de requêtes.

## Méthode de travail

1. Lire les consignes du dépôt et examiner les composants, routes, types et tests concernés. Chercher un motif existant avant d'en introduire un nouveau.
2. Identifier la frontière entre rendu serveur et interactions navigateur, ainsi que l'origine et le cycle de vie des données.
3. Concevoir le changement le plus petit qui résout le besoin, avec des types explicites et des états UI complets.
4. Vérifier les comportements concernés avec les tests, le lint et/ou le type-check existants. Ne pas élargir la portée pour corriger des problèmes sans rapport.

## Composants et composition

- Préférer des composants petits, cohérents et composés à partir d'éléments simples. Extraire un composant lorsqu'il a une responsabilité identifiable, est réutilisé ou rend le parent nettement plus lisible; éviter les abstractions prématurées.
- Garder le rendu déclaratif et déterministe : mêmes props et même état doivent produire le même UI. Éviter les effets de bord, mutations et accès au navigateur pendant le rendu.
- Utiliser des props explicites et des types métier partagés. Garder les données d'API distinctes des modèles UI si leurs formes ou besoins diffèrent; normaliser à une frontière identifiable plutôt que parsemer les composants de vérifications AniList.
- Éviter les composants configurables à l'excès, les booléens de mode combinables et les composants fourre-tout. Préférer des compositions ou variantes nommées lorsque les usages diffèrent réellement.
- Utiliser des clés stables et uniques issues des données (`anime.id`), jamais l'index d'un tableau pour des éléments réordonnables, filtrables ou supprimables.

```tsx
{animes.map((anime) => (
  <AnimeCard key={anime.id} anime={anime} />
))}
```

## TypeScript et contrats

- Éviter `any`, les assertions de type non vérifiées et les non-null assertions. Modéliser les valeurs éventuellement absentes avec `null`/`undefined`, puis les traiter explicitement.
- Laisser TypeScript inférer les valeurs simples; typer les props, retours de hooks et frontières de données lorsqu'un contrat clair est utile.
- Utiliser des unions discriminées pour les états exclusifs plutôt que des combinaisons de booléens qui peuvent devenir incohérentes.

```ts
type LoadState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
```

- Traiter les réponses externes comme des données non fiables : valider à l'exécution lorsque le contrat n'est pas garanti, gérer les champs manquants et afficher une erreur réelle plutôt qu'un faux succès.

## État, hooks et effets

- Placer l'état au niveau le plus bas capable de le partager entre ses consommateurs. Garder un seul état canonique et calculer les valeurs dérivées pendant le rendu, plutôt que les dupliquer dans plusieurs `useState`.
- Préférer l'état local pour une interaction locale. Utiliser le contexte ou une bibliothèque d'état uniquement si le besoin de partage le justifie et si le projet en a déjà les conventions.
- N'appeler les hooks qu'au niveau supérieur d'un composant ou d'un hook personnalisé. Les hooks personnalisés encapsulent un comportement réutilisable, pas seulement quelques lignes de JSX.
- Réserver `useEffect` à la synchronisation avec un système extérieur (abonnement, API impérative, stockage navigateur). Ne pas l'utiliser pour calculer des valeurs d'affichage, répondre à un clic ou synchroniser deux états React.
- Inclure les dépendances réelles des effets et callbacks. Ne pas désactiver les règles de hooks pour masquer un problème de cycle de vie ou de fermeture obsolète.
- Nettoyer les abonnements, minuteries et ressources dans le retour de l'effet. Pour une requête déclenchée par un effet, annuler ou ignorer le résultat obsolète; préférer les mécanismes de chargement/caching déjà utilisés par le projet.
- Déclencher les opérations causées par une action utilisateur dans le gestionnaire de cette action. Fournir un retour de chargement et d'erreur cohérent, et empêcher les doubles soumissions lorsque nécessaire.

Pour les filtres locaux, dériver les résultats sans effet :

```tsx
const visibleAnimes =
  selectedGenre === null
    ? animes
    : animes.filter((anime) => anime.genres.includes(selectedGenre));
```

## Next.js et frontières serveur/client

- Suivre le routeur et la version réellement présents. Dans l'App Router, garder les composants serveur par défaut et ajouter `"use client"` uniquement au point d'entrée qui requiert état, effets, événements ou API navigateur.
- Réduire la taille des sous-arbres client; ne pas transformer une page entière en composant client pour une seule interaction locale.
- Charger les données là où l'architecture du projet le prévoit. Ne pas dupliquer dans le navigateur une récupération déjà faite côté serveur, ni contourner les helpers de données, le cache et la gestion d'erreur existants.
- Ne jamais accéder à `window`, `document` ou `localStorage` pendant le rendu serveur. Le stockage des favoris doit être encapsulé côté client, initialisé sans provoquer de décalage d'hydratation et synchronisé après le montage ou via un mécanisme déjà établi.
- Ne pas exposer de secrets dans les props, le code client ou les variables publiques. Toute donnée rendue côté client est visible par l'utilisateur.

## Données asynchrones et états UI

- Modéliser explicitement chargement, succès, liste vide et erreur; distinguer une erreur réseau d'une réponse réussie sans résultats.
- Conserver les erreurs utiles et proposer une reprise quand elle est possible. Ne pas avaler une exception, substituer une liste vide à un échec, ni laisser une promesse rejetée sans traitement adapté.
- Pour la recherche, éviter les requêtes inutiles lors de chaque frappe si le projet ne possède pas déjà un mécanisme adapté; gérer la temporisation, l'annulation ou l'obsolescence et les réponses dans le bon ordre.
- Éviter les chargements en cascade. Réutiliser les données déjà disponibles et regrouper les accès indépendants lorsque l'architecture le permet.
- Garder les mutations de tableaux et objets immuables; ne jamais modifier directement les props, l'état existant ou les données en cache.

## Événements, formulaires et accessibilité

- Utiliser les éléments sémantiques adaptés : `a` pour naviguer, `button` pour agir, éléments de formulaire pour saisir. Ne pas attacher des clics à des `div` pour simuler ces contrôles.
- Contrôler un formulaire seulement lorsque l'interface doit refléter ou valider sa valeur en temps réel; sinon, suivre le modèle déjà utilisé par le projet. Associer labels, erreurs et aides aux champs.
- Fournir des noms accessibles aux actions iconographiques, des états (`aria-pressed`, `aria-expanded`) lorsque pertinents, et conserver un ordre de tabulation logique.
- Ne pas utiliser ARIA pour remplacer une sémantique HTML native. Rendre les états de focus visibles, annoncer les retours importants de manière accessible et garantir un usage clavier complet.
- Préserver les comportements natifs du navigateur et éviter les gestionnaires globaux lorsque l'événement peut être traité localement.

## Performance et robustesse

- Commencer par une implémentation lisible. Optimiser après avoir identifié un coût réel ou une frontière de rendu coûteuse; ne pas ajouter systématiquement `memo`, `useMemo` ou `useCallback`.
- Réduire d'abord le travail inutile : éviter les états dupliqués, les rendus déclenchés par des effets évitables, les gros sous-arbres client et le chargement prématuré de médias hors écran.
- Pour une grande liste, mesurer puis considérer pagination, virtualisation ou chargement progressif en fonction du besoin et des capacités des composants existants.
- Maintenir une interface stable lors du chargement d'images : dimensions/ratio réservés, texte alternatif pertinent et remplacement explicite en cas d'échec.
- Éviter les mises à jour d'état après démontage causées par des opérations non annulées et empêcher les anciennes réponses de remplacer des résultats plus récents.

## À éviter

- `useEffect` utilisé comme calculateur d'état ou mécanisme universel de synchronisation.
- `as any`, `@ts-ignore`, assertions non justifiées ou valeurs de remplacement qui cachent les erreurs.
- État redondant, mutations directes, clés d'index instables et fonctions déclarées à l'extérieur des règles de hooks.
- Un contexte global ou une nouvelle dépendance pour un besoin limité à un composant.
- `memo` et hooks de mémoïsation ajoutés sans mesure, logique métier enfouie dans le JSX, ou composants géants mélangeant API, état et présentation.
- Dépendre du seul état visuel, du seul survol ou d'un effet client pour rendre une action essentielle compréhensible et utilisable.

## Vérification avant livraison

- Confirmer que le changement suit les conventions de routage, données, styles et composants du dépôt.
- Vérifier les cas nominal, chargement, vide, erreur et champs optionnels liés au changement.
- Vérifier navigation clavier et labels des interactions ajoutées ou modifiées.
- Lancer les tests ciblés, le lint et le type-check disponibles; signaler clairement les vérifications impossibles ou les échecs préexistants.