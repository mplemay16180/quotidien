# Activité physique

Un coach de mise en forme à la maison : séances guidées à la voix, avec minuterie, illustrations des poses et musique.

## Ce que la page fait

- Séances : le plancher (yoga doux, presque tous les jours), séance A (rameur, renforcement, combo), séance B (yoga, mobilité, balance board, combo).
- La voix annonce chaque mouvement, le temps restant et le suivant. Tempo pour le rameur.
- Silhouettes en volume, aux poses fluides pensées avec un background en yoga ; les poses tenues respirent doucement et ont un tapis.
- Une liste Spotify par séance (lien « Musique »).
- Réglages : niveau du combo, voix, débit, tempo.
- Thème indigo et mauve : mauve pour l'exercice, vert d'eau pour le repos, doré pour « prépare-toi ». Photo de fond fixe (guerrière au lever du soleil) ; à l'ordinateur, la photo reste à gauche et le contenu à droite.

## Notes techniques

- Deux fichiers : `index.html` et `fond.jpg`. Pour changer la photo, remplacer seulement `fond.jpg`.
- La photo de fond a été générée par IA (ChatGPT).
- À l'ordinateur (règle `@media (min-width: 1000px)`), la photo occupe la gauche en pleine hauteur ; le fondu vers l'indigo commence après le soleil (47vh) et finit au bord de l'image (56vh).
- Poses : objet `P` du script `FIG`, `F(tête, épaules, hanches, bras 1, bras 2, jambe 1, jambe 2, options)`. `y: 1` marque une pose de yoga. Dessin dans `body()`, passage d'une pose à l'autre dans `mix()` (rotation des articulations, les membres gardent leur longueur).
- Couleurs : jetons dans `:root` ; silhouettes : règles `.fg …`.
- Préférences : clé `minuteur-prefs` (aussi lue par Recettes pour choisir la voix).
- La voix du coach est en anglais : la voix française du navigateur lisait mal. Le choix de la voix se fait dans les réglages.
