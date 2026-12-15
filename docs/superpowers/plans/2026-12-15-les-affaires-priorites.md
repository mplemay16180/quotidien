# Les affaires : priorités, récurrences calendrier et modes — plan

**Goal :** ajouter la priorité à 3 niveaux, des récurrences calendrier et des modes à `les-affaires/index.html`, sans casser les données existantes.

**Architecture :** tout dans le bloc `<script id="app">` du fichier ; mêmes données sous `ma-liste-v1`, champs ajoutés `p`, `a`, `cr`, `mo` et `modes`.

**Spec :** `docs/superpowers/specs/2026-12-15-les-affaires-priorites-design.md`

## Contraintes globales
- Un seul fichier, pas de framework ni de build ; clé `localStorage` inchangée.
- Aucune donnée réelle dans le code ou les tests (dépôt public).

## Points à surveiller
- Données d'avant (sans `p`, `mo`, `cr`, `a`) : l'affichage reste identique.
- Récurrence « 5e/dernier » jour d'un mois court et « le 31 » en février.
- Action urgente et en attente : « En attente » l'emporte jusqu'à la date de relance.
- Mode éteint : actions cachées des sections et des compteurs, mais présentes dans l'historique et l'export.
- Décocher une action récurrente retire toujours l'occurrence suivante non touchée.

## Tâches
1. **Récurrences** : `parseRec(r)`, `nextDate(base, r)` (nouveaux codes `Ns`, `mdX[/N]`, `mR-J[/N]`), `recLabel(r)`, champs « Personnalisée » dans Modifier. Test : script Node qui extrait les fonctions et vérifie des dates connues (2e lundi de janvier 2027 = 2027-01-11 ; dernier vendredi de février 2027 = 2027-02-26 ; le 31 aux 1 mois après 2027-01-31 = 2027-02-28).
2. **Priorité** : champ `p` dans Modifier, section « Priorité », tri « Important » en tête, section « À garder en vue », bouton « J'y ai touché », remontée « à revoir » après `REVOIR_JOURS = 14`. Test Playwright avec actions fictives.
3. **Modes** : `state.modes`, choix du mode dans Modifier (avec « Nouveau mode… »), pastilles à allumer/éteindre, suppression d'un mode inutilisé. Test Playwright.
4. **Doc et vérification** : `docs/les-affaires.md`, `CHANGELOG.md` ; test Playwright de toutes les apps (aucune erreur console, pied Exporter/Importer visible).
