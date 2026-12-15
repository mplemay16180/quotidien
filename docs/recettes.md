# Recettes

Cuisine en lot pour une ou deux personnes : un après-midi de cuisine, un mois de soupers au congélateur.

## Le concept

Le but est atteint quand la réserve de portions est faite : le choix du repas au jour le jour ne passe pas par l'application. Pas de suivi des portions prêtes.

| Onglet | Rôle |
| --- | --- |
| Recettes | La banque. Choisir selon les spéciaux, selon le stock ou selon les favorites. |
| Épicerie | La liste des recettes choisies, avec ce qui est déjà en stock. |
| Cuisson en lot | Le plan de la séance, et la séance dictée à voix haute. |
| Inventaire | Épicerie en stock (frigo, congélateur, garde-manger) et matériel de cuisine. |

## Ce que la page fait

- **Ma semaine** en haut (recettes cochées), puis la banque avec trois vues : Mes recettes, ★ Favorites, Nouvelles (« À essayer »).
- Dans une fiche : favorites, « Essayée, je la garde », « Pas pour moi » (retire la recette ; « Remettre les recettes retirées » au bas de la liste).
- Illustration dessinée pour chaque recette, composée à partir du nom et des ingrédients.
- Inventaire : cocher un article de l'épicerie l'ajoute au stock ; la fin d'une séance retire les ingrédients, avec conversion des unités (annulable une fois). « Selon mon stock » et « Suggérer ma semaine » favorisent ce que le stock couvre.
- Matériel : la capacité du cuiseur à riz règle la séance.
- Spéciaux : quelques spéciaux de circulaires du Québec, plus ceux qu'on ajoute à la main (gardés 7 jours).

## Plan de cuisson en lot (`buildPlan`)

- **Mise en place regroupée** pour toute la séance : le riz d'abord, puis conserves, épices et plaques, puis fromage et légumes, puis la viande crue. Une recette découpe sa mise en place dans `batch.parts` : `[groupe, minutes, texte, ingrédient?]`, groupe 1 = conserves, épices, plaques, bols ; 2 = fromage et légumes ; 3 = viande crue.
- **Par ingrédient** : les parties qui nomment le même ingrédient (4e élément, au pluriel : « Oignons rouges ») sont fusionnées, peu importe la recette. Une partie par ingrédient.
- **Un seul riz par séance**, par lots selon `CUISEUR_MAX` (2 tasses de riz sec). Une étape `need: "riz"` attend le riz.
- **Appareils** (`eq` : four, friteuse, cuiseur) réservés jusqu'à la fin de leur dernière cuisson.
- Seules les tâches froides sont interrompues (Forme, Garnis, Pane, Répartis, Coupe en). Une étape sur le feu n'est jamais coupée.
- Attentes sans urgence : « tiédit », « raffermit », « mijote », « épaissit », « chauffe ».
- **Rythme relax** (par défaut) : du jeu ajouté à chaque action (2 à 4 min) ; portionner passe de 15 à 20 min.

## Séance dictée

Bouton « Dicter ma séance » : chaque étape est lue à voix haute, l'écran reste allumé et les minuteries partent seules. Boutons « Fait, étape suivante », Répéter, Pause, Précédente, et « Avance toute seule ». Pendant une minuterie, la page propose l'étape d'une autre recette. Code : `guide`, `guideBuild`, `guideEnter`, `guideNext`, `say`, `sayable`.

## Ajouter une recette

Bloc `<script id="recettes-plus">` dans l'en-tête : commence par `[null`, une recette par ligne (chaque ligne commence par une virgule), se termine par `]`. Une recette mal formée est ignorée.

Champs : `id`, `perso` (facultatif, `true` pour une recette maison, jamais retirée automatiquement), `name`, `cat` (Italien, Asiatique, Riz, Lunch, Collation, Autre), `port`, `actif`, `total`, `freeze`, `ico` (pates, soupe, bol, salade, trempette, mijote, saute, boulettes, plaque, wrap, muffin, bouchees, poisson, oeufs), `cout`, `added`, `src {nom, url}`, `ing [{n, q, u, a}]`, `steps`, `bal`, `batch {parts, prep, segs}`.

Écrire `batch.parts` pour toute nouvelle recette, en gardant `prep` (résumé en une ligne). Pour qu'une recette partage le riz unique, ajouter son id à `RICE_SIDE`.

## Séance prévue et vue d'ensemble

- Dans `recettes-etat` : `seance` (date prévue, AAAA-MM-JJ) et `seances` (`[{d, r: [noms], p: date prévue}]`, gardé 400 jours). `validerSeance()` est appelée par « Séance faite » et par `guideEnd()` ; `annulerSeance()` retire l'entrée du jour et remet la date prévue.
- `publierApercu()` écrit `quotidien-apercu-recettes` (séances faites sur 92 jours, id `s-<date>`, et la séance prévue, id `prevue`, sans tag : elle peut paraître en retard). `?voir=` ouvre Cuisson en lot et met la séance en évidence.

## Notes techniques

- Blocs : `recettes-plus` (en-tête), `<style id="css">` (fond d'écran : `--recettes-bg` pointe vers `recettes/fond.jpg`, une photo de plats), `<script id="mod">` (`window.MODS.recettes` : `css`, `html`, `init(doc, api)`, monté dans un shadow root sur `#host`), `<script id="app">` (l'hôte : fournit `api.rec()` et `api.save()`).
- Données : `rec = {fav, ok, non, inv, updated}`, clé `recettes-donnees-v1`. `inv` : `stock` (`{id,n,q,u,loc}`, `loc` = `FR`, `CO` ou `GM`), `mat` (`{id,n,q,cap}`), `undo`, `usedKey`, `report`.
- Ce qui est coché (semaine, épicerie, étapes) : `recettes-etat`. Spéciaux ajoutés : `recettes-speciaux`.
- Couleurs : `--accent` vaut `#7a1c2b` en clair et `#9c2238` en sombre.
- Illustrations : `dishSvg(r, kind)` ; `SH` (formes), `COL` (couleurs), `TOP` (garnitures par mots-clés, sans accents).
- Inventaire : `unitInfo`, `density` (table `DENS`, g/ml), `convertQty`, `findStock`, `addStock`, `consume`, `useSession`, `renderInv`. Deux « comptes » différents (« pot » et « c. à thé ») ne se convertissent pas et sont listés à ajuster à la main.

## À faire

1. Soustraire le stock des quantités de la liste d'épicerie (pour l'instant, une note sous l'article).
2. Formulaire pour ajouter, modifier, doubler ou retirer ses recettes.
3. Faire lire le reste du matériel (plaques, chaudrons) par le planificateur, et réglages du rythme.
4. Retravailler visuellement la liste d'épicerie et la séance.

À surveiller : « Suggérer ma semaine » peut proposer deux recettes presque identiques, parce qu'elle récompense les ingrédients partagés.
