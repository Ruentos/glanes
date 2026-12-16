# Plan de reprise pour Codex : Glanes

Glanes est une PWA de vocabulaire français, sans framework (modules ES), installée hors connexion. Elle est en ligne sur https://ruentos.github.io/glanes/ ; le dépôt est `Ruentos/glanes`. La branche locale `master` suit `origin/main`.

## Règles à respecter

1. **Ne jamais pousser (`git push`) sans l'accord explicite du propriétaire.** Pousser publie le site.
2. **Ne jamais publier l'adresse e-mail du propriétaire.** Les commits utilisent l'identité locale déjà configurée.
3. Le contenu est en français et les messages de commit aussi, au format `contenu: lot N, X mots riches (premier → dernier)`.
4. Vocabulaire général uniquement. Conserver les 500 fiches de Langue verte. Écarter les doublons, les termes blessants, le jargon de niche et les archaïsmes sans usage actuel.
5. Après chaque lot, `npm test` doit afficher `ℹ fail 0` et `python -m unittest discover tools/tests` doit afficher `OK`.

## Reprise immédiate pour Claude ou Codex — 16/12/2026

**Objectif approuvé de 20 000 fiches au total, dont 500 de Langue verte.** Paliers successifs de 10 000, 15 000 et 20 000. Les trois paliers sont atteints localement. Les objectifs incluent les 500 fiches de Langue verte.

**Priorité immédiate — reprendre la relecture au lot 168 (voir la première ligne de docs/relecture-10k.tsv).** 1 980 fiches restantes sur 2 851 (lots 154 à 167 relus par Claude/Sonnet). Procédure : brouillons/brief_relecture.md, un agent par lot, puis build_riches.py, tests, retrait des lignes du TSV, controler_relecture.py. Lots 154 à 167 commités et repassés (un exemple par sens). Vague 168 à 175 en cours par agents Sonnet (ne commiter que les lots relus ; vérifier git status). Le champ exemples accepte maintenant 2 à 8 phrases (un par sens, build_riches.py et test mis à jour), defi.exemples reste à 2-3. Les lots 154 à 159 (commités) sont à repasser pour ajouter un exemple par sens, y compris familier/argotique/vulgaire. Règles du propriétaire : AUCUNE censure, aucune limite du nombre de sens ; garder TOUS les sens (polysémie, numérotés dans la définition) y compris vulgaires/familiers/argotiques ; ne jamais les écarter.

**20 000 fiches intégrées localement.** Lots 255 à 505 terminés. Les deux paliers ont été atteints. Prochain travail — relecture éditoriale. Ne pas ajouter de lot 506 sans nouvel objectif.

Avant de reprendre, vérifier `git status -sb`, les lots de `contenu/riches/`, les brouillons locaux et le compteur de `data/riches.json`. Si un lot existe déjà, vérifier son intégration avant de poursuivre. Les lots jusqu’au 505 sont enregistrés localement dans f0d8bd1. Vérifier les relectures ultérieures avec git status et git log. Reprendre dans ce même dossier, les changements ne sont pas sur GitHub.

**Après chaque lot validé et avant toute limite de session**, actualiser ici le dernier lot, le prochain numéro, le total, le reste à produire et le cache. Si un lot reste inachevé, indiquer son chemin et les contrôles restants. Ne compter que les fiches intégrées.

## Sens multiples — consigne du propriétaire

Conserver les autres sens attestés dans le champ facultatif `autresSens` (liste de textes avec domaine ou registre). Une seule entrée par mot. Garder un sens clair pour la question et ses exemples. Aucun autre sens valable ne doit servir de réponse fausse. Afficher les sens complémentaires après la réponse au Bluff et au Mot juste, ainsi que dans l’Herbier. Avant une réécriture, comparer la fiche antérieure et conserver les acceptions pertinentes. Distinguer les homonymes et leurs origines si nécessaire.

Première passe sur les lots 146 à 152 — 169 sens complémentaires sur 115 fiches. Couverture partielle. Reprendre cette vérification dans chaque lot suivant et revenir ensuite sur les lots antérieurs à 146. Les 14 259 exemples externes restent à vérifier séparément.

Suivi global des sens complémentaires — 194 sens sur 130 fiches. Dernier lot revu 153.
## Contrôle des lots automatisés

Dernière passe du 16 décembre — 11 fiches reprises avec l’Académie, dont 6 remplacements. Voir data/sources-20k.txt. Les 88 tests JavaScript et 31 tests Python passent. Sur 9 140 fiches préparées automatiquement, 8 354 ont au moins un exemple externe dont le sens reste à contrôler, dont 5 905 avec deux exemples externes (14 259 exemples à contrôler). Ce suivi est distinct des 2 302 priorités du premier palier.

20 000 fiches reconstruites depuis les lots. 15 corrections supplémentaires après sondage, dont un remplacement et quatre consultations ciblées de l’Académie (air, canette, retraiter, prothèse). Les références de cette passe figurent dans data/sources-20k.txt.

Palier de 15 000 vérifié par reconstruction intégrale. Une seconde passe a repris 28 fiches, dont quinze remplacements, et corrigé les renvois dans les exercices liés.

Claude a intégré les lots 255 à 272. Les lots 274, 275, 276 et 278 ont été repris depuis ses brouillons, dédoublonnés et complétés. Les lots 273, 277, 279 et suivants sont préparés automatiquement à partir de Kaikki, Tatoeba, ELTeC et des romans français du projet Gutenberg. Les sources sont accessibles depuis les réglages. Contrôles de format, unicité, reconstruction des réponses, tests Python et JavaScript après chaque lot. Relecture linguistique par sondage seulement. À vérifier avant publication, en priorité les exemples externes et les mots polysémiques du [tableau de suivi](relecture-20k.tsv). « Même sens » signifie que l’exemple provient de la même rubrique du Wiktionnaire. Les autres rapprochements restent à confirmer.

Les brouillons locaux sont dans `brouillons/reprise/` avec les journaux de tests. Les fichiers de contenu et le compteur intégré font foi. Le lot 380 doit contenir 20 fiches pour atteindre exactement 15 000, puis les lots 381 à 505 en comptent 40 chacun.

## État local

- **Palier de 20 000 atteint, relecture en cours.** 20 000 mots riches, dont 19 500 en vocabulaire général et 500 en Langue verte.
- Lot 266 remplacé par sa version complète. Le compteur de data/riches.json prime sur le nombre théorique de mots par lot.
- **Cache** « glanes-v619 » après corrections du lot 153.
- **Choix des mots (demande du propriétaire) :** moitié mots communs mais riches (*chipoter*, *sibyllin*), moitié mots rares mais utilisables (*atrabilaire*, *vergogne*). Pas de niche (jargon technique, archaïsmes morts). Consigne complète : **`tools/lots/brief_5k.md`**.
- Rien n'est poussé depuis v83 : demander l'accord avant `git push`.

## Suivi des lots 132 à 254
- Lot 153 — 22 fiches prioritaires corrigées et testées. 4 articles de l’Académie consultés.
- Lot 152 — 25 fiches prioritaires corrigées et testées. 5 articles de l’Académie consultés.
- Lot 151 — 26 fiches prioritaires corrigées et testées. 6 articles de l’Académie consultés.
- Lot 150 — 26 fiches prioritaires corrigées et testées. 5 articles de l’Académie consultés.
- Lot 149 — 25 fiches prioritaires corrigées et testées. 7 articles de l’Académie consultés.
- Lot 148 — 28 fiches prioritaires corrigées et testées. 7 articles de l’Académie consultés.
- Lot 147 — 17 fiches prioritaires corrigées et testées. 5 articles de l’Académie consultés.
- Lot 146 — 18 fiches prioritaires corrigées et testées. 7 articles de l’Académie consultés.
- Lot 145 — 24 fiches prioritaires corrigées et testées. 2 articles de l’Académie consultés.
- Lot 144 — 25 fiches prioritaires corrigées et testées. 3 articles de l’Académie consultés.
- Lot 143 — 25 fiches prioritaires corrigées et testées. 4 articles de l’Académie consultés.
- Lot 142 — 20 fiches prioritaires corrigées et testées. 4 articles de l’Académie consultés.
- Lot 141 — 28 fiches prioritaires corrigées et testées. 3 articles de l’Académie consultés.
- Lot 140 — 21 fiches prioritaires corrigées et testées. 4 articles de l’Académie consultés.
- Lots 136 à 139 — 88 fiches prioritaires corrigées et testées.

- Lots 132 à 135 — toutes les fiches prioritaires de ces quatre lots sont traitées. Le lot 134 en comptait 20 et le lot 135 en comptait 25.
- Au-delà du lot 135 — 50 corrections ciblées, dont « promener », « réduit » et « parleur ». Retrait des formulations crues repérées dans les exemples et les voisins. Les autres entrées restent dans le tableau de relecture.
- Lot 133 — 26 fiches prioritaires corrigées. Consultations ciblées de l’Académie pour 7 mots. Exemples, exercices et nuances réécrits. Tests Python et JS réussis.

- Lot 132 — 10 fiches prioritaires revues avec la 9e édition de l’Académie. Nouveaux exemples, exercices, bluffs et nuances. Tests Python et JS réussis.

122 lots de 40 et un lot de 14 ont ajouté 4 894 fiches. Les fichiers de référence sont dans `contenu/riches/`. Brouillons et journaux des tests par lot dans `brouillons/phase10/` en local. Ne pas relancer l’intégration des lots terminés.

Le fichier [relecture-10k.tsv](relecture-10k.tsv) contient les 2 302 fiches restant à contrôler sur 2 851. Reprendre au mot **appendice**, lot 154. Voir les références par mot dans [sources-10k.txt](../data/sources-10k.txt).

Les exercices qui reprennent la définition entière affichent un blanc et un indice séparé. Le contrôle final reconstruit les 4 894 phrases à partir des bonnes réponses. Les 500 fiches de Langue verte restent inchangées.

Les fiches sont adaptées automatiquement du Wiktionnaire via Kaikki. Les contrôles portent sur les doublons, le format, la reconstruction des exemples et les tests de l’application. Relecture par sondage seulement. Vérifier en priorité le sens des exemples, les voisins et les étymologies avant publication. Aucune validation systématique par l’Académie française.

## Prochaine séance

Reprendre au lot 154 dans [le suivi prioritaire](relecture-10k.tsv). Le [tableau des 10 000 ajouts](candidats-20k.tsv) correspond aux lots intégrés de 255 à 505. En cas de remplacement, synchroniser le tableau, les sources et les exercices puis reconstruire data/riches.json.

Pour la relecture, consulter les articles individuellement selon les difficultés. Les [conditions du site de l’Académie](https://www.dictionnaire-academie.fr/CGU) excluent l’extraction automatisée. Les 109 consultations directes sont référencées dans data/sources-10k.txt. Les autres corrections reposent sur une réécriture en français courant. Le nom technique « déclenche » a été remplacé par le verbe « déclencher » dans le lot 133, encore inédit.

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
