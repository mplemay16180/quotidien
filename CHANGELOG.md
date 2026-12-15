# Changements

## 2026-12-15 : sauvegarde vers un dossier (4 apps)

- Ordinateur (Chrome, Edge) : « Lier un dossier de sauvegarde ». Choisi une fois, il sert aux 4 apps : chacune y écrit `quotidien-<app>.json` à l'ouverture et en quittant la page. Un dossier synchronisé (Google Drive pour ordinateur, OneDrive) donne une copie dans le nuage.
- Cell : « Sauvegarder vers… » ouvre la feuille de partage du téléphone (Drive, Fichiers, courriel).
- Le pied de page dit à quand remonte la dernière sauvegarde ; après 7 jours, un rappel paraît en haut (« Plus tard » le cache pour la journée).

## 2026-12-15 : date de séance dans Recettes

- Onglet Cuisson en lot : « Date de ta séance ». La date prévue paraît dans Ma semaine et dans la vue d'ensemble de l'accueil.
- « Séance faite » (ou la fin de la séance dictée) inscrit la séance au calendrier avec ses recettes ; « Annuler » le jour même. Liste des dernières séances.
- Une date prévue dépassée sans validation paraît « en retard » sur aujourd'hui dans la vue d'ensemble.

## 2026-12-15 : objectifs d'Activité physique

- Section « Objectifs » : une séance prévue par jour de la semaine (Plancher, Séance A, Séance B, Combo ou Repos), réglée dans « Régler ma semaine ».
- Journal des séances : une séance guidée menée jusqu'au bout s'inscrit toute seule ; « Noter faite » pour une séance faite sans le minuteur.
- Pas de rappel ni de retard : une séance prévue non faite reste pâlie dans la semaine et disparaît de la vue d'ensemble.
- La vue d'ensemble de l'accueil affiche les séances prévues et faites.

## 2026-12-15 : vue d'ensemble sur l'accueil

- L'accueil montre une vue Jour / Semaine / Mois de Les affaires et du Ménage : ce qui s'en vient, ce qui est en retard (sur aujourd'hui) et ce qui a été fait. Lecture seule : un clic ouvre l'app sur l'élément.
- Ménage : journal des tâches faites (avant, seule la dernière fois était gardée).

## 2026-12-15 : Les affaires (à faire), look énergie

- Titre « Les affaires (à faire) ».
- Une couleur vive par section (barre, titre, pastille de compte, cases) : Priorité rouge, En retard orange, Aujourd'hui jaune, 7 jours turquoise, Plus tard violet, Sans date gris, À garder en vue vert, En attente sarcelle.
- Bouton « Ajouter » en dégradé mandarine-corail ; case cochée vert vif. Clair et sombre.

## 2026-12-15 : Les affaires, priorités, récurrences calendrier et modes

- Priorité à 3 niveaux : Urgent (section « Priorité » en haut), Important (en tête de sa section), À garder en vue (section à part, bouton « J'y ai touché », remonte « à revoir » après 14 jours).
- Récurrence personnalisée : aux N semaines, le X du mois, le Ne jour du mois (ex. 2e lundi, dernier vendredi), aux N mois.
- Modes : des actions liées à un mode (ex. Remplacement) restent cachées tant que le mode est éteint.
- « Plus d'options » dans le formulaire d'ajout : les mêmes réglages que « Modifier », dès la création.
- Nouveau look : thème clair pastel, vert sauge, fond d'écran de bureau (`les-affaires/fond.jpg`).
- Bouton « ☾ Sombre / ☀ Clair » en haut : mode sombre sur le même fond, assombri ; le choix est gardé avec les données.

## 2026-12-13 : Les affaires devient un registre d'actions

- Catégories (Auto, Argent, Santé, Proches, Carrière, Divers) et filtres.
- Statut « En attente de… » avec date de relance.
- Récurrence (semaine, mois, 3 mois, 6 mois, année).
- Note par action.
- Historique complet avec recherche (plus de purge après 30 jours).
- Thème vert émeraude.
- Bouton « ← Quotidien » dans chaque app ; soleil visible à l'ordinateur dans Activité physique.

## 2026-12-13 : première version sur GitHub

- Migration des 4 apps depuis claude.ai : Les affaires, Recettes, Activité physique, Ménage.
- Sauvegarde dans le navigateur, boutons Exporter/Importer (`commun/sauvegarde.js`).
- Données personnelles retirées du code.
- Liens entre apps rendus relatifs ; paramètres de suivi retirés des liens Spotify.
- Page d'accueil `index.html`.
- Documentation : README, une page par app, historique.
