# Quotidien

Quatre petites applications web pour faire rouler la maison. Chacune tient dans un seul fichier HTML, sans serveur et sans compte.

**Site :** https://mplemay16180.github.io/quotidien/

| Application | Lien | Ce qu'elle fait | Thème |
| --- | --- | --- | --- |
| Les affaires | [les-affaires/](https://mplemay16180.github.io/quotidien/les-affaires/) | Registre d'actions : catégories, suivis « en attente », récurrences, historique | Vert sauge, fond pastel |
| Recettes | [recettes/](https://mplemay16180.github.io/quotidien/recettes/) | Cuisine en lot : banque de recettes, épicerie, séance dictée, inventaire | Bordeaux |
| Activité physique | [activite-physique/](https://mplemay16180.github.io/quotidien/activite-physique/) | Séances guidées à la voix (yoga, rameur, renforcement) | Indigo et mauve |
| Ménage | [menage/](https://mplemay16180.github.io/quotidien/menage/) | Tâches par fréquence, ce qui est dû aujourd'hui | Marine et bleu |

La page d'accueil affiche aussi une **vue d'ensemble** (jour, semaine, mois) de Les affaires, du Ménage, d'Activité physique et de Recettes, en lecture seule : un clic ouvre l'app sur l'élément.

## Tes données

- Tout ce que tu inscris (choses à faire, inventaire, tâches cochées, préférences) reste dans **le navigateur de l'appareil** (`localStorage`). Rien n'est envoyé sur GitHub ni ailleurs.
- Chaque personne qui ouvre le site a donc ses propres données, et ton cell et ton ordi ont chacun les leurs.
- Pour passer tes données d'un appareil à l'autre, ou en garder une copie : boutons **Exporter mes données** et **Importer** au bas de chaque application.
- Vider les données du navigateur efface tout : exporte de temps en temps.

## Structure du dépôt

```
quotidien/
├── index.html                  Page d'accueil (liens vers les 4 apps)
├── les-affaires/
│   ├── index.html
│   └── fond.jpg                Photo de fond
├── recettes/index.html
├── activite-physique/
│   ├── index.html
│   └── fond.jpg                Photo de fond
├── menage/index.html
├── commun/sauvegarde.js        Exporter / Importer, dossier de sauvegarde, rappel : partagés par les 4 apps
├── docs/                       Une page par app + historique
├── CHANGELOG.md
└── CLAUDE.md                   Consignes pour Claude quand il modifie le dépôt
```

## Modifier une application

1. Modifier le fichier `index.html` de l'app (ou demander à Claude).
2. Tester dans un navigateur, à partir d'un petit serveur local (les liens entre apps sont relatifs) :
   ```powershell
   cd $HOME\Depots
   python -m http.server 8000
   ```
   puis ouvrir http://localhost:8000/quotidien/
3. `git add`, `git commit`, `git push`. GitHub Pages remet le site à jour en une minute ou deux.

## Documentation

- [Les affaires](docs/les-affaires.md)
- [Recettes](docs/recettes.md)
- [Activité physique](docs/activite-physique.md)
- [Ménage](docs/menage.md)
- [Historique des décisions](docs/historique.md)
