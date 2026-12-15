# Vue d'ensemble sur l'accueil Quotidien

Date : 2026-12-15. Discuté et approuvé par Marie-Pier (« oui vas-y »).

## Pourquoi

Les apps restent séparées (chacune ses données), mais Marie-Pier veut une vue d'ensemble jour / semaine / mois : planifier ce qui s'en vient et voir ce qui a été fait.

## Décisions prises avec elle

- Les apps ne sont pas fusionnées. Chaque app garde ses données et son propre journal.
- La vue est en **lecture seule** : un clic ouvre l'app sur l'élément (mis en évidence), on le coche là.
- Ordre : (2) cette vue avec Les affaires et Ménage + journal du Ménage ; (3) objectifs d'Activité physique ; (4) date de séance des Recettes ; (5) sauvegarde dans un dossier.

## Conception

- **Contrat commun** : chaque app publie un résumé dans la clé `quotidien-apercu-<app>` à chaque affichage :
  `{app, nom, lien, couleur, genere, items:[{d:"AAAA-MM-JJ", t, id, fait:true|false, tag?}]}`.
  L'app garde toute sa logique (échéances, fréquences, récurrences) ; l'accueil ne fait qu'afficher. Le résumé est dérivé : il n'est pas exporté (pas dans `data-cles`).
- Fenêtre : 92 jours avant et après aujourd'hui.
- **Les affaires** : actions ouvertes datées (et les occurrences suivantes de leurs récurrences, projetées), actions urgentes sans date (affichées aujourd'hui), actions faites (`f`). Actions d'un mode éteint exclues.
- **Ménage** : tâches de fréquence > 1 jour (la routine quotidienne est exclue), prochaine date due et occurrences suivantes projetées ; journal `hist:[[date,id]]` ajouté au « Fait » (retiré par « Annuler ») ; les `last` d'avant le journal comptent comme faits.
- **Accueil** : onglets Jour / Semaine / Mois, flèches précédent / suivant, bouton « Aujourd'hui ». Ce qui est en retard s'affiche sur aujourd'hui. Mois : grille avec un point par app ; un clic sur un jour ouvre la vue Jour. Un élément est un lien `app/?voir=<id>`.
- **Lien vers l'élément** : Les affaires et Ménage lisent `?voir=<id>`, affichent l'élément (Ménage : vue « Tout le ménage ») et le mettent en évidence.
- Une app jamais ouverte depuis la mise à jour : message « Ouvre <app> une fois pour l'ajouter à la vue ».

## Hors but

- Cocher depuis la vue. Activité physique et Recettes (étapes 3 et 4).

## Limites

- Chaque appareil a ses données : la vue du cell montre le cell.
- Le résumé d'une app reflète sa dernière ouverture (les dates ne bougent pas seules, donc il reste juste).
