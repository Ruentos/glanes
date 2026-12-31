# Plan de reprise pour Codex : Glanes

Glanes est une PWA de vocabulaire français, sans framework (modules ES), installée hors connexion. Elle est en ligne sur https://ruentos.github.io/glanes/ ; le dépôt est `Ruentos/glanes`. La branche locale `master` suit `origin/main`.

Reprise du 17 décembre après la publication de la version glanes-v640. Le rituel propose cinq mots nouveaux si disponibles, un Mot juste en cas de découverte, puis jusqu’à cinq rappels en plus (publié le 29/12, glanes-v708). La version glanes-v709 (29/12, publiée) ne supprime plus que les caches de Glanes, pour cohabiter avec Angloword sur la même adresse. La version glanes-v710 (31/12, prête, publication sur accord) recherche les mises à jour au retour dans l’application et se recharge, garde les données dans un cache à part (`DONNEES` dans `sw.js`, nom vérifié par `tests/sw.test.js`) et recompose un rituel pas encore commencé quand `FORMULE` change. À chaque version, incrémenter `VERSION` dans `sw.js` et `VERSION_APP` dans `js/maj.js` ; si `data/` change, reprendre le nom `DONNEES` indiqué par le test. Les sessions commencées sont conservées. Le bilan distingue score et maîtrise. Le mode libre affiche les 24 760 mots distincts accessibles au tirage actuel.

Langue verte propose désormais un Bluff indépendant de cinq mots et le dictionnaire. Positions équilibrées sur six cartes en rituel et en mode libre. Guigne et boudoir corrigés pour ne plus présenter un sens réel comme faux.

**Angloword**, l'app sœur pour l'anglais, a son propre dépôt (`C:\Users\yhp\angloword`) et son propre plan : `docs/PLAN-CODEX.md` dans ce dépôt. C'est le chantier en cours.

## Règles à respecter

1. **Ne jamais pousser (`git push`) sans l'accord explicite du propriétaire.** Pousser publie le site.
2. **Ne jamais publier l'adresse e-mail du propriétaire.** Les commits utilisent l'identité locale déjà configurée.
3. Le contenu est en français et les messages de commit aussi, au format `contenu: lot N, X mots riches (premier → dernier)`.
4. Conserver les 500 fiches de Langue verte et respecter leur réglage. Pour les mots intégrés, conserver tous les sens attestés, même rares, anciens, techniques, régionaux, figurés, familiers, argotiques, injurieux ou vulgaires. Préciser le domaine et le registre. Aucun plafond de sens.
5. Après chaque lot, `npm test` doit afficher `ℹ fail 0` et `python -m unittest discover tools/tests` doit afficher `OK`.

## Reprise immédiate pour Claude ou Codex — 16/12/2026

**Objectif approuvé de 20 000 fiches au total, dont 500 de Langue verte.** Paliers successifs de 10 000, 15 000 et 20 000. Les trois paliers sont atteints localement. Les objectifs incluent les 500 fiches de Langue verte.

**Priorité immédiate — exemples du lot 273, mot « bronzer », deuxième exemple.** Les 2 851 fiches prioritaires sont traitées. Les 14 259 exemples marqués « contexte externe » dans [relecture-20k.tsv](relecture-20k.tsv) restent à contrôler sur 8 354 fiches.

Pause demandée le 17 décembre 2026. Reprise automatique suspendue. Dernier lot validé — 254, cache glanes-v706. Les cinq fiches signalées du lot 273 ont été examinées, sans modification ni validation enregistrée. Repartir du deuxième exemple de « bronzer » (nom de maquillage et verbe à distinguer). Vérifier la file réelle avant de modifier les lots et éviter deux révisions simultanées. La file prioritaire est vide depuis le lot 254. Ne pas relancer les anciens scripts de révision. L’inventaire local brouillons/sens-glanes.json aide à repérer les sens secondaires. Contrôler chaque sens en contexte. Au second palier, vérifier séparément chaque exemple signalé dans docs/relecture-20k.tsv et actualiser les chiffres après chaque lot. Aucune publication automatique.


**20 000 fiches intégrées localement.** Lots 255 à 505 terminés. Les deux paliers ont été atteints. Prochain travail — relecture éditoriale. Ne pas ajouter de lot 506 sans nouvel objectif.

Avant de reprendre, vérifier `git status -sb`, les lots de `contenu/riches/`, les brouillons locaux et le compteur de `data/riches.json`. Si un lot existe déjà, vérifier son intégration avant de poursuivre. Les lots jusqu’au 505 sont enregistrés localement dans f0d8bd1. Vérifier les relectures ultérieures avec git status et git log. Reprendre dans ce même dossier, les changements ne sont pas sur GitHub.

**Après chaque lot validé et avant toute limite de session**, actualiser ici le dernier lot, le prochain numéro, le total, le reste à produire et le cache. Si un lot reste inachevé, indiquer son chemin et les contrôles restants. Ne compter que les fiches intégrées.

## Reprise du 22 décembre 2026 (Claude, Sonnet 5.5)

Les lots 132 à 254 sont relus et commités. La file docs/relecture-10k.tsv est vide.

**Palier en cours — relecture des lots 273 et suivants** (fiches préparées automatiquement depuis Kaikki ; échantillon de 14 fiches : 13 avaient une définition fausse ou mal ordonnée, des voisins sans rapport et des bluffs absurdes, donc réécriture complète, pas un simple sondage). Tableau de suivi : docs/relecture-20k.tsv, une ligne retirée par fiche traitée.

**Méthode (consigne du propriétaire : faire comme Codex, avec l'Académie, tous les sens, sens principal d'abord, aucun bridage) :**
1. Brief des agents : `tools/lots/brief_relecture20.md` (remplacer NN par le numéro de lot ; section « PASSE ACADÉMIE »). Un agent Sonnet par lot, jusqu'à 8 en parallèle.
2. Outil : `PYTHONIOENCODING=utf-8 python tools/lots/academie.py mot1 mot2 …` affiche l'article de l'Académie (9e éd., ou 10e `B0…` pour certaines lettres) avec tous les sens et l'étymologie. Introuvable : essayer l'infinitif, le masculin ou la forme apparentée.
3. Chaque agent écrit `brouillons/sources-lotNN.txt` ; ajouter ces lignes à data/sources-20k.txt.
4. Puis `python tools/build_riches.py`, `npm test` (fail 0), `python -m unittest discover tools/tests` (OK), retirer les lignes du lot de docs/relecture-20k.tsv, commit avec chemins explicites (jamais `commit -a`).

**État :** relecture terminée le 24/12/2026. Les lots 273, 277 et 279 à 505 sont relus avec l’Académie et commités en local (les lots 274 à 276 et 278 étaient déjà soignés) ; `docs/relecture-20k.tsv` est vide. Publié le 24/12/2026 avec l’accord du propriétaire (cache glanes-v707). `tools/lots/academie.py` suit maintenant les homonymes (corrigé le 23/12/2026) ; Passe de rattrapage terminée (24/12) : sur les 909 mots « article non obtenu », 275 avaient un article de l’Académie, fiches revues (253 modifiées) ; les 634 autres sont introuvables à l’Académie, inutile de les retenter sur ce site.txt`, souvent des homonymes, à reconfronter à l’Académie. Le Wiktionnaire en ligne bloque les requêtes en série (erreur 429) : utiliser l’extrait local `tools/brut/fr-extract.jsonl.gz`, et revoir les sens familiers des lots 459 et suivants signalés comme non balayés dans les sources. Règles : un exemple par sens sans plafond ; l’Académie complète et corrige mais ne filtre pas (ne retirer un sens que s’il est réellement faux) ; dans les sources, n’écrire « vérifié » que pour ce qui l’a été ; les agents n’utilisent aucune commande git qui modifie l’état, n’exécutent pas le build, préfixent leurs fichiers temporaires du numéro de lot et les mettent dans le dossier temporaire de session, jamais dans le dépôt.

**Titres à trancher par le propriétaire** (aucun renommé ni retiré) : « meme » (forme courante « mème »), « alfred », « hours », « irène » (genre à vérifier), « percent » (usuel « Père Cent »), « morin », « nune », « ote », « saulnier » (graphie ancienne), « chopper » (graphie familière de « choper »), « abatage » (usuel « abattage »).

**À reprendre plus tard :** fiches dont des sens marginaux n’ont pas d’exemple à cause de l’ancien plafond de 8 (carré, nœud, fixe, train, tourner, volant, coupe, couvert, volée, intérieur, raison) ; mots écrits de mémoire (absents de l'Académie ou articles longs tronqués avant la correction de l'outil), notamment « former », « volée », « intérêt », « libération », « qualification », « logique », « représenter », « total » ; sens douteux marqués « rare » : collage (heure de colle), douche (personne bête), dual (nombre grammatical), planète (vannerie).

## Sens multiples — consigne du propriétaire

Ne jamais éliminer une acception attestée au profit du seul sens courant. Conserver les nuances et les homonymes avec leurs origines. Pour chaque sens, indiquer le contexte et rédiger un exemple naturel. Vérifier les sens antérieurs avant de réécrire. Un sens réel ne doit jamais servir de fausse réponse.

Format des nouvelles révisions — définition numérotée « 1. … 2. … » et exemples dans le même ordre, sans plafond. Garder au moins deux exemples par fiche. Le champ defi.exemples conserve deux ou trois exemples. Le champ historique autresSens reste pris en charge. Le Bluff propose le premier sens, les résultats des deux jeux et l’Herbier affichent les autres sens avec leurs exemples disponibles.

État de la couverture — 2220 définitions numérotées et 130 fiches avec autresSens. Ces chiffres ne garantissent pas l’exhaustivité. Reprendre aussi les anciennes fiches pour illustrer chaque sens, en particulier les lots 146 à 153.

## Contrôle des lots automatisés

Dernière passe du 16 décembre — 11 fiches reprises avec l’Académie, dont 6 remplacements. Voir data/sources-20k.txt. Les 93 tests JavaScript et 32 tests Python passent. Sur 9 140 fiches préparées automatiquement, 8 354 ont au moins un exemple externe dont le sens reste à contrôler, dont 5 905 avec deux exemples externes (14 259 exemples à contrôler). Ce second suivi compte uniquement les cellules « contexte externe » des deux colonnes d’exemples.

20 000 fiches reconstruites depuis les lots. 15 corrections supplémentaires après sondage, dont un remplacement et quatre consultations ciblées de l’Académie (air, canette, retraiter, prothèse). Les références de cette passe figurent dans data/sources-20k.txt.

Palier de 15 000 vérifié par reconstruction intégrale. Une seconde passe a repris 28 fiches, dont quinze remplacements, et corrigé les renvois dans les exercices liés.

Claude a intégré les lots 255 à 272. Les lots 274, 275, 276 et 278 ont été repris depuis ses brouillons, dédoublonnés et complétés. Les lots 273, 277, 279 et suivants sont préparés automatiquement à partir de Kaikki, Tatoeba, ELTeC et des romans français du projet Gutenberg. Les sources sont accessibles depuis les réglages. Contrôles de format, unicité, reconstruction des réponses, tests Python et JavaScript après chaque lot. Relecture linguistique par sondage seulement. À vérifier avant publication, en priorité les exemples externes et les mots polysémiques du [tableau de suivi](relecture-20k.tsv). « Même sens » signifie que l’exemple provient de la même rubrique du Wiktionnaire. Les autres rapprochements restent à confirmer.

Les brouillons locaux sont dans `brouillons/reprise/` avec les journaux de tests. Les fichiers de contenu et le compteur intégré font foi. Le lot 380 doit contenir 20 fiches pour atteindre exactement 15 000, puis les lots 381 à 505 en comptent 40 chacun.

## État local

- **Palier de 20 000 atteint, relecture en cours.** 20 000 mots riches, dont 19 500 en vocabulaire général et 500 en Langue verte.
- Lot 266 remplacé par sa version complète. Le compteur de data/riches.json prime sur le nombre théorique de mots par lot.
- **Cache** « glanes-v706 ».
- **Choix des mots (demande du propriétaire) :** moitié mots communs mais riches (*chipoter*, *sibyllin*), moitié mots rares mais utilisables (*atrabilaire*, *vergogne*). Pas de niche (jargon technique, archaïsmes morts). Consigne complète : **`tools/lots/brief_5k.md`**.
- Publication du 24/12/2026 (glanes-v707) ; tout nouveau `git push` demande à nouveau l'accord du propriétaire.

## Vérification de l’affichage

Depuis le lot 203, la lecture des sens numérotés ne confond plus le numéro atomique 78 en fin de phrase avec une nouvelle définition de « platine ». Test de régression dans tests/sens.test.js.

Le contrôle sur les 20 000 entrées reconnaît 9 965 sens complémentaires. Aucun doublon textuel exact entre un sens complémentaire et un choix du Bluff dans la même fiche. Les tests de rendu simulé couvrent « moucheron » et les 23 emplois de « prendre », jusqu’au dernier exemple. Ce contrôle ne garantit ni l’exhaustivité des acceptions ni l’absence de faux choix synonymes.

## Suivi des lots 132 à 254
- Lot 254 — 6 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 253 — 27 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 252 — 23 fiches révisées avec exemples par sens. 5 articles de l’Académie consultés.
- Lot 251 — 20 fiches révisées avec exemples par sens. Défi « pack » ajusté au singulier. 5 articles de l’Académie consultés.
- Lot 250 — 21 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 249 — 21 fiches révisées avec exemples par sens. 5 articles de l’Académie consultés.
- Lot 248 — 26 fiches révisées avec exemples par sens. 5 articles de l’Académie consultés.
- Lot 247 — 26 fiches révisées avec exemples par sens. 4 articles de l’Académie consultés.
- Lot 246 — 29 fiches révisées avec exemples par sens. 4 articles de l’Académie consultés.
- Lot 245 — 27 fiches révisées avec exemples par sens. 4 articles de l’Académie consultés.
- Lot 244 — 22 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 243 — 23 fiches révisées avec exemples par sens. 5 articles de l’Académie consultés.
- Lot 242 — 19 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 241 — 30 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 240 — 24 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 239 — 25 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 238 — 24 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés, dont un pour le défi « clin » du lot 237.
- Lot 237 — 24 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 236 — 20 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lot 235 — 19 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés. Défis de luth et stuc ajustés et six liens vers la 9e édition réparés.
- Lot 234 — 23 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 233 — 25 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 232 — Défi « venir » contrôlé après reformulation. 30 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 231 — 24 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 230 — 25 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 229 — 21 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 228 — 21 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 227 — 24 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 226 — 21 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 225 — 24 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 224 — 25 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 223 — 22 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 222 — 18 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 221 — 18 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 220 — 22 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 219 — Défi « inné » adapté au contrôle des mots courts. 27 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 218 — 18 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lot 217 — 27 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 216 — 25 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 215 — 20 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 214 — 27 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 213 — 16 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 212 — 25 fiches révisées avec exemples par sens. 6 articles de l’Académie consultés.
- Lot 211 — 19 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 210 — 19 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 209 — 26 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 208 — 16 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 207 — 26 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lot 206 — 26 fiches révisées avec exemples par sens. 11 articles de l’Académie consultés.
- Lot 205 — 18 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lot 204 — 18 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 203 — 18 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 202 — 21 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lot 201 — 28 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 200 — 23 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 199 — 23 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 198 — 21 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 197 — 21 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 196 — 19 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 195 — 26 fiches révisées avec exemples par sens. 11 articles de l’Académie consultés.
- Lot 194 — 20 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 193 — 13 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 192 — 25 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 191 — 29 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 190 — 25 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 189 — 26 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lot 188 — 24 fiches révisées avec exemples par sens. 11 articles de l’Académie consultés.
- Lot 187 — 21 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 186 — 19 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 185 — 23 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 184 — 24 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 183 — 27 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 182 — 24 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 181 — 22 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 180 — 25 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 179 — 20 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 178 — 26 fiches révisées avec exemples par sens. 9 articles de l’Académie consultés.
- Lot 177 — 27 fiches révisées avec exemples par sens. 12 articles de l’Académie consultés.
- Lot 176 — 19 fiches révisées avec exemples par sens. 8 articles de l’Académie consultés.
- Lot 174 — 24 fiches révisées avec exemples par sens. 7 articles de l’Académie consultés.
- Lot 173 — 26 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lot 171 — 27 fiches révisées avec exemples par sens. 10 articles de l’Académie consultés.
- Lots 168, 169, 170, 172 et 175 repris des fichiers de Claude, 112 fiches intégrées et testées. Exemples complétés pour brûler, cause et silence après consultation de l’Académie.
- Lots 154 à 167 — 322 priorités traitées par Claude.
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

Le fichier [relecture-10k.tsv](relecture-10k.tsv) ne contient plus que son en-tête. Les 2 851 fiches prioritaires ont été traitées jusqu’au lot 254 inclus. Voir les références par mot dans [sources-10k.txt](../data/sources-10k.txt).

Les exercices qui reprennent la définition entière affichent un blanc et un indice séparé. Le contrôle final reconstruit les 4 894 phrases à partir des bonnes réponses. Les 500 fiches de Langue verte restent inchangées.

Les fiches sont adaptées automatiquement du Wiktionnaire via Kaikki. Les contrôles portent sur les doublons, le format, la reconstruction des exemples et les tests de l’application. Relecture par sondage seulement. Vérifier en priorité le sens des exemples, les voisins et les étymologies avant publication. Aucune validation systématique par l’Académie française.

## Prochaine séance

Reprendre au lot 273 dans [le suivi des exemples](relecture-20k.tsv), deuxième exemple de **bronzer**. Ne compter que les exemples réellement relus et conserver les lignes du tableau pour le suivi. Le [tableau des 10 000 ajouts](candidats-20k.tsv) correspond aux lots intégrés de 255 à 505. En cas de remplacement, synchroniser le tableau, les sources et les exercices puis reconstruire data/riches.json.

Pour la relecture, consulter les articles individuellement selon les difficultés. Les [conditions du site de l’Académie](https://www.dictionnaire-academie.fr/CGU) excluent l’extraction automatisée. Les consultations directes sont référencées dans data/sources-10k.txt. Les autres corrections reposent sur une réécriture en français courant. Le nom technique « déclenche » a été remplacé par le verbe « déclencher » dans le lot 133, encore inédit.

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
- Mots d'une même famille (« épatant » quand « épater » existe, « dérobé »/« dérober ») : `dedup.py` ne les voit pas, vérifier leur sens avant toute décision, sans supprimer une acception distincte.
- Éviter les mots à connotation ethnique (« chinoiserie »).
