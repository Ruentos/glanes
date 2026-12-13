# App de vocabulaire : document de conception

*13 décembre 2026. Nom provisoire : « Glanes ». Le vrai nom sera choisi plus tard.*

## 1. Intention et raison d'être

L'utilisateur veut **étendre son vocabulaire français** : **comprendre** des mots qu'il croise sans être sûr de leur sens, et surtout **les employer lui-même** quand il parle et écrit.

Méandre, son jeu de mots précédent (`C:\Users\yhp\jeux de mots`), lui plaît mais l'ennuie. Le diagnostic qu'on a partagé : dans Méandre, le joueur passe son temps à chercher des lettres dans une grille, et le sens des mots n'arrive qu'à la fin, sous forme de définitions qu'il lit sans rien en faire. On progresse au jeu, pas en vocabulaire.

**Principe directeur : le sens du mot est au cœur de chaque mécanique.** Chaque interaction oblige à réfléchir à ce que veut dire un mot, ou à la façon de l'employer.

Les qualités demandées : ludique, ergonomique, facile, pas ennuyeuse. En français pour l'instant.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- Faire découvrir et comprendre de nouveaux mots, de façon amusante.
- Faire passer ces mots du vocabulaire **passif** (je comprends) au vocabulaire **actif** (je l'emploie).
- Donner envie de revenir chaque jour, avec un rituel court (3 à 5 minutes).
- Offrir beaucoup de contenu. L'utilisateur a jugé 300 à 500 mots très insuffisants.

**Non-objectifs (pour cette version)**
- Les autres langues (l'anglais viendra peut-être plus tard).
- Les comptes, la synchronisation entre appareils, le multijoueur ou les classements.
- La correction des phrases par une IA, prévue dans une étape 2 (voir §6).

**Anti-objectifs** (ce qui en ferait un échec même si tout fonctionne)
- Ressembler à des fiches de révision scolaires.
- Faire stresser : une série de jours perdue au moindre oubli, de la culpabilisation.
- Enseigner des mots inutiles (jargon technique, mots que personne ne comprendrait) au lieu de mots qui servent vraiment.
- Lire des définitions sans rien en faire, ce qui était le défaut de Méandre.

## 3. Contraintes

- **Format :** une app web installable sur téléphone (« Ajouter à l'écran d'accueil »), qui marche **hors ligne**, comme Méandre.
- **Usage personnel :** un seul utilisateur, sans compte. Toute la progression est stockée sur l'appareil.
- **Aucun coût à l'usage** dans l'étape 1 : pas d'API payante, pas de serveur.
- **Licence :** les définitions du Wiktionnaire sont sous CC BY-SA 4.0. L'app doit citer la source, comme Méandre le fait déjà.

## 4. Approches envisagées

| | Approche | Ce qu'on gagne | Ce qu'on perd |
|---|---|---|---|
| A | Grosse banque préparée à l'avance (3 000 à 5 000 mots, contenu complet) | Qualité relue, hors ligne, gratuit | Gros travail au départ, quantité plafonnée |
| **B** | **Deux étages : environ 45 000 mots en mode simple et environ 3 000 en mode riche** | **Volume énorme tout de suite, contenu soigné là où ça compte, gratuit, hors ligne** | **Leurres du mode simple moins drôles que des bluffs inventés** |
| C | Génération par IA en direct | Infini, correction des phrases | Clé d'API, coût, besoin de connexion |

**Choix de l'utilisateur : B maintenant, C plus tard** (d'abord pour corriger les phrases écrites).

## 5. Le contenu

### 5.1 Étage simple : environ 45 000 mots
- **Source :** l'export Wiktionnaire filtré de Méandre (`jeux de mots/tools/wikt-fr.tsv`, colonnes `CLÉ, mot, fréquence zipf, définition`, 45 075 lignes), plus les listes écrites à la main `dict-fr*.txt`.
- **Attention :** cet export a été filtré pour les **grilles de Méandre**. Il exclut les mots de moins de 4 ou de plus de 12 lettres, les mots composés, et les mots étiquetés rares ou vieillis. Des mots du niveau visé en sont donc absents, par exemple *dithyrambique*, qui a 13 lettres. Il faut **relancer l'import** (`tools/import_wiktionary.py`, à partir de l'export kaikki.org) avec des filtres adaptés : plus de limite de longueur, et les accents conservés comme clé. Le reste du tri est laissé au constructeur.
- **Usage :** le Bluff en mode libre. Les leurres sont les **vraies définitions d'autres mots** de même nature (nom, adjectif, verbe) et de longueur de définition comparable. Il n'y a donc rien à générer.

### 5.2 Étage riche : environ 3 000 mots
- **Niveau visé, validé par l'utilisateur :** les mots qu'on **comprend vaguement sans jamais les employer**, assez courants pour servir au travail, dans un mail ou en discussion, et assez rares pour qu'on se démarque. Quelques exemples : *pérenne, sibyllin, velléitaire, opiniâtre, ubuesque, dithyrambique, prosaïque, péremptoire, abscons, sinécure, atermoyer, vergogne, désuet, rédhibitoire, palabrer*.
- **Sélection :** une bande de fréquence intermédiaire, à calibrer avec la liste d'exemples ci-dessus. On écarte le jargon technique ou scientifique et les mots trop vieillis. Les vraies raretés (*callipyge*, *pétrichor*) restent dans l'étage simple.
- **Contenu de chaque mot riche :**
  - le mot, sa nature et son genre, et son registre (courant, soutenu, littéraire…) ;
  - une définition courte et claire, écrite pour apprendre, pas copiée du dictionnaire ;
  - l'étymologie, en une phrase ;
  - 2 ou 3 phrases d'exemple naturelles, dont une de la vie courante ou professionnelle ;
  - 2 **fausses définitions** crédibles, avec une pointe d'humour, pour le Bluff ;
  - un groupe de **mots voisins** avec leur nuance, pour le « mot juste ». Par exemple *fourbu / las / harassé / éreinté*, chacun avec une ligne qui dit en quoi il diffère ;
  - 1 ou 2 **phrases à trou** pour le mot juste, du type « Après la rando il était *très fatigué* », chacune avec sa bonne réponse et l'explication ;
  - 1 **défi d'écriture** (une consigne) et 2 ou 3 exemples de bonnes phrases pour l'auto-évaluation ;
  - les pièges courants s'il y en a. Par exemple *achalandé* ne veut pas dire « bien approvisionné » à l'origine.
- **Production :** générée **à l'avance, par lots**, avec Claude **pendant les sessions de travail** (sans clé d'API, sans frais : *mon choix*), puis vérifiée (format, cohérence, absence de doublons, exactitude des définitions vérifiée sur un échantillon par comparaison avec le Wiktionnaire). L'utilisateur peut, s'il le souhaite, parcourir un lot d'environ 20 mots pour juger du ton des bluffs avant la production en série. Le fichier de contenu est livré avec l'app. Les 3 000 mots n'ont pas besoin d'être prêts au lancement : on peut démarrer avec quelques centaines et en ajouter. L'ordre de production et la taille des lots sont laissés au constructeur.

## 6. Les mécaniques de jeu (les 5 retenues)

1. **Le Bluff** : un mot et trois définitions, dont une seule vraie. Le joueur choisit, puis voit la bonne réponse, l'étymologie et un exemple. Sert à **comprendre**.
2. **Le mot juste** : une phrase banale avec une expression plate, et 3 ou 4 mots voisins au choix. Après la réponse, une ligne explique la nuance de chaque mot. Sert à **nuancer**.
3. **L'herbier** : une carte par mot rencontré, avec un niveau **bronze, argent ou or**, la date de cueillette et l'étymologie. On peut le feuilleter, chercher un mot, et trier par date ou par niveau. **Une carte n'est dorée qu'une fois le mot employé** (défi d'écriture réussi), pas seulement reconnu.
4. **Le rituel du jour** : la session quotidienne (détail au §7) et la série de jours.
5. **Le défi d'écriture** : écrire une phrase qui emploie le mot. **Étape 1 :** le joueur compare sa phrase à 2 ou 3 bonnes phrases d'exemple et s'évalue lui-même (« juste », « à revoir »). **Étape 2, plus tard :** une IA corrige la phrase. Cela demandera une clé d'API et une connexion, avec un coût de quelques centimes par jour.

## 7. Déroulé et progression

**Rituel du jour, 5 mots en 3 à 5 minutes**
1. 3 mots nouveaux au Bluff.
2. 1 « mot juste » sur l'un des mots du jour.
3. 1 rappel surprise d'un mot déjà vu les jours précédents.
4. 1 défi d'écriture. Il est facultatif, mais c'est le seul moyen de dorer une carte.

**Quand beaucoup de mots sont à revoir le même jour** (décision de l'utilisateur) : le rituel **reste à 5 cartes**. Les rappels dus **passent avant les mots nouveaux**. Un jour chargé peut donc donner 4 rappels et 1 mot nouveau, mais il y a toujours au moins 1 mot nouveau. Les rappels qui ne rentrent pas vont dans un **« tour bonus » facultatif**, proposé après le rituel. **Aucun compteur de retard n'est affiché.** Le tour bonus ne compte pas pour la série de jours ; seul le rituel compte.

**Mode libre** : Bluff à volonté sur les 45 000 mots, en dehors du rituel. Par défaut, ces mots **ne comptent pas** dans la progression (décision de l'utilisateur). Un bouton **« Cueillir »** ajoute à l'herbier un mot qui a plu : il reçoit une **carte simple** (définition Wiktionnaire, sans étymologie), qui peut monter **jusqu'à l'argent mais pas l'or**, faute de défi d'écriture. Il entre aussi dans les rappels, sous forme de Bluff.

**Répétition espacée** : un mot raté revient vite, dès le lendemain. Un mot réussi revient de plus en plus tard (environ 3 jours, une semaine, un mois…). Le joueur n'a rien à gérer, le rituel choisit les rappels tout seul. L'algorithme exact est laissé au constructeur.

**Niveaux des cartes**, proposition à affiner par le constructeur :
- **bronze** : le mot a été vu et compris au Bluff ;
- **argent** : il a été réussi de nouveau lors d'un rappel espacé, ou au mot juste ;
- **or** : il a été employé dans un défi d'écriture validé.

**Série de jours** : un compteur de jours consécutifs avec **un joker par semaine**, pour qu'un oubli ne casse pas la série. Rien ne doit culpabiliser.

## 8. Apparence

- **Deux thèmes**, choisis par l'utilisateur sur maquettes, **changeables dans les réglages**, et le choix est retenu :
  - **Encre & Or** : fond bleu nuit `#1B2340`, texte ivoire `#F3EEE3`, accent doré `#E3B85C`, cartes `#242E52`, traits `#34406B`.
  - **Océan & Corail** : fond bleu-vert profond `#0F3A3D`, texte `#EAF6F3`, couleur principale aqua `#66D9C6`, accent corail `#FF7E66`, cartes `#16494D`, traits `#24605F`.
- Pas de mode clair pour l'instant.
- Sur les maquettes, le mot vedette est en grande typographie à empattements et le reste dans une police sans empattements arrondie. La mise en page du Bluff validée est la suivante : en haut, la série et le nombre de mots de l'herbier ; puis le libellé de la mécanique, le mot en grand, sa nature et son étymologie ; puis les options en cartes arrondies ; en bas, une barre de progression du rituel.
- Maquettes de référence : `.superpowers/brainstorm/*/content/couleurs-v2.html`.
- Les animations et retours visuels (bonne ou mauvaise réponse, carte qui monte de niveau) sont laissés au constructeur. Ils doivent rester **ludiques sans être criards** : l'utilisateur a refusé le style néon « arcade ».

## 9. Ce qui est décidé et ce qui est laissé au constructeur

**Décidé avec l'utilisateur :** les 5 mécaniques, l'objectif de comprendre et d'employer, l'approche B puis C, le niveau des mots riches, les deux thèmes changeables, une app web installable hors ligne, l'usage personnel sans compte, le rituel de 5 mots, le joker hebdomadaire, l'or réservé à l'emploi du mot, le rituel plafonné à 5 cartes avec priorité aux rappels et un tour bonus facultatif, et le bouton « Cueillir » pour les mots du mode libre.

**Mes propositions, acceptées par l'utilisateur sans débat :** les détails du rituel (3 + 1 + 1 + 1), les seuils bronze, argent et or, l'auto-évaluation à l'étape 1, et le choix des leurres du mode simple parmi les vraies définitions d'autres mots.

**Laissé au constructeur :** la pile technique (rester proche de Méandre, en HTML, CSS et JS sans framework, est le point de départ naturel), le format des fichiers de contenu et leur découpage pour le chargement hors ligne, l'algorithme de répétition espacée, le tri fin du lexique, l'ordre de production du contenu riche, les animations, et l'organisation des écrans secondaires (accueil, réglages, fiche d'un mot).

**À décider plus tard :** le nom de l'app, et l'étape 2 (IA en direct).
