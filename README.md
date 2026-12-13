# Glanes

App web de vocabulaire français : comprendre de nouveaux mots, puis apprendre à les employer.
Rituel quotidien (Bluff, mot juste, rappels espacés), défi d'écriture, herbier à niveaux, mode libre sur ~62 000 mots.
Installable sur téléphone (« Ajouter à l'écran d'accueil ») et utilisable hors ligne.

## Lancer l'app

```
python -m http.server 8000
```

puis ouvrir http://localhost:8000. Pour simuler un autre jour pendant les tests : `http://localhost:8000/?jour=2026-12-20`.

## Tests

```
npm test                                   # logique du jeu (Node, sans dépendance)
python -m unittest discover tools/tests    # outils de données
```

## Données

- `data/lexique.tsv` (étage simple) : `python tools/import_lexique.py tools/brut/fr-extract.jsonl.gz data/lexique.tsv`,
  à partir de l'export kaikki.org (https://kaikki.org/dictionary/downloads/fr/fr-extract.jsonl.gz, ~740 Mo, non versionné).
- `data/riches.json` (étage riche) : `python tools/build_riches.py`, à partir de `contenu/riches/lot-*.json`.
  Pour ajouter des mots, suivre `contenu/README.md`.
- Après tout changement de fichier, incrémenter `VERSION` dans `sw.js` pour que les téléphones se mettent à jour.

## Sources

Définitions issues du Wiktionnaire (CC BY-SA 4.0), extraites par kaikki.org. Fréquences : wordfreq.
Conception et plan : `docs/superpowers/`.
