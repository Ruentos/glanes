# Brief lots 90+ (objectif 5000 mots)
Lis d'abord tools/lots/consigne.md et suis-la exactement (format, modèle lot-011, validation).
CHOIX DES MOTS (tu les choisis toi-même, 40 mots, dans la plage d'initiales donnée) :
- PAS de mots vulgaires (Langue verte est complète). Registres : courant, familier, soutenu, littéraire.
- Environ moitié de mots COMMUNS mais riches : connus de tous, imagés ou souvent mal employés (ex. : bruine, malice, chipoter, rabrouer, flâner, pagaille, entrain, pérenne, sibyllin).
- Environ moitié de mots RARES mais utilisables dans la conversation ou la lecture (ex. : vergogne, pétrichor, atrabilaire, procrastiner, sycophante, nitescence).
- PAS de niche : aucun jargon technique pur (botanique, médecine, droit, marine spécialisés), aucun archaïsme mort que personne ne croise jamais.
- Pas de nom propre, pas de mot blessant envers un groupe.
- AVANT de choisir, liste les mots existants : python -c "import json;print(sorted(e['mot'] for e in json.load(open('data/riches.json',encoding='utf-8'))))" puis, une fois le fichier écrit, lance python tools/lots/dedup.py brouillons/lotNN.json (retire les doublons) et complète pour revenir à 40 ; évite tout doublon (même famille proche aussi : pas « chipoteur » si « chipoter » existe).
- Mets les mots dans l'ordre alphabétique.
Lance le validateur jusqu'à 0 erreur, relis chaque phrase remplie (accords, article seul, sens exact). Ne commite rien. Réponds en 3 lignes : fichier, nombre de mots, premier → dernier.
- N'invente JAMAIS un mot : en cas de doute sur son existence ou son orthographe, choisis-en un autre.
