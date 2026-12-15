# Consignes pour Claude

Dépôt **public** publié sur GitHub Pages (https://mplemay16180.github.io/quotidien/). Répondre en français québécois.

## Règles

- **Aucune donnée personnelle dans le code.** Le dépôt est public : pas de budget, de santé, de noms de proches, de liste à faire réelle, d'adresse. Les données de chaque personne vivent dans son navigateur (`localStorage`).
- Une app = un dossier = un `index.html` autonome (style, données de départ et script dans le même fichier). Garder ça simple : pas de framework, pas d'étape de build.
- Liens entre apps : relatifs (`../recettes/`), jamais d'URL claude.ai.
- Chaque app a un petit bouton « ← Quotidien » en haut à droite, qui ramène à l'accueil (`../`). Le garder dans toute nouvelle app.
- Chaque app charge `../commun/sauvegarde.js` à la fin du `<body>`, avec `data-app` et `data-cles` (les clés `localStorage` de l'app). **Si une app ajoute une clé `localStorage`, l'ajouter à `data-cles`**, sinon elle ne sera pas exportée.
- Bloc `<script id="data">` des Affaires et du Ménage : données de départ vides. La copie du navigateur l'emporte si son `updated` est plus grand.

## Vue d'ensemble (accueil)

- L'accueil (`index.html`) affiche une vue jour / semaine / mois **en lecture seule**. Il lit les résumés que chaque app publie à chaque affichage dans `quotidien-apercu-<app>` : `{app, nom, lien, couleur, genere, items:[{d, t, id, fait, tag?}]}`. Toute la logique (échéances, fréquences) reste dans l'app.
- Ces clés sont dérivées : ne pas les ajouter à `data-cles`.
- Un élément de la vue est un lien `app/?voir=<id>` : l'app montre l'élément et le met en évidence (`.trow.vise`). Toute app ajoutée à la vue doit publier son résumé et gérer `?voir=`.

## Sauvegarde (`commun/sauvegarde.js`)

- Ordinateur (Chrome, Edge) : « Lier un dossier ». Le dossier (handle dans IndexedDB `quotidien-sauvegarde`) est commun aux 4 apps ; chaque app y réécrit `quotidien-<app>.json` à l'ouverture et quand on quitte la page. Aucun fichier n'est supprimé.
- Cell : « Sauvegarder vers… » ouvre la feuille de partage (Drive, Fichiers…), sinon téléchargement.
- Rappel en haut de l'écran après 7 jours sans sauvegarde (compté depuis la première visite). Clé dérivée `quotidien-sauvegarde-<app>` : ne pas l'ajouter à `data-cles`.

## Clés localStorage

| App | Clés |
| --- | --- |
| Les affaires | `ma-liste-v1` (+ résumé `quotidien-apercu-les-affaires`) |
| Ménage | `mon-menage-v1` (+ résumé `quotidien-apercu-menage`) |
| Activité physique | `minuteur-prefs`, `activite-objectifs-v1` (+ résumé `quotidien-apercu-activite-physique`) |
| Recettes | `recettes-donnees-v1`, `recettes-etat`, `recettes-speciaux` (+ résumé `quotidien-apercu-recettes` ; lit aussi `minuteur-prefs` pour la voix) |

## Avant de pousser

- Servir le dossier parent avec `python3 -m http.server` et ouvrir chaque app avec Playwright : aucune erreur dans la console, le pied Exporter/Importer est visible.
- Recettes est monté dans un shadow root sur `#host` : viser `host.shadowRoot`.
- Dire clairement à l'utilisatrice ce qui a été testé et ce qui reste à valider sur son cell.

Détails par app : dossier `docs/`.
