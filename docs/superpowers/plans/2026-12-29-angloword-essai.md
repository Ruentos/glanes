# Angloword, essai de 20 mots : plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** une app locale de 20 mots anglais, avec son, phonétique, écoute et dictée, pour juger la voix et les fiches avant de produire 10 000 mots.

**Architecture:** nouveau dossier `C:\Users\yhp\angloword`, avec son propre dépôt git local. Les fiches JSON sont contrôlées puis réunies en un fichier de données. Un outil Node local crée les MP3 ; l'app ne charge que des fichiers statiques.

**Tech Stack:** modules ES et CSS sans framework, Node 24, `kokoro-js` 1.2.1 (outil seulement), `ffmpeg` déjà installé.

**Spec:** `C:\Users\yhp\vocabulaire\docs\superpowers\specs\2026-12-29-angloword-design.md`

**Périmètre :** palier « Essai » seulement. Rituel complet, rappels, sauvegarde, hors connexion et mode libre feront l'objet du plan du palier 1, une fois la voix et la fiche acceptées.

## Global Constraints

- Nom affiché : `Angloword`. Interface en français.
- Niveau B1-B2 ; accent américain ; phonétique US et UK affichées.
- Répartition : 10 mots du quotidien, 6 verbes à particule ou expressions, 4 mots de travail ou soutenus.
- Thème Encre & Or : fond `#1B2340`, accent `#E3B85C`, texte `#F3EEE3`.
- Aucune publication et aucun dépôt distant sans accord du propriétaire.
- `node_modules/` et le modèle vocal ne sont jamais commités.

## Review Focus

- Homographe : *record* (verbe) doit se prononcer /rɪˈkɔːrd/, pas comme le nom.
- Appuis rapides sur plusieurs boutons de son : un seul son à la fois.
- Fichier audio absent : la voix du téléphone prend le relais, sans bloquer la carte.
- Dictée : majuscules, espaces en trop et apostrophe courbe sont acceptés.
- Verbes à particule : `figure out` reste une expression entière dans les données, les fichiers et la dictée.

---

### Task 1 : Les 20 fiches et leur contrôle

**Files:**
- Create: `package.json`, `.gitignore`, `contenu/lot-001.json`, `outils/construire.js`, `data/fiches.json` (généré)
- Test: `tests/construire.test.js`

**Interfaces:**
- Produces: `valider(fiches: Fiche[]): string[]` (liste d'erreurs, vide si tout est bon) dans `outils/construire.js`.
- Produces: `npm run construire` écrit `data/fiches.json` ou sort avec le code 1.
- Produces: le format `Fiche` :

```json
{
  "id": "record-verbe",
  "mot": "record",
  "nature": "verbe",
  "registre": "courant",
  "niveau": "B1",
  "ipa": { "us": "/rɪˈkɔːrd/", "uk": "/rɪˈkɔːd/" },
  "phonemes": "facultatif : phonèmes imposés à Kokoro",
  "traduction": "enregistrer",
  "definition": "To store sounds, images or information.",
  "autresSens": [{ "traduction": "…", "exemple": { "en": "…", "fr": "…" } }],
  "exemples": [{ "en": "…", "fr": "…" }],
  "associations": ["record a video"],
  "voisins": [{ "mot": "save", "nuance": "…" }],
  "formes": "facultatif",
  "piege": "facultatif",
  "bluffs": ["deux", "traductions fausses"],
  "trous": [{ "phrase": "… ____ …", "options": ["…"], "reponse": "…" }]
}
```

- [ ] **Step 1 :** écrire les tests de `valider` : fiche complète → `[]` ; erreur nommant l'`id` et le champ si `ipa.us`, `ipa.uk` ou `traduction` manque ; erreur si `id` en double, s'il n'y a pas exactement 2 `bluffs`, si un bluff égale la traduction, s'il y a moins de 2 `exemples`, si `reponse` est absente de `options`, si `id` ne suit pas `/^[a-z]+(-[a-z]+)*$/`.
- [ ] **Step 2 :** lancer `npm test` ; attendu : échec, module absent.
- [ ] **Step 3 :** écrire `valider` et la commande.
- [ ] **Step 4 :** rédiger les 20 fiches, dans cet ordre : *errand, figure out, borrow, thorough, actually, run late, leftovers, deadline, put off, awkward, record* (verbe), *get rid of, schedule, reliable, hang out, eventually, leverage, look forward to, comfortable, nevertheless*.
- [ ] **Step 5 :** comparer sens et phonétique de chaque mot à son entrée `https://kaikki.org/dictionary/English/meaning/<x>/<xx>/<mot>.jsonl` ; corriger les écarts.
- [ ] **Step 6 :** `npm test` puis `npm run construire` ; attendu : `fail 0` et `20 fiches`.
- [ ] **Step 7 :** commit `contenu: 20 fiches d'essai et leur contrôle`.

### Task 2 : Le son

**Files:**
- Create: `outils/package.json` (dépendance `kokoro-js` 1.2.1), `outils/audio.js`, `audio/*.mp3`
- Test: `tests/audio.test.js`

**Interfaces:**
- Consumes: `data/fiches.json`.
- Produces: `audio/<id>-mot.mp3` et `audio/<id>-phrase.mp3` ; la phrase est `exemples[0].en`.
- Produces: `travaux(fiches: Fiche[]): { fichier: string, texte: string, phonemes?: string }[]`, sans charger Kokoro.

- [ ] **Step 1 :** écrire le test de `travaux` : 2 travaux par fiche, `figure out` → `figure-out-mot.mp3`, `phonemes` transmis au mot seul.
- [ ] **Step 2 :** lancer le test ; attendu : échec.
- [ ] **Step 3 :** écrire `travaux`, puis la production : modèle `onnx-community/Kokoro-82M-v1.0-ONNX`, `dtype: "fp32"`, `device: "cpu"`. Avec `phonemes`, passer par `tts.tokenizer` puis `generate_from_ids`. Convertir avec `ffmpeg` en MP3 mono 48 kbit/s, en retirant les silences de début et de fin. Ne pas refaire un fichier existant sauf avec `--refaire`.
- [ ] **Step 4 :** créer *thorough*, *record* et *schedule* avec les voix `af_heart` et `am_michael`, dans `audio/comparaison/`, pour le choix de la voix. Le reste utilise `af_heart`.
- [ ] **Step 5 :** créer les 40 fichiers ; vérifier avec `ffprobe` que chacun dure entre 0,3 et 10 secondes.
- [ ] **Step 6 :** relever le poids moyen par fiche et l'extrapoler à 10 000.
- [ ] **Step 7 :** ajouter au contrôle de `npm test` la présence des 40 fichiers, puis commit `audio: 20 mots et leurs phrases`.

### Task 3 : L'app d'essai

**Files:**
- Create: `index.html`, `css/app.css`, `js/app.js`, `js/logique/dictee.js`, `js/logique/son.js`, `js/ecrans/liste.js`, `js/ecrans/fiche.js`, `js/ecrans/ecoute.js`, `js/ecrans/dictee.js`, `.claude/launch.json` (port 8010)
- Copier depuis Glanes : `el` et `hash` de `js/ecrans/commun.js`, `creerRng` et `melanger` de `js/logique/bluff.js`, la base de `css/app.css`
- Test: `tests/dictee.test.js`, `tests/son.test.js`

**Interfaces:**
- Consumes: `data/fiches.json`, `audio/<id>-mot.mp3`, `audio/<id>-phrase.mp3`.
- Produces: `corriger(saisie: string, mot: string): boolean`.
- Produces: `creerLecteur({ creerAudio, parler }): { jouer(fichier: string, texte: string, vitesse?: number): Promise<void> }` ; dépendances injectées pour les tests.

- [ ] **Step 1 :** tests de `corriger` : `" Figure  OUT "` accepté pour `figure out` ; `don’t` accepté pour `don't` ; `thorogh` refusé ; chaîne vide refusée.
- [ ] **Step 2 :** tests du lecteur : un second `jouer` met le premier son en pause ; un échec de lecture appelle `parler(texte)` une fois ; `vitesse` 0.7 est appliquée au son.
- [ ] **Step 3 :** lancer les tests ; attendu : échec.
- [ ] **Step 4 :** écrire les deux modules. La voix de secours utilise `speechSynthesis` en `en-US`.
- [ ] **Step 5 :** écrire les écrans. Liste : les 20 mots, leur traduction et un bouton son. Fiche : boutons normal et lent (0.7), IPA US et UK, traduction, définition, exemples avec son de la première phrase, autres sens, associations, voisins, formes, piège. Écoute : son, 3 traductions, puis résultat. Dictée : son, saisie, puis correction et phonétique.
- [ ] **Step 6 :** `npm test` ; attendu : `fail 0`. Commit `app: essai de 20 mots`.

### Task 4 : Vérification

- [ ] **Step 1 :** ouvrir l'app sur le port 8010 en format téléphone. Parcourir les 4 écrans ; aucune erreur dans la console et aucun débordement à 375 px.
- [ ] **Step 2 :** vérifier que chaque fichier audio se charge ; renommer un fichier et constater le passage à la voix de secours, puis le rétablir.
- [ ] **Step 3 :** faire relire l'ensemble du code et des fiches par un relecteur distinct ; corriger les défauts.
- [ ] **Step 4 :** donner au propriétaire l'adresse locale à ouvrir sur son téléphone en Wi-Fi, les deux voix à comparer et le poids mesuré. La justesse des voix se valide à son écoute.

### Task 5 : Protéger le cache dans Glanes

**Files:**
- Modify: `C:\Users\yhp\vocabulaire\sw.js` (écouteur `activate` et `VERSION`)
- Test: `C:\Users\yhp\vocabulaire\tests\sw.test.js`

- [ ] **Step 1 :** écrire un test qui charge `sw.js` avec de faux `caches` contenant `glanes-v1`, la version courante et `angloword-v1` ; l'activation ne supprime que `glanes-v1`.
- [ ] **Step 2 :** lancer `npm test` ; attendu : échec, `angloword-v1` est supprimé.
- [ ] **Step 3 :** ne supprimer que les clés commençant par `glanes-` et différentes de `VERSION` ; passer à `glanes-v709`.
- [ ] **Step 4 :** `npm test` ; attendu : `fail 0`. Mettre à jour la version dans `docs/PLAN-CODEX.md`, puis commit. Ne pas pousser.
