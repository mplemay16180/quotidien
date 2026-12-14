# Les affaires (à faire)

Une simple liste de choses à faire : rendez-vous au garage, impôts, démarches.

## Ce que la page fait

- Ajouter une chose à faire, avec ou sans date ; cocher ; modifier le texte ou la date ; supprimer.
- Classement : En retard, Aujourd'hui, Dans les 7 prochains jours, Plus tard, Sans date. Les choses cochées restent 30 jours dans « Fait », puis disparaissent.
- Trois tuiles en haut ouvrent Recettes, Activité physique et Ménage, chacune à la couleur de son app.
- Carte « Article de la semaine » : un article lié au travail (Excel/VBA, SQL, Power BI, analyse d'affaires).
- Une phrase inspirée de la thérapie cognitivo-comportementale (TCC) sous le titre, différente chaque jour.

## Notes techniques

- Blocs du fichier : `<script id="article">` (une ligne dans l'en-tête), `<style id="css">`, `<script id="data">`, `<script id="app">`.
- Données : `{updated, todo:[{id, t, d, f}]}`. `t` = texte, `d` = date `AAAA-MM-JJ` (facultative), `f` = date où c'est coché. Clé `localStorage` : `ma-liste-v1`.
- Changer l'article : remplacer la ligne `<script id="article" type="application/json">{"t":"titre","u":"https://...","d":"AAAA-MM-JJ"}</script>`.
- Tuiles : tableau `APPS` dans le bloc `app`.
- Fond (formes floues, JPEG) : variable `--fond`, dernière règle du bloc `css`.
