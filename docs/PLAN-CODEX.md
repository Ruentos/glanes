# Plan de reprise pour Codex : Glanes

Glanes est une PWA de vocabulaire français, sans framework (modules ES), installée hors connexion. Elle est en ligne sur https://ruentos.github.io/glanes/ ; le dépôt est `Ruentos/glanes`. La branche locale `master` suit `origin/main`.

## Règles à respecter

1. **Ne jamais pousser (`git push`) sans l'accord explicite du propriétaire.** Pousser publie le site.
2. **Ne jamais publier l'adresse e-mail du propriétaire.** Les commits utilisent l'identité locale déjà configurée.
3. Le contenu est en français et les messages de commit aussi, au format `contenu: lot N, X mots riches (premier → dernier)`.
4. **Aucune limite de niveau.** Les mots courants mais imagés (*malice*, *bruine*), les mots soutenus, littéraires, rarissimes (*callipyge*, *nycthémère*) ou vulgaires sont tous les bienvenus : on étend le vocabulaire, on ne le limite pas. On écarte un mot seulement s'il est employé à contresens, s'il est en double ou s'il est blessant envers un groupe.
5. Après chaque lot, `npm test` doit afficher `ℹ fail 0` et `python -m unittest discover tools/tests` doit afficher `OK`.

## Où en est le projet (15/12/2026)

- **Mots riches :** environ 3 040, répartis entre `contenu/riches/lot-002.json` et `lot-079.json`. Le build les rassemble dans `data/riches.json`.
- **Cache :** la version actuelle est `glanes-v85`, indiquée dans `sw.js`. Chaque lot la fait monter de 1, automatiquement.
- **Langue verte :** cette fonctionnalité est codée mais n'a encore aucun mot. Un mot vulgaire est un mot riche avec `"registre": "vulgaire"`.
  - Il apparaît dans le rituel quotidien comme les autres mots riches.
  - Il apparaît aussi dans la section « Langue verte » de l'accueil, qui reste cachée tant qu'elle ne contient aucun mot.
  - Le code se trouve dans `js/logique/verte.js`, `js/ecrans/verte.js` et `tests/verte.test.js`.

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

### 1. Récupérer les lots 80 à 82 (rédigés juste avant la pause)
Ils sont peut-être déjà écrits dans `C:\Users\yhp\AppData\Local\Temp\claude\s\756505604260\scratchpad\` sous les noms `lot80.json`, `lot81.json` et `lot82.json` :
- **lot 80 :** 41 mots écartés trop vite, à remettre (liste 2 et 3 de `brouillons/lots79.json`) ;
- **lot 81 :** des mots rares, de A à L ;
- **lot 82 :** des mots rares, de M à Z.

Pour chaque fichier présent : le copier dans `brouillons/`, le valider, relire les phrases, puis lancer `commit_lot.sh`. Pour chaque fichier absent : le rédiger soi-même avec la même mission.

### 2. Lot 83 et suivants : la langue verte
Rédiger 40 mots avec `"registre": "vulgaire"` : gros mots, jurons, argot cru et insultes classiques (*emmerder*, *bordel*, *foutre*, *couillon*, *se branler*, *chiant*, *merdier*, *trou du cul*, *bordel de Dieu*, *putain*, *connard*…).
- **Le ton :** des définitions exactes, avec l'étymologie, et des exemples drôles.
- **À éviter :** les insultes qui visent une origine, une religion, une orientation sexuelle ou un handicap.

Une fois le lot commité, vérifier dans l'app que la tuile « Langue verte » apparaît sur l'accueil, puis ouvrir une fiche.
Pour servir l'app en local : `npx serve .` ou `python -m http.server`.

### 3. Lots 84 et plus : continuer à étendre le vocabulaire
Mélanger mots rares, mots soutenus, mots courants mais imagés et mots vulgaires. Les initiales X, Y et W sont peu représentées.

### 4. Avant de publier
Demander l'accord du propriétaire, puis lancer `git push`. Après la publication, vérifier que `https://ruentos.github.io/glanes/sw.js` affiche la nouvelle version du cache.
