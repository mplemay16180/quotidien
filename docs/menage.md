# Ménage

Toutes les tâches de ménage d'un appartement, chacune avec sa fréquence. La page calcule ce qui est dû.

## Le principe

- 64 tâches de base, de la routine quotidienne à une fois par année (dont laver les murs). Fréquences : chaque jour, chaque semaine, aux 2 semaines, chaque mois, aux 3 mois, aux 6 mois, une fois par an.
- Ce qui est dû se calcule à partir de la dernière fois que la tâche a été faite. À la première visite, les tâches sont étalées à partir de ce jour-là pour ne pas toutes tomber le même jour.
- **Aujourd'hui** : routine du jour à cocher ; « À faire maintenant », les plus en retard d'abord, avec un choix de temps (tout, 10, 20 ou 45 min) ; « Plus tard » pour reporter ; « Fait aujourd'hui » pour annuler ; les 7 prochains jours.
- **Tout le ménage** : toutes les tâches par fréquence. On peut changer une fréquence, marquer « Fait », retirer une tâche, la remettre ou en ajouter une.
- Trois listes Spotify en haut : Gros ménage (énergique), À tue-tête (classiques à chanter), Rangement doux.
- Thème marine et bleu, bleu ciel et pervenche en appoint ; fond : photo d'une pièce lumineuse (plante, panier de linges et vaporisateur), cadrée à droite sur le cell.

## Notes techniques

- Blocs : `<style id="css">`, `<script id="data">`, `<script id="app">`.
- Tâches de base : tableau `BASE` du bloc `app`, `[id, texte, zone, fréquence en jours, minutes, décalage de départ en jours]`. Listes Spotify : `MUSIQUE`.
- Données (clé `mon-menage-v1`) : `start` (date de départ, posée à la première visite), `last` (dernière fois faite, par id), `plus` (reportée jusqu'à), `freq` (fréquences changées), `perso` (tâches ajoutées), `non` (tâches retirées), `hist` (journal `[[date, id], …]` des tâches faites, 400 jours ; « Annuler » retire l'entrée du jour), `updated`.
- Vue d'ensemble : `publierApercu()` écrit `quotidien-apercu-menage` (tâches de fréquence > 1 jour, journal, occurrences prévues sur 92 jours). `?voir=<id>` ouvre « Tout le ménage » sur la tâche.
- Le fond est dans la variable `--fond`, dernière règle du bloc `css` (environ 110 Ko).
