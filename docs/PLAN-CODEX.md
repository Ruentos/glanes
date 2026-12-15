# Plan de reprise pour Codex : Glanes

Glanes est une PWA de vocabulaire français, sans framework (modules ES), installée hors connexion. Elle est en ligne sur https://ruentos.github.io/glanes/ ; le dépôt est `Ruentos/glanes`. La branche locale `master` suit `origin/main`.

## Règles à respecter

1. **Ne jamais pousser (`git push`) sans l'accord explicite du propriétaire.** Pousser publie le site.
2. **Ne jamais publier l'adresse e-mail du propriétaire.** Les commits utilisent l'identité locale déjà configurée.
3. Le contenu est en français et les messages de commit aussi, au format `contenu: lot N, X mots riches (premier → dernier)`.
4. **Aucune limite de niveau.** Les mots courants mais imagés (*malice*, *bruine*), les mots soutenus, littéraires, rarissimes (*callipyge*, *nycthémère*) ou vulgaires sont tous les bienvenus : on étend le vocabulaire, on ne le limite pas. On écarte un mot seulement s'il est employé à contresens, s'il est en double ou s'il est blessant envers un groupe.
5. Après chaque lot, `npm test` doit afficher `ℹ fail 0` et `python -m unittest discover tools/tests` doit afficher `OK`.

## Où en est le projet (15/12/2026)

- **Mots riches :** 3 443, dont 2 943 dans le vocabulaire général et 500 dans Langue verte, répartis entre `contenu/riches/lot-002.json` et `lot-089.json`. Le build les rassemble dans `data/riches.json`.
- **Cache :** la version actuelle est `glanes-v96`, indiquée dans `sw.js`. Chaque lot la fait monter de 1, automatiquement.
- **Langue verte :** 500 entrées uniques. Les lots 83 à 89 apportent 280 fiches et les lots précédents en fournissent 220, sans doublons ni changement de registre.
  - Dictionnaire visible par défaut, apprentissage désactivé par défaut. Les deux réglages sont indépendants.
  - Une découverte sur dix environ si activé. La désactivation retire aussi les rappels, défis et bonus concernés sans effacer les cartes.
  - Pour chaque nouvelle entrée de Langue verte, même familière, compléter les catégories dans `js/logique/verte.js`.

## Comment produire un lot

1. Rédiger `brouillons/lotNN.json` en suivant **`tools/lots/consigne.md`**, qui fixe le format exact d'une entrée et prend `contenu/riches/lot-011.json` comme modèle. Le dossier `brouillons/` n'est pas versionné.
2. Lancer `PYTHONIOENCODING=utf-8 python tools/lots/valider_lot.py brouillons/lotNN.json`. Le script :
   - vérifie le format de chaque entrée ;
   - signale les mots déjà présents dans un lot ;
   - affiche chaque phrase à trou une fois remplie.
3. **Relire chaque phrase remplie.** Défauts fréquents :
   - article seul devant le mot (« une affliction », à changer en « son affliction » ou « une affliction profonde ») ;
   - accords (« la villa était orné ») ;
   - verbe mal construit (« la source a fini par tarir » au lieu de « se tarir ») ;
   - mot employé à contresens (*cénobite* ≠ ermite ; *nénie* = chant funèbre) ;
   - paraphrase entre accolades qui ne s'accorde plus avec la phrase.
4. Lancer `bash tools/lots/commit_lot.sh NN`. Le script copie le lot dans `contenu/riches/lot-0NN.json`, construit `data/riches.json`, lance les tests, fait monter le cache et commite.
5. **Format JSON :** indentation de 2 espaces, fins de ligne LF, UTF-8 sans échappement ASCII (`json.dumps(..., ensure_ascii=False, indent=2)`, fichier ouvert avec `newline='\n'`). Sinon le diff touche tout le fichier.

## Tâches, dans l'ordre

### 1. Lots 80 à 82 terminés
121 fiches de vocabulaire général (65 courantes, 42 soutenues et 14 littéraires). Dans le lot 80, « éclaircie » remplace « dondon » pour éviter une appellation péjorative. Les lots 81 et 82 couvrent les lettres A à L puis M à Z.

### 2. Lots 83 à 89 terminés
Les 500 étymologies ont été relues et 146 formulations révisées. Consulter [le relevé des sources et limites](ETYMOLOGIES-VERTE.md) pour les hypothèses et les origines non établies.

Dictionnaire, filtres, fiche et réglages vérifiés localement. Pour les prochains lots, garder des exemples drôles et éviter les insultes visant un groupe.

### 3. Lots 90 et plus : continuer à étendre le vocabulaire
Mélanger mots rares, mots soutenus, mots courants mais imagés et mots vulgaires. Les initiales X, Y et W sont peu représentées.

### 4. Avant de publier
Demander l'accord du propriétaire, puis lancer `git push`. Après la publication, vérifier que `https://ruentos.github.io/glanes/sw.js` affiche la nouvelle version du cache.
