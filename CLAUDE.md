# Consignes pour Claude

Dépôt **public** publié sur GitHub Pages (https://mplemay16180.github.io/quotidien/). Répondre en français québécois.

## Règles

- **Aucune donnée personnelle dans le code.** Le dépôt est public : pas de budget, de santé, de noms de proches, de liste à faire réelle, d'adresse. Les données de chaque personne vivent dans son navigateur (`localStorage`).
- Une app = un dossier = un `index.html` autonome (style, données de départ et script dans le même fichier). Garder ça simple : pas de framework, pas d'étape de build.
- Liens entre apps : relatifs (`../recettes/`), jamais d'URL claude.ai.
- Chaque app a un petit bouton « ← Quotidien » en haut à droite, qui ramène à l'accueil (`../`). Le garder dans toute nouvelle app.
- Chaque app charge `../commun/sauvegarde.js` à la fin du `<body>`, avec `data-app` et `data-cles` (les clés `localStorage` de l'app). **Si une app ajoute une clé `localStorage`, l'ajouter à `data-cles`**, sinon elle ne sera pas exportée.
- Bloc `<script id="data">` des Affaires et du Ménage : données de départ vides. La copie du navigateur l'emporte si son `updated` est plus grand.

## Clés localStorage

| App | Clés |
| --- | --- |
| Les affaires | `ma-liste-v1` |
| Ménage | `mon-menage-v1` |
| Activité physique | `minuteur-prefs` |
| Recettes | `recettes-donnees-v1`, `recettes-etat`, `recettes-speciaux` (lit aussi `minuteur-prefs` pour la voix) |

## Avant de pousser

- Servir le dossier parent avec `python3 -m http.server` et ouvrir chaque app avec Playwright : aucune erreur dans la console, le pied Exporter/Importer est visible.
- Recettes est monté dans un shadow root sur `#host` : viser `host.shadowRoot`.
- Dire clairement à l'utilisatrice ce qui a été testé et ce qui reste à valider sur son cell.

Détails par app : dossier `docs/`.
