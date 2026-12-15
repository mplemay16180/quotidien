# Les affaires : priorités, récurrences calendrier et modes

Date : 2026-12-15. Approuvé par Marie-Pier (« go ») dans la discussion du projet.

## Pourquoi

Les affaires (registre d'actions perso) reprend les bonnes idées du registre Excel du bureau. Trois manques :
- aucune façon de marquer une action prioritaire : elle met une fausse date dans le passé, ce qui fausse « En retard », les récurrences et l'historique ;
- les récurrences ne connaissent que des intervalles fixes (7 j, 1, 3, 6, 12 mois) : impossible de faire « le 2e lundi du mois » ;
- certaines tâches ne s'appliquent que dans une situation (ex. un remplacement) et n'ont pas de rythme fixe.

## Buts

1. **Priorité** à 3 niveaux, réglée dans « Modifier » :
   - Urgent (`p:1`) : section « Priorité » tout en haut, avant « En retard », peu importe la date.
   - Important (`p:2`) : en tête de sa section.
   - À garder en vue (`p:3`) : section « À garder en vue » (avant « En attente »). Bouton « J'y ai touché » qui inscrit la date du jour (`a`). Après 14 jours sans y toucher (date `a`, sinon date de création `cr`), l'action remonte dans « Aujourd'hui » avec la mention « à revoir ». Si elle a une date, la date l'emporte (elle suit les sections habituelles).
2. **Récurrences** : en plus des valeurs actuelles (toujours valides), une récurrence « personnalisée » :
   - aux N semaines (`Ns`), N de 1 à 52 ;
   - le X du mois (`mdX`), X de 1 à 31 (ramené au dernier jour si le mois est plus court) ;
   - le Ne [jour] du mois (`mR-J`, R de 1 à 4 ou 5 = dernier, J = 0 dimanche … 6 samedi), aux N mois (`mR-J/N`, N par défaut 1).
   La prochaine occurrence est la première date correspondante **après** la date de l'action (ou aujourd'hui).
3. **Modes** : liste de modes (ex. Remplacement) gérée dans la page. Une action peut être liée à un mode (`mo`). Quand le mode est éteint, l'action est cachée des sections et des compteurs, et ne déclenche rien. Allumer le mode la fait réapparaître. Les modes et leur état vivent dans la même clé `ma-liste-v1` (`modes:[{id,nom,on}]`), donc l'export/import ne change pas.

## Hors but

- Réordonner les sections (rendu inutile par la priorité).
- Statut « Bloqué » (déjà couvert par « En attente de… »).
- Catégories de travail, fichier JSON, version bureau : projet séparé.

## Contraintes

- Un seul `index.html`, pas de framework ni de build (CLAUDE.md du dépôt).
- Données existantes compatibles : une action sans `p`, `mo`, `a`, `cr` se comporte comme avant. Même clé `localStorage`.
- Dépôt public : aucune donnée réelle dans le code ni dans les tests.

## Approches considérées

- **Étendre le fichier actuel (retenue)** : petits ajouts au modèle et au rendu, aucune migration.
- Réécrire l'app (ex. avec un framework) : contraire aux règles du dépôt, beaucoup plus de travail pour le même résultat.
- Table de priorisation réglable (ordre des sections) : écartée par Marie-Pier au profit du marqueur de priorité.

## Décisions laissées au constructeur (prises par Claude)

- Délai « à revoir » : constante `REVOIR_JOURS = 14`.
- Date de création `cr` ajoutée aux nouvelles actions ; les anciennes sans `cr` ni `a` sont considérées « à revoir » dès qu'on les met en « À garder en vue » sans y toucher (on inscrit `a` au moment où on choisit ce niveau, pour éviter ça).
- Gestion des modes : petite rangée de pastilles sous les catégories ; « + mode » pour en ajouter ; un mode sans action peut être supprimé.
