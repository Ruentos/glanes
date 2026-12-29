# Angloword : conception

Statut : validée par le propriétaire le 29 décembre 2026, avec un objectif porté à 10 000 fiches.

## Intention

Une app pour améliorer son vocabulaire anglais, sur le modèle de Glanes : surtout des mots de tous les jours, parfois soutenus. Chaque mot s'écoute et affiche sa phonétique.

**Décidé par le propriétaire :** le nom Angloword, le niveau intermédiaire B1-B2, l'audio du mot, la phonétique, la dominante quotidienne avec une part de soutenu, l'objectif de 10 000 fiches.

**Proposé dans ce document, puis validé :** tout le reste.

## Objectifs

- Comprendre les mots à l'oreille et à l'écrit, puis les employer.
- 10 000 fiches complètes, produites par paliers.
- Un mode libre sur plusieurs dizaines de milliers de mots du Wiktionnaire.
- Fonctionnement hors connexion pour les mots appris et ceux à venir.

## Hors périmètre de la première version

- Reconnaissance vocale et note de prononciation.
- Correction des textes par IA.
- Comptes et synchronisation entre appareils.
- Cours de grammaire.

## Ce qui serait un échec

- Des mots trop évidents, ou une liste de raretés inutiles en conversation.
- Une prononciation fausse, surtout pour les homographes (*to record* / *a record*).
- Une app lourde à installer à cause du son.
- Une perte de progression dans Glanes ou dans Angloword.

## Approches étudiées

### Structure

| Approche | Avantage | Limite |
|---|---|---|
| **App séparée, code repris de Glanes (retenue)** | Progression et rythme propres, Glanes reste intact | Une correction commune se reporte à la main |
| Second mode dans Glanes | Une seule installation | Mélange deux langues, alourdit une app de plus de 30 Mo |
| App neuve | Liberté totale | Refait ce qui fonctionne déjà |

### Audio

| Approche | Avantage | Limite |
|---|---|---|
| Voix du téléphone | Aucun fichier | Qualité variable |
| Enregistrements du Wiktionnaire | Voix humaines | Couverture et qualité inégales |
| **Fichiers produits avec Kokoro (retenue)** | Voix constante, phrases comprises, hors connexion | Poids, contrôle à l'écoute |

La voix du téléphone sert de secours et couvre le mode libre.

## Contenu

### Paliers

| Palier | Total de fiches | But |
|---|---|---|
| Essai | 20 | Juger la voix et la fiche sur téléphone |
| 1 | 300 | Rituel complet utilisable |
| 2 | 1 000 | Usage quotidien confortable |
| 3 | 2 500 | Cœur du niveau B1-B2 |
| 4 | 5 000 | B2 solide et ouverture vers C1 |
| 5 | 10 000 | Vocabulaire large, C1 et au-delà |

Répartition visée à chaque palier : 50 % de mots du quotidien, 30 % de verbes à particule et d'expressions, 20 % de travail et de registre soutenu. Les plus utiles passent en premier.

Les mots de niveau débutant (*house, eat*) sont écartés, sauf pour un sens ou un emploi moins connu.

### Fiche

- mot, nature, registre, niveau estimé ;
- phonétique américaine et britannique ;
- traduction française et courte définition en anglais simple ;
- sens principal d'abord, puis tous les autres sens utiles, y compris familiers ou vulgaires, signalés comme tels ;
- 2 ou 3 exemples traduits ;
- associations naturelles (*make a decision*) ;
- voisins et nuances ;
- piège : faux ami, orthographe ou prononciation ;
- 2 mauvaises réponses crédibles et 1 ou 2 phrases à trou ;
- formes irrégulières s'il y en a.

Les textes sont rédigés pour l'app. Sens et phonétique sont contrôlés avec le Wiktionnaire.

## Rituel

1. Mots nouveaux : écouter, puis choisir le sens. Rythme réglable à 5, 10 ou 15 par jour, 5 par défaut.
2. Mot juste : compléter une phrase anglaise.
3. Dictée : entendre le mot et l'écrire.
4. Rappels : 5 par défaut, au même rythme que les nouveautés, dans les deux sens de traduction.
5. Défi facultatif : écrire une phrase avec le mot.

Un bouton « Je connais déjà » remplace le mot sans l'ajouter aux rappels.

Les intervalles de révision de Glanes sont conservés : 1, 3, 7, 14, 30, 60 et 120 jours.

## Audio

- Accent américain par défaut. L'audio britannique viendra plus tard s'il est souhaité.
- Deux fichiers par fiche : le mot et la phrase principale.
- La lecture lente ralentit le même fichier.
- La phonétique est transmise à l'outil pour les homographes.
- Poids estimé : 20 Ko par fiche, soit 200 Mo pour 10 000. À mesurer pendant l'essai.
- L'app garde sur l'appareil le son des mots appris et des 100 prochains. Le reste se charge à la demande.

## Technique

- Dossier et dépôt séparés, sans framework, comme Glanes.
- Clé de sauvegarde propre : `angloword.v1`.
- Cache préfixé `angloword-`, et caches audio distincts du cache de l'app.
- Thèmes sombres Encre & Or et Océan & Corail.
- **Préalable dans Glanes :** `sw.js` supprime tous les caches de l'adresse sauf le sien. Il ne doit supprimer que ceux préfixés `glanes-`, sinon il effacerait le mode hors connexion d'Angloword.
- Publication uniquement avec l'accord du propriétaire.

## Vérifications

- Tests de la logique et de la structure des fiches.
- Refus d'un lot si une phonétique, une traduction ou un fichier audio manque.
- Contrôle de la prononciation : tous les mots de l'essai, puis tous les homographes et un échantillon par lot.
- Essai hors connexion sur téléphone, avec Glanes et Angloword installées ensemble.

## Choix laissés à la réalisation

Format audio exact, voix précise après écoute, icône, découpage des lots et du fichier de données.
