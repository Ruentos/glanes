# Plan de reprise pour Codex : Glanes

Glanes est une PWA de vocabulaire français, sans framework (modules ES), installée hors connexion. Elle est en ligne sur https://ruentos.github.io/glanes/ ; le dépôt est `Ruentos/glanes`. La branche locale `master` suit `origin/main`.

## Règles à respecter

1. **Ne jamais pousser (`git push`) sans l'accord explicite du propriétaire.** Pousser publie le site.
2. **Ne jamais publier l'adresse e-mail du propriétaire.** Les commits utilisent l'identité locale déjà configurée.
3. Le contenu est en français et les messages de commit aussi, au format `contenu: lot N, X mots riches (premier → dernier)`.
4. Vocabulaire général uniquement. Conserver les 500 fiches de Langue verte. Écarter les doublons, les termes blessants, le jargon de niche et les archaïsmes sans usage actuel.
5. Après chaque lot, `npm test` doit afficher `ℹ fail 0` et `python -m unittest discover tools/tests` doit afficher `OK`.

## Reprise immédiate pour Claude ou Codex — 16/12/2026

**Objectif approuvé de 20 000 fiches au total, dont 500 de Langue verte.** Paliers successifs de 10 000, 15 000 et 20 000. Le premier palier est atteint localement. Les objectifs incluent les 500 fiches de Langue verte.

**Priorité immédiate — reprendre la relecture au lot 144, mot « accidenté ».** 313 fiches sur 2 851 corrigées, 2 538 restantes.

**Prochain lot à rédiger — 280 (lots 255 à 272 commités sauf 269 ; ATTENTION lot 266 commité incomplet (12 mots sur 40, agent encore en cours) : à remplacer par la version complète de brouillons/lot266.json en retirant d'abord contenu/riches/lot-266.json ; 273 à 279 en cours par agents Sonnet, brouillons dans brouillons/lotNNN.json ; vérifier git log avant de reprendre). Procédure : lire brouillons/brief_cand.md (remplacer NN), puis dedup.py, valider_lot.py, bash tools/lots/commit_lot.sh N, ajouter Co-Authored-By par amend. Commiter les lots un par un en relançant dedup.py avant chacun.** Dernier lot validé et commité — 260 (lots 255 à 260 rédigés par Claude/Sonnet, tests OK). Total local : 10632 fiches ; il en reste environ 4 800 pour atteindre 15 000. Les lots 256 à 260 ont des tailles variables (29 à 40) : dedup.py retire les doublons entre brouillons parallèles, lancer dedup après chaque commit.

Avant de reprendre, vérifier `git status -sb`, les lots de `contenu/riches/`, les brouillons locaux et le compteur de `data/riches.json`. Si un lot existe déjà, vérifier son intégration avant de poursuivre. Le lot 129 et les suivants restent locaux sans commit. Reprendre dans ce même dossier, les changements ne sont pas sur GitHub.

**Après chaque lot validé et avant toute limite de session**, actualiser ici le dernier lot, le prochain numéro, le total, le reste à produire et le cache. Si un lot reste inachevé, indiquer son chemin et les contrôles restants. Ne compter que les fiches intégrées.

## État local

- **Phase 1 en relecture.** 10 000 mots riches, dont 9 500 en vocabulaire général et 500 en Langue verte.
- Le lot 128 est commité. Les lots 129 à 254 sont intégrés localement. Les 88 tests JavaScript et les 31 tests Python passent.
- **Cache** « glanes-v359 » après corrections du lot 143.
- **Choix des mots (demande du propriétaire) :** moitié mots communs mais riches (*chipoter*, *sibyllin*), moitié mots rares mais utilisables (*atrabilaire*, *vergogne*). Pas de niche (jargon technique, archaïsmes morts). Consigne complète : **`tools/lots/brief_5k.md`**.
- Rien n'est poussé depuis v83 : demander l'accord avant `git push`.

## Suivi des lots 132 à 254
- Lot 143 — 25 fiches prioritaires corrigées et testées. 4 articles de l’Académie consultés.
- Lot 142 — 20 fiches prioritaires corrigées et testées. 4 articles de l’Académie consultés.
- Lot 141 — 28 fiches prioritaires corrigées et testées. 3 articles de l’Académie consultés.
- Lot 140 — 21 fiches prioritaires corrigées et testées. 4 articles de l’Académie consultés.

- Lots 132 à 135 — toutes les fiches prioritaires de ces quatre lots sont traitées. Le lot 134 en comptait 20 et le lot 135 en comptait 25.
- Au-delà du lot 135 — 50 corrections ciblées, dont « promener », « réduit » et « parleur ». Retrait des formulations crues repérées dans les exemples et les voisins. Les autres entrées restent dans le tableau de relecture.
- Lot 133 — 26 fiches prioritaires corrigées. Consultations ciblées de l’Académie pour 7 mots. Exemples, exercices et nuances réécrits. Tests Python et JS réussis.

- Lot 132 — 10 fiches prioritaires revues avec la 9e édition de l’Académie. Nouveaux exemples, exercices, bluffs et nuances. Tests Python et JS réussis.

122 lots de 40 et un lot de 14 ont ajouté 4 894 fiches. Les fichiers de référence sont dans `contenu/riches/`. Brouillons et journaux des tests par lot dans `brouillons/phase10/` en local. Ne pas relancer l’intégration des lots terminés.

Le fichier [relecture-10k.tsv](relecture-10k.tsv) contient les 2 538 fiches restant à contrôler sur 2 851. Reprendre au mot **accidenté**, lot 144. Voir les références par mot dans [sources-10k.txt](../data/sources-10k.txt).

Les exercices qui reprennent la définition entière affichent un blanc et un indice séparé. Le contrôle final reconstruit les 4 894 phrases à partir des bonnes réponses. Les 500 fiches de Langue verte restent inchangées.

Les fiches sont adaptées automatiquement du Wiktionnaire via Kaikki. Les contrôles portent sur les doublons, le format, la reconstruction des exemples et les tests de l’application. Relecture par sondage seulement. Vérifier en priorité le sens des exemples, les voisins et les étymologies avant publication. Aucune validation systématique par l’Académie française.

## Prochaine séance

Les 10 000 mots du [tableau des candidats](candidats-20k.tsv) sont des propositions issues du lexique local Wiktionnaire via Kaikki, classées avec wordfreq. Les lots 255 à 379 visent 15 000 et les lots 380 à 504 visent 20 000. Aucun de ces candidats n’est encore intégré. Filtrer les mots techniques, les variantes et les entrées trop banales avant rédaction. Remplacer les candidats écartés dans le tableau pour conserver 40 mots par lot.

Pour la relecture, consulter les articles individuellement selon les difficultés. Les [conditions du site de l’Académie](https://www.dictionnaire-academie.fr/CGU) excluent l’extraction automatisée. Les 57 consultations directes sont référencées dans data/sources-10k.txt. Les autres corrections reposent sur une réécriture en français courant. Le nom technique « déclenche » a été remplacé par le verbe « déclencher » dans le lot 133, encore inédit.

Après chaque série, retirer uniquement les lignes corrigées du TSV de relecture et exécuter `python tools/lots/controler_relecture.py`. Ce contrôle reconstruit les 4 894 phrases et régénère les [alertes](alertes-10k.tsv). Les alertes servent à orienter la relecture. Aucun score ne valide le sens d’un exemple. Conserver les sources à jour et ne pas réutiliser les anciens générateurs de brouillons qui écraseraient les corrections.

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

### 3. Phase 1 — 10 000 fiches intégrées, relecture en cours

Suivre les critères de `tools/lots/brief_5k.md` pour les séries de 40. Le titre historique du brief est dépassé. Adapter le dernier lot au solde du palier. Privilégier la 9e édition du [Dictionnaire de l’Académie française](https://www.dictionnaire-academie.fr/) pour les sens et usages, compléter avec le TLFi et le Wiktionnaire pour les étymologies. Rédiger des définitions et exercices originaux.

### 4. Avant de publier
Demander l'accord du propriétaire, puis lancer `git push`. Après la publication, vérifier que `https://ruentos.github.io/glanes/sw.js` affiche la nouvelle version du cache.

## Pièges vus pendant les lots 90 à 110
- Un rédacteur a inventé « irrisoire » : vérifier que chaque mot existe vraiment.
- Doublons de forme (« blottir » contre « se blottir ») : `dedup.py` les attrape, pas `valider_lot.py`.
- Verbe à contresens (« moucher une remarque » : on mouche quelqu'un).
- Mots d'une même famille (« épatant » quand « épater » existe, « dérobé »/« dérober ») : `dedup.py` ne les voit pas, les retirer à la relecture.
- Éviter les mots à connotation ethnique (« chinoiserie »).
