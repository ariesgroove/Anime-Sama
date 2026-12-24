---
name: direction-visuelle-projet
description: Définit et applique la direction visuelle de Sama Anime pour les pages, composants et évolutions UI du lecteur d'anime.
---

# Direction visuelle — Sama Anime

Utilise cette compétence pour concevoir ou modifier l'interface de Sama Anime. Le produit est un catalogue d'anime avec tendances et recherche, résultats filtrables par genre, fiches détaillées et favoris persistés localement.

## Intention

Créer une expérience de découverte d'anime immersive, dense et éditorialisée, tout en restant claire, rapide et confortable à parcourir. L'interface doit évoquer l'énergie des catalogues anime comme Anime Sama et FR Anime, avec une finition de composants inspirée de Flowbite et des conventions Tailwind. Ce sont des références d'ambiance et de structure, pas des modèles à reproduire.

## Principes visuels

- **Sombre et cinématographique :** fond bleu-noir profond, surfaces légèrement relevées, contrastes nets et accents lumineux réservés aux actions et aux informations importantes.
- **L'anime au premier plan :** les affiches et visuels fournissent la couleur et l'émotion. Les cadres, décorations et effets ne doivent jamais leur faire concurrence.
- **Catalogue facile à scanner :** privilégier les grilles d'affiches, titres lisibles, métadonnées compactes, genres sous forme de badges et états visuels explicites.
- **Hiérarchie éditoriale :** donner une place forte aux tendances et à la recherche sur l'accueil; garder les filtres accessibles dans les résultats; faire du synopsis, du score et de la bande-annonce les repères clés d'une fiche.
- **UI structurée :** reprendre l'approche de Flowbite pour les composants cohérents, réutilisables et prévisibles, sans en imposer le thème par défaut.
- **Sobriété des effets :** animations courtes et utiles, survols discrets, ombres maîtrisées. Éviter les halos omniprésents, les dégradés décoratifs excessifs et les panneaux translucides gratuits.

## Palette et typographie

Utiliser des rôles de couleur cohérents plutôt que des valeurs isolées :

- `background` : bleu-noir très sombre pour la page;
- `surface` et `surface-raised` : surfaces sombres distinctes du fond pour navigation, cartes et panneaux;
- `text-primary` et `text-muted` : texte clair et niveaux secondaires suffisamment contrastés;
- `accent` : couleur vive et identifiable pour les actions principales et la sélection;
- `accent-secondary` : accent complémentaire employé avec parcimonie pour les scores, tendances ou détails éditoriaux;
- `border` : séparateurs subtils, mais visibles au focus et sur les contrôles.

Choisir une sans-serif lisible pour l'interface. Utiliser une échelle typographique stable : titres de page marqués, titres de section distincts, titres de cartes compacts et métadonnées plus petites sans descendre sous une taille confortable. Réserver les capitales et le style display aux titres courts.

## Composants et comportements

- **Navigation :** identité textuelle claire, liens principaux concis, accès visible à la recherche et aux favoris. Sur petit écran, conserver les actions essentielles sans compresser les libellés.
- **Recherche :** champ immédiatement repérable, libellé ou nom accessible, focus évident et états de chargement, résultats vides et erreur compréhensibles.
- **Grille d'anime :** conserver un ratio d'affiche uniforme, des gouttières régulières et des cartes cliquables avec titre et métadonnées utiles. Au survol ou au focus, révéler uniquement des informations secondaires; ne pas cacher le titre.
- **Filtres :** badges ou contrôles compacts avec état sélectionné distinct, possibilité claire de retirer une sélection et comportement utilisable au clavier.
- **Fiche anime :** organiser le visuel principal, le titre et les actions en premier, puis synopsis, score, genres et bande-annonce dans un ordre logique. Adapter l'agencement à l'écran plutôt que réduire toute la page en une colonne étroite.
- **Favoris :** rendre l'état enregistré immédiatement reconnaissable et fournir un retour accessible lors de l'ajout ou du retrait.
- **États communs :** prévoir chargement, vide, indisponibilité et erreur avec des messages utiles et une action de reprise si possible.

## Responsive et accessibilité

- Concevoir d'abord pour les petits écrans puis enrichir la mise en page sur tablette et bureau; éviter les largeurs fixes qui provoquent un défilement horizontal.
- Garder des zones tactiles confortables et une hiérarchie claire même lorsque les grilles changent de colonnes.
- Respecter les éléments HTML sémantiques, le parcours clavier, les indicateurs de focus visibles, les noms accessibles des boutons et un contraste suffisant.
- Ne pas communiquer une information uniquement par la couleur. Respecter `prefers-reduced-motion` pour les animations.
- Fournir un texte alternatif pertinent aux images informatives; une affiche purement décorative peut avoir un texte alternatif vide si son titre est déjà présent.

## Garde-fous de conception

- Ne pas copier pixel pour pixel Anime Sama, FR Anime ou Flowbite : ne pas reprendre leurs logos, textes, compositions exactes ou éléments de marque. Traduire leurs qualités générales en une identité propre à Sama Anime.
- Ne pas inventer d'informations anime; afficher les données disponibles et traiter élégamment les champs manquants.
- Ne pas sacrifier la lisibilité ou l'accessibilité au bénéfice d'une esthétique de streaming.
- Réutiliser les composants, tokens et conventions déjà présents dans le projet. Avant d'ajouter un nouveau motif visuel, vérifier s'il existe déjà un équivalent.
- Garder les changements centrés sur le besoin UI demandé; ne pas modifier la logique métier ou les sources de données pour des raisons purement décoratives.

## Règles d'implémentation

- Avant de coder, repérer le framework, le système de styles, les composants existants et les conventions de nommage du projet. Suivre ces conventions plutôt que d'introduire une deuxième approche.
- Construire l'interface avec les composants et utilitaires déjà disponibles (notamment Tailwind ou Flowbite s'ils sont installés). Ne pas ajouter de dépendance uniquement pour obtenir un effet visuel simple.
- Extraire un composant lorsqu'il est réutilisé ou porte un comportement/UI cohérent; éviter les abstractions prématurées et les composants monolithiques difficiles à faire évoluer.
- Garder les données, la logique métier et la présentation clairement séparées. Les composants visuels reçoivent des données explicites et ne réimplémentent pas les appels AniList ni la persistance des favoris.
- Centraliser les couleurs, espacements, rayons et styles communs dans les tokens ou mécanismes de thème déjà en place. Éviter les valeurs arbitraires répétées et les styles en ligne sauf nécessité du projet.
- Utiliser des éléments HTML sémantiques et les composants interactifs appropriés (`button`, `a`, `input`); ne pas simuler une commande avec un élément non interactif.
- Prévoir les états de chargement, erreur, vide, focus et désactivé dans le composant concerné. Ne pas masquer les erreurs ni afficher de contenu factice comme s'il était réel.
- Pour les images d'affiche, préserver un ratio stable, définir un comportement de recadrage explicite et prévoir un rendu de remplacement en cas d'image absente ou indisponible.
- Limiter les animations aux transitions courtes qui clarifient une interaction; respecter la préférence de réduction des animations sans dépendre uniquement du survol.
- Garder les modifications ciblées et vérifier les composants affectés sur mobile et bureau, au clavier et dans leurs états interactifs. Lancer les vérifications existantes les plus pertinentes après modification.

## Vérification avant livraison

Pour chaque changement visuel, vérifier les états normal, survol, focus et sélection concernés; tester au moins une largeur mobile et une largeur bureau; confirmer que le contenu reste lisible et que les actions principales sont accessibles au clavier.