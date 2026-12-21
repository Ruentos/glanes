# Consigne : rédiger un lot de 40 « mots riches » pour Glanes

App de vocabulaire française (C:\Users\yhp\vocabulaire). Public : adultes francophones qui comprennent vaguement ces mots mais ne les emploient jamais.

Écris le lot dans brouillons/lotNN.json (tableau JSON de 40 objets, UTF-8). Le dossier brouillons/ n'est pas versionné.

MODÈLE : lis d'abord contenu/riches/lot-011.json et imite exactement son format, son ton (phrases concrètes, quotidiennes, souvent drôles) et sa densité. Garde les mots dans l'ordre donné.

FORMAT de chaque objet (aucun autre champ) :
- mot ; nature (« adjectif », « nom masculin », « nom féminin », « verbe », « adverbe »…) ; registre : exactement « courant », « soutenu », « littéraire », « familier » ou « vulgaire »
- definition : sens moderne, claire, une phrase
- etymologie : courte et exacte (ne rien inventer ; si incertaine, écrire « origine incertaine »)
- exemples : au moins 2 phrases, sans plafond (un par sens)
- bluffs : exactement 2 fausses définitions plausibles (jeu de bluff), distinctes entre elles et de la vraie
- voisins : 2 à 4 objets {mot, nuance} ; jamais le mot lui-même ; souvent un contraire avec la nuance « Le contraire. »
- trous : 1 objet {phrase, options, reponse, explication}. La phrase contient exactement UNE zone {…} contenant une paraphrase simple du sens. options : 3 ou 4 choix distincts dont la reponse (pièges : contraire, paronyme). RÈGLE CAPITALE : en remplaçant {…} par reponse, la phrase doit être parfaitement grammaticale (élision : pas de « d'{…} » devant une consonne ; accords ; si c'est un nom, mettre l'article DANS la réponse, ex. « une chimère », et toutes les options doivent s'insérer correctement).
- defi : {consigne, exemples (2 à 3 phrases employant le mot)}
- piege (facultatif) : confusion fréquente, prononciation, construction.

VÉRIFICATION OBLIGATOIRE :
  PYTHONIOENCODING=utf-8 python tools/lots/valider_lot.py brouillons/lotNN.json
Corrige jusqu'à « OK ». Puis RELIS chaque phrase remplie affichée et corrige toute phrase non grammaticale ou maladroite. Si un mot est signalé déjà présent, remplace-le par un autre mot soutenu de même initiale et signale-le.

Écris le fichier en 2 fois si besoin (20 mots puis 20) pour éviter une sortie trop longue.

RAPPORT FINAL (court) : « OK 40 » ou le problème, et les mots remplacés éventuels.

## Fin
Ta réponse finale tient en une ligne : "OK 40" ou le problème. Pas de résumé.

## Liste depuis fichier
Si on te dit "liste K de lotsXX.json ", tes mots sont lotsXX.json [K] (indice 0). Remplace seulement un mot déjà présent par un mot soutenu, littéraire ou familier rare de même initiale, absent des lots.

Aucune limite de niveau : mots courants mais imagés (malice, bruine), soutenus, littéraires ou rarissimes (nycthémère, callipyge), tous bienvenus. On étend le vocabulaire, on ne le limite pas. Seule exigence : sens exact et phrase juste.
