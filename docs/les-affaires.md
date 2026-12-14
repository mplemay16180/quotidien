# Les affaires

Un registre d'actions : choses à faire, suivis auprès des autres, tâches qui reviennent. Thème vert émeraude.

## Ce que la page fait

- **Ajouter une action** : texte, catégorie (la dernière utilisée par défaut) et date facultative. Le reste se règle avec « Modifier ».
- **Catégories** : Auto, Argent, Santé, Proches, Carrière, Divers, chacune avec sa couleur. Les pastilles en haut filtrent toute la page et montrent combien d'actions sont ouvertes.
- **Classement** : En retard, Aujourd'hui, Dans les 7 prochains jours, Plus tard, Sans date, En attente.
- **En attente de…** : pour une action qui dépend de quelqu'un d'autre (le garage, un formulaire envoyé). On écrit qui on attend et une date de relance. L'action reste dans « En attente » jusqu'à cette date, puis revient en tête avec « relancer… ».
- **Récurrence** : chaque semaine, chaque mois, aux 3 mois, aux 6 mois, chaque année. Cocher une action récurrente crée la suivante, à partir de sa date (ou d'aujourd'hui si elle n'en a pas). La décocher retire la suivante, si elle n'a pas été touchée.
- **Note** : un champ libre (téléphone, référence, prochaine étape), affiché sous l'action.
- **Historique** : tout ce qui est fait est gardé, du plus récent au plus ancien, avec une recherche (texte, note, qui, catégorie).
- Trois tuiles ouvrent Recettes, Activité physique et Ménage ; carte « Article de la semaine » ; une phrase inspirée de la TCC sous le titre.

## Notes techniques

- Blocs du fichier : `<script id="article">` (une ligne dans l'en-tête), `<style id="css">`, `<script id="data">`, `<script id="app">`.
- Données (clé `ma-liste-v1`) : `{updated, lastCat, todo:[…]}`. Une action : `id`, `t` (texte), `c` (catégorie), `d` (date d'échéance ou de relance), `w` (en attente de qui), `r` (récurrence : `7j`, `1m`, `3m`, `6m`, `12m`), `n` (note), `f` (date où c'est fait), `nx` (id de l'occurrence suivante créée par la récurrence). Une action sans `c` compte comme Divers.
- Catégories : tableau `CATS` (`[id, nom, couleur]`) ; récurrences : `RECS`. Pour ajouter ou renommer une catégorie, modifier `CATS` sans changer les id existants.
- Changer l'article : remplacer la ligne `<script id="article" type="application/json">{"t":"titre","u":"https://...","d":"AAAA-MM-JJ"}</script>`.
- Couleurs : jetons dans `:root` (`--accent` émeraude `#34c793`). Le fond flou (`--fond`) est teinté vers le vert par `hue-rotate` sur `body::before`.
