# Les affaires

Un registre d'actions : choses à faire, suivis auprès des autres, tâches qui reviennent. Titre « Les affaires (à faire) » (jeu de mots). Look « énergie » : une couleur vive par section, bouton d'action mandarine-corail, sur une photo de bureau (`fond.jpg`). Bouton « ☾ Sombre / ☀ Clair » en haut à droite : le mode sombre garde le même fond, assombri.

## Ce que la page fait

- **Ajouter une action** : texte, catégorie (la dernière utilisée par défaut) et date facultative. « Plus d'options » (sous le bouton Ajouter) donne tout de suite la priorité, la récurrence, le mode, « en attente de » et la note ; tout se change ensuite avec « Modifier ».
- **Catégories** : Auto, Argent, Santé, Proches, Carrière, Divers, chacune avec sa couleur. Les pastilles en haut filtrent toute la page et montrent combien d'actions sont ouvertes.
- **Classement** : Priorité, En retard, Aujourd'hui, Dans les 7 prochains jours, Plus tard, Sans date, À garder en vue, En attente.
- **Priorité** (dans « Modifier ») : *Urgent* place l'action dans « Priorité », tout en haut, peu importe sa date ; *Important* la met en tête de sa section ; *À garder en vue* (projets moins pressants, sans date) la range dans « À garder en vue », avec un bouton « J'y ai touché ». Après 14 jours sans y toucher, elle remonte dans « Aujourd'hui » avec « à revoir ». Plus besoin de mettre une fausse date pour faire monter une action.
- **Modes** : une action peut être liée à un mode (ex. Remplacement, Vacances), créé directement dans « Modifier ». Tant que le mode est éteint, l'action est cachée et ne compte pas. Les pastilles « Modes » l'allument ou l'éteignent ; un mode sans action ouverte peut être supprimé (×).
- **En attente de…** : pour une action qui dépend de quelqu'un d'autre (le garage, un formulaire envoyé). On écrit qui on attend et une date de relance. L'action reste dans « En attente » jusqu'à cette date, puis revient en tête avec « relancer… ».
- **Récurrence** : chaque semaine, chaque mois, aux 3 mois, aux 6 mois, chaque année, ou *Personnalisée* : aux N semaines, le X du mois, le Ne jour du mois (1er à 4e ou dernier, ex. 2e lundi), aux N mois. Une récurrence calendrier sans date reçoit tout de suite sa première date. Cocher une action récurrente crée la suivante, à partir de sa date (ou d'aujourd'hui si elle n'en a pas). La décocher retire la suivante, si elle n'a pas été touchée.
- **Note** : un champ libre (téléphone, référence, prochaine étape), affiché sous l'action.
- **Historique** : tout ce qui est fait est gardé, du plus récent au plus ancien, avec une recherche (texte, note, qui, catégorie).
- Trois tuiles ouvrent Recettes, Activité physique et Ménage ; carte « Article de la semaine » ; une phrase inspirée de la TCC sous le titre.

## Notes techniques

- Blocs du fichier : `<script id="article">` (une ligne dans l'en-tête), `<style id="css">`, `<script id="data">`, `<script id="app">`.
- Données (clé `ma-liste-v1`) : `{updated, lastCat, todo:[…]}`. Une action : `id`, `t` (texte), `c` (catégorie), `d` (date d'échéance ou de relance), `w` (en attente de qui), `r` (récurrence : `7j`, `1m`, `3m`, `6m`, `12m`), `n` (note), `f` (date où c'est fait), `nx` (id de l'occurrence suivante créée par la récurrence), `p` (priorité 1 urgent, 2 important, 3 à garder en vue), `a` (date « j'y ai touché »), `cr` (date de création), `mo` (id du mode). Racine : `modes:[{id, nom, on}]` et `theme` (`clair` ou `sombre`).
- Vue d'ensemble : `publierApercu()` écrit `quotidien-apercu-les-affaires` (actions datées, occurrences prévues des récurrences, urgentes et « à revoir » sans date sur aujourd'hui, actions faites ; 92 jours). `?voir=<id>` montre l'action et la met en évidence.
- Codes de récurrence : `Nj`, `Ns`, `Nm` (jours, semaines, mois), `mdX[/N]` (le X du mois, aux N mois), `mR-J[/N]` (le R-ième jour J du mois, R 5 = dernier, J 0 dimanche à 6 samedi). Fonctions `parseRec`, `nextDate`, `recLabel`. Une action sans `c` compte comme Divers.
- Catégories : tableau `CATS` (`[id, nom, couleur]`) ; récurrences : `RECS`. Pour ajouter ou renommer une catégorie, modifier `CATS` sans changer les id existants.
- Changer l'article : remplacer la ligne `<script id="article" type="application/json">{"t":"titre","u":"https://...","d":"AAAA-MM-JJ"}</script>`.
- Couleurs : jetons dans `:root`, surchargés par `:root[data-theme="sombre"]` ; chaque catégorie de `CATS` a une couleur claire et une sombre. Jetons (`--accent` mandarine `#ff7a3d`, `--accent-fonce` pour le texte, `--ok` vert vif pour les cases cochées). Chaque section reçoit une classe `s-<nom>` dans `group()` qui fixe `--sc` (barre, titre, pastille, cases) ; en clair, le titre est foncé avec `color-mix` pour le contraste. Fond d'écran : `les-affaires/fond.jpg` (variable `--fond`) ; pour le changer, remplacer ce fichier.
