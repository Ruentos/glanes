# Plan de reprise pour Codex : Glanes

Glanes est une PWA de vocabulaire français, sans framework (modules ES), installée hors connexion. Elle est en ligne sur https://ruentos.github.io/glanes/ ; le dépôt est `Ruentos/glanes`. La branche locale `master` suit `origin/main`.

## Règles à respecter

1. **Ne jamais pousser (`git push`) sans l'accord explicite du propriétaire.** Pousser publie le site.
2. **Ne jamais publier l'adresse e-mail du propriétaire.** Les commits utilisent l'identité locale déjà configurée.
3. Le contenu est en français et les messages de commit aussi, au format `contenu: lot N, X mots riches (premier → dernier)`.
4. Vocabulaire général uniquement. Conserver les 500 fiches de Langue verte. Écarter les doublons, les termes blessants, le jargon de niche et les archaïsmes sans usage actuel.
5. Après chaque lot, `npm test` doit afficher `ℹ fail 0` et `python -m unittest discover tools/tests` doit afficher `OK`.

## Reprise immédiate pour Claude ou Codex — 16/12/2026

**Objectif approuvé de 20 000 fiches au total, dont 500 de Langue verte.** Paliers successifs de 10 000, 15 000 et 20 000. Travailler sur les 10 000 en premier. Les objectifs incluent les 500 fiches de Langue verte.

**Prochain lot à rédiger — 132.** Il manque 4 894 fiches au premier palier. Le dernier lot validé est le 131.

Avant de reprendre, vérifier `git status -sb`, les lots de `contenu/riches/`, les brouillons locaux et le compteur de `data/riches.json`. Si un lot existe déjà, vérifier son intégration avant de poursuivre. Le lot 129 et les suivants restent locaux sans commit. Reprendre dans ce même dossier, les changements ne sont pas sur GitHub.

**Après chaque lot validé et avant toute limite de session**, actualiser ici le dernier lot, le prochain numéro, le total, le reste à produire et le cache. Si un lot reste inachevé, indiquer son chemin et les contrôles restants. Ne compter que les fiches intégrées.

## État local

- **Phase 1 en cours.** 5 106 mots riches, dont 4 606 en vocabulaire général et 500 en Langue verte.
- Le lot 128 est commité. Les lots 129 à 131 sont intégrés et validés localement, sans commit. Les 87 tests JavaScript et les 31 tests Python passent.
- **Cache** `glanes-v135` dans `sw.js`. Déjà incrémenté pour le lot 131.
- **Choix des mots (demande du propriétaire) :** moitié mots communs mais riches (*chipoter*, *sibyllin*), moitié mots rares mais utilisables (*atrabilaire*, *vergogne*). Pas de niche (jargon technique, archaïsmes morts). Consigne complète : **`tools/lots/brief_5k.md`**.
- Rien n'est poussé depuis v83 : demander l'accord avant `git push`.

## Prochaine séance

Claude peut commencer au lot 132. Les lots 130 et 131 ont surtout ajouté des noms. Pour varier, privilégier les verbes et adjectifs, avec environ 20 mots courants à sens riche et 20 mots moins fréquents mais utilisables. Il reste 122 lots de 40 et un dernier complément de 14 si tous les lots sont complets. Vérifier le total après chaque intégration.

Sous Windows, le Python utilisé pour les tests se trouve dans `$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe`. Si nécessaire, définir `$env:PYTHONPATH="brouillons/deps"` pour wordfreq et `$env:PYTHONIOENCODING="utf-8"` dans PowerShell. Le fichier `tools/brut/fr-extract.jsonl.gz` contient les notices locales du Wiktionnaire.

## Comment produire un lot

1. Rédiger `brouillons/lotNN.json` en suivant **`tools/lots/consigne.md`**, qui fixe le format exact d'une entrée et prend `contenu/riches/lot-011.json` comme modèle. Le dossier `brouillons/` n'est pas versionné.
2. Lancer `python tools/lots/dedup.py brouillons/lotNN.json` (retire les doublons, y compris « se X » / « X »), puis `PYTHONIOENCODING=utf-8 python tools/lots/valider_lot.py brouillons/lotNN.json`. Le script :
   - vérifie le format de chaque entrée ;
   - signale les mots déjà présents dans un lot ;
   - affiche chaque phrase à trou une fois remplie.
3. **Relire chaque phrase remplie.** Défauts fréquents :
   - article seul devant le mot (« une affliction », à changer en « son affliction » ou « une affliction profonde ») ;
   - accords (« la villa était orné ») ;
   - verbe mal construit (« la source a fini par tarir » au lieu de « se tarir ») ;
   - mot employé à contresens (*cénobite* ≠ ermite ; *nénie* = chant funèbre) ;
   - paraphrase entre accolades qui ne s'accorde plus avec la phrase.
4. Copier le lot dans `contenu/riches/lot-NNN.json`, lancer `python tools/build_riches.py`, exécuter les deux suites de tests, puis incrémenter le cache une seule fois. Ne pas lancer le script de commit automatique pendant cette phase.
5. **Format JSON :** indentation de 2 espaces, fins de ligne LF, UTF-8 sans échappement ASCII (`json.dumps(..., ensure_ascii=False, indent=2)`, fichier ouvert avec `newline='\n'`). Sinon le diff touche tout le fichier.

## Tâches, dans l'ordre

### 1. Lots 80 à 82 terminés
121 fiches de vocabulaire général (65 courantes, 42 soutenues et 14 littéraires). Dans le lot 80, « éclaircie » remplace « dondon » pour éviter une appellation péjorative. Les lots 81 et 82 couvrent les lettres A à L puis M à Z.

### 2. Lots 83 à 89 terminés
Les 500 étymologies ont été relues et 146 formulations révisées. Consulter [le relevé des sources et limites](ETYMOLOGIES-VERTE.md) pour les hypothèses et les origines non établies.

Dictionnaire, filtres, fiche et réglages vérifiés localement. Pour les prochains lots, garder des exemples drôles et éviter les insultes visant un groupe.

### 3. Phase 1 — 10 000 fiches

Suivre les critères de `tools/lots/brief_5k.md` pour les séries de 40. Le titre historique du brief est dépassé. Adapter le dernier lot au solde du palier. Privilégier la 9e édition du [Dictionnaire de l’Académie française](https://www.dictionnaire-academie.fr/) pour les sens et usages, compléter avec le TLFi et le Wiktionnaire pour les étymologies. Rédiger des définitions et exercices originaux.

### 4. Avant de publier
Demander l'accord du propriétaire, puis lancer `git push`. Après la publication, vérifier que `https://ruentos.github.io/glanes/sw.js` affiche la nouvelle version du cache.

## Pièges vus pendant les lots 90 à 110
- Un rédacteur a inventé « irrisoire » : vérifier que chaque mot existe vraiment.
- Doublons de forme (« blottir » contre « se blottir ») : `dedup.py` les attrape, pas `valider_lot.py`.
- Verbe à contresens (« moucher une remarque » : on mouche quelqu'un).
- Mots d'une même famille (« épatant » quand « épater » existe, « dérobé »/« dérober ») : `dedup.py` ne les voit pas, les retirer à la relecture.
- Éviter les mots à connotation ethnique (« chinoiserie »).
