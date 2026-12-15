# Contenu riche : procédure de production

Les mots riches sont la matière du rituel quotidien. Chacun porte tout ce qu'il faut pour le Bluff, le mot juste et le défi d'écriture. Ils vivent dans `contenu/riches/lot-NNN.json`, qui est la source de vérité. Le fichier `data/riches.json` est **généré** à partir de ces lots.

## Ajouter un lot

1. Choisir 30 à 50 mots dans `contenu/candidats.txt` (généré par `python tools/candidats.py`).
2. Écrire `contenu/riches/lot-NNN.json`, en prenant le numéro suivant, au format ci-dessous.
3. Lancer `python tools/build_riches.py` : la commande refuse le lot s'il contient la moindre erreur.
4. Vérifier un échantillon : pour 5 ou 6 mots, comparer la définition à celle de `data/lexique.tsv`.
5. Incrémenter `VERSION` dans `sw.js`, pour que les téléphones récupèrent les nouveaux mots.

L'ordre des lots, puis l'ordre des mots dans chaque lot, est **l'ordre d'apparition dans le rituel**. Les mots les plus utiles au quotidien vont donc en tête.

## Quels mots

- **La cible :** les mots qu'on comprend vaguement sans jamais les employer. Ils sont assez courants pour servir au travail, dans un mail ou en discussion, et assez rares pour qu'on se démarque en les utilisant. Exemples : *pérenne, sibyllin, velléitaire, opiniâtre, ubuesque, rédhibitoire*.
- **Les mots rares aussi :** les raretés curieuses (*callipyge*, *nycthémère*, *hanap*) sont bienvenues. On étend le vocabulaire, on ne le limite pas.
- **À écarter :**
  - le jargon technique ou scientifique (*litharge*, *chromique*) ;
  - les mots trop vieillis que personne ne comprendrait ;
  - les noms propres, les mots vulgaires et les mots blessants.
- La liste des candidats est large, avec une fréquence zipf entre 1.7 et 3.4. La fréquence seule ne suffit pas à trier, car *callipyge* est à 1.69 et *palabrer* à 1.73 : le choix se fait à la main.

## Format d'une entrée

```json
{
  "mot": "fourbu",
  "nature": "adjectif",
  "registre": "courant | soutenu | littéraire | familier",
  "definition": "Courte, claire, écrite pour apprendre (pas copiée du dictionnaire).",
  "etymologie": "Une phrase.",
  "exemples": ["2 à 3 phrases naturelles, dont une de la vie courante ou pro"],
  "bluffs": ["Exactement 2 fausses définitions crédibles", "avec une pointe d'humour"],
  "voisins": [{"mot": "las", "nuance": "en quoi il diffère"}],
  "trous": [{"phrase": "Après la rando il était {très fatigué}.", "options": ["fourbu", "las", "repu"],
             "reponse": "fourbu", "explication": "Pourquoi c'est le mot juste."}],
  "defi": {"consigne": "Ce qu'il faut écrire.", "exemples": ["2 à 3 bonnes phrases"]},
  "piege": "Facultatif : confusion ou faute courante."
}
```

Les règles vérifiées par `build_riches.py` :
- `voisins` contient de 2 à 4 objets, et `trous` 1 ou 2.
- Chaque phrase à trou contient **une seule** `{expression plate}`, a 3 ou 4 options distinctes, et sa `reponse` fait partie des options. La réponse est le mot riche, accordé ou conjugué pour la phrase.
- Les bluffs diffèrent entre eux et de la vraie définition.
- Aucun champ inconnu n'est accepté, et un même mot ne peut pas apparaître dans deux lots.

## Le ton

- **Bluffs :** ils doivent être assez plausibles pour qu'on hésite. Une piste efficace est de partir d'une ressemblance de forme (*prolixe* → « qui a eu beaucoup d'enfants », par confusion avec *prolifique*). Un peu d'humour est bienvenu, mais jamais au point de rendre la réponse évidente.
- **Définitions :** simples, au présent, sans renvoi à d'autres entrées.
- **Exemples :** des phrases qu'on pourrait vraiment dire ou écrire aujourd'hui.

## Sources

Les définitions de l'étage simple sont issues du Wiktionnaire (licence CC BY-SA 4.0), extraites par kaikki.org. Les fréquences viennent de wordfreq. Le contenu riche est rédigé pour Glanes.
