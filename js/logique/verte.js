// Les fiches de l’argot et des injures conservent leur registre d’origine.
import { normaliser } from "./texte.js";

export const categories = {
  "Jurons et grossièretés": [
    "bigre", "bon Dieu", "bon sang", "bordel", "bordel de Dieu",
    "bordel de merde", "diantre", "ducon", "fait chier", "flûte",
    "mazette", "mercredi", "merde", "merde alors", "merde à la fin",
    "merdier", "merdouille", "mille sabords", "mince", "morbleu",
    "nom de Dieu", "nom de nom", "nom d’un chien", "nom d’une pipe", "palsambleu",
    "plein le cul", "punaise", "purée", "putain", "putain de merde",
    "sacrebleu", "sacré nom de Dieu", "saperlipopette", "saperlotte", "sapristi",
    "scrogneugneu", "ta gueule", "tonnerre de Brest", "va te faire foutre", "va te faire voir",
    "ventrebleu", "zut"
  ],
  "Insultes classiques": [
    "abruti", "ahuri", "balourd", "blaireau", "branquignol",
    "bouffon", "boulet", "branleur", "butor", "bâtard",
    "carpette", "charlatan", "charognard", "chieuse", "con",
    "connard", "connasse", "cossard", "couillon", "crapule",
    "crevard", "crâneur", "crétin", "emmerdeuse", "empoté",
    "enfoiré", "escroc", "fanfaron", "faux jeton", "faux-cul",
    "filou", "flemmard", "froussard", "fumier", "fumiste",
    "garce", "glandeur", "godiche", "gogo", "goinfre",
    "gouape", "goujat", "gourde", "gredin", "grigou",
    "guignol", "idiot", "imbécile", "imposteur", "jobard",
    "lourdaud", "lâche", "lèche-bottes", "malfrat", "margoulin",
    "mauviette", "minable", "mouchard", "mufle", "m’as-tu-vu",
    "niais", "nigaud", "ordure", "peste", "pignouf",
    "pingre", "plouc", "poivrot", "pourri", "pourriture",
    "raclure", "rapiat", "rasoir", "rat", "resquilleur",
    "roublard", "râleur", "sagouin", "salaud", "saligaud",
    "salopard", "soiffard", "tocard", "trou du cul", "truand",
    "vermine", "voyou"
  ],
  "Insultes fleuries": [
    "andouille", "baderne", "barbon", "bellâtre", "bonimenteur",
    "branle-couilles", "buse", "bégueule", "bélître", "cabochard",
    "cabotin", "cagot", "capon", "casse-couilles", "casse-pieds",
    "chichiteux", "clampin", "cuistre", "escogriffe", "faquin",
    "faraud", "foutriquet", "foutue canaille", "fripon", "galopin",
    "girouette", "glandu", "godelureau", "gommeux", "gougnafier",
    "gratte-papier", "grippe-sou", "histrion", "hurluberlu", "jean-foutre",
    "lambin", "langue de vipère", "lèche-cul", "malotru", "maraud",
    "mijaurée", "mirliflore", "mollasson", "olibrius", "ostrogoth",
    "pantouflard", "peigne-cul", "pendard", "phraseur", "pisse-copie",
    "pisse-froid", "pisse-vinaigre", "pompe à vélo", "pécore", "rabat-joie",
    "rombière", "ronchon", "rond-de-cuir", "rustaud", "sac à merde",
    "sacripant", "scribouillard", "soudard", "soupe-au-lait", "sous-fifre",
    "tire-au-flanc", "traîne-savates", "trou de balle", "trouble-fête", "tête de lard",
    "tête de nœud", "tête de pioche", "tête à claques", "va-nu-pieds", "zigoto",
    "zinzin", "zouave", "écornifleur"
  ],
  "Argot populaire": [
    "alpaguer", "arnaquer", "azimuté", "bagnole", "bagou",
    "balancer", "bamboche", "bambocher", "baragouiner", "baraque",
    "baratiner", "barbouze", "barouf", "bastringue", "bataclan",
    "bicoque", "bistrot", "biture", "blair", "blinde",
    "bobard", "bosser", "boucan", "bouffe", "bouffer",
    "boulot", "bourré", "chiasse", "chtouille", "fucké", "brailler", "bâfrer", "cafarder",
    "cagnard", "caisse", "cambuse", "camelote", "carabistouille",
    "casquer", "casser les couilles", "castagne", "causer", "chaparder",
    "chiader", "chiant", "chicot", "chier", "chiper",
    "choper", "cinglé", "clope", "clébard", "connerie",
    "crapahuter", "crever", "crevé", "crâner", "cucul",
    "cuite", "cuver", "dingue", "débagouler", "déboussolé",
    "décamper", "déconner", "dégager", "dégaine", "déglingué",
    "dégoiser", "dégueulasse", "dégueuler", "emberlificoter", "embrouille",
    "emmerder", "enquiquiner", "entourloupe", "esbroufe", "esquinter",
    "estourbir", "fagoté", "faire chier", "faucher", "fauché",
    "fermer sa gueule", "flapi", "flic", "flouze", "fourbi",
    "foutre", "fric", "fricoter", "fringue", "frusques",
    "fumisterie", "fêlé", "galéjer", "gargote", "gerber",
    "glander", "gnangnan", "gnognote", "gnôle", "godasse",
    "godillot", "gosse", "gouaille", "grabuge", "gueule",
    "gueuleton", "guibole", "guigne", "guimbarde", "jacasser",
    "jacter", "jaja", "jaser", "lampée", "lascar",
    "loufoque", "maboul", "magouille", "malabar", "margoulette",
    "mastroquet", "mec", "merdique", "micmac", "miteux",
    "moutard", "mégoter", "nippes", "oseille", "pagaille",
    "peinard", "piaule", "picoler", "pif", "piger",
    "pinailler", "pinard", "pioncer", "pipelette", "piquer",
    "pisser", "pochtron", "pogne", "pognon", "pote",
    "poulet", "pourrave", "raffut", "rafistoler", "ragot",
    "raquer", "requinquer", "ribote", "ronchonner", "roupiller",
    "rouspéter", "saloperie", "se barrer", "se casser", "se débiner",
    "se dégonfler", "se fringuer", "se gourer", "se grouiller", "se marrer",
    "se murger", "se planquer", "se pointer", "se tirer", "se torcher",
    "s’en foutre", "taf", "taule", "taulier", "thune",
    "tignasse", "tintouin", "toubib", "trimer", "tripatouiller",
    "trombine", "tronche", "troquet", "trouille", "trucider",
    "turbin", "vachard", "valdinguer", "vénère", "zieuter",
    "zigouiller", "éméché"
  ],
  "Expressions grivoises": [
    "avoir chaud aux fesses", "avoir des couilles", "avoir du cul", "avoir la gaule", "avoir la tête dans le cul",
    "avoir le cul bordé de nouilles", "avoir le cul entre deux chaises", "avoir le feu au cul", "avoir les boules", "avoir les couilles en or",
    "avoir les glandes", "avoir un balai dans le cul", "batifoler", "botter le cul", "coller au cul",
    "courir le jupon", "enculer les mouches", "faire crac-crac", "faire de l’œil", "faire des galipettes",
    "faire des infidélités", "faire du gringue", "gaillardise", "gaudriole", "gravelure",
    "lécher le cul", "mettre la main au panier", "mettre les cornes", "paillard", "paillardise",
    "partie de jambes en l’air", "partir en couille", "polisson", "prendre son pied", "péter la forme",
    "péter les plombs", "péter plus haut que son cul", "péter un câble", "rester sur le cul", "rouler un patin",
    "rouler une pelle", "salace", "se bouger le cul", "se casser le cul", "se geler le cul",
    "se peler le cul", "se sortir les doigts du cul", "se taper le cul par terre", "s’envoyer en l’air", "tenir la chandelle",
    "tirer un coup", "tomber sur le cul"
  ],
  "Vocabulaire sexuel": [
    "baise", "baiser", "bander", "bas-ventre", "biroute",
    "bite", "branlette", "braquemart", "burne", "chatte",
    "chaude-pisse", "chibre", "cochonnerie", "couille", "coup d’un soir",
    "cul", "culbuter", "derche", "débander", "engin",
    "fesse", "foufoune", "gicler", "gourgandine", "gâterie",
    "jouir", "lubrique", "luxure", "moule", "nichon",
    "niquer", "paire de loches", "paire de miches", "partouze", "peloter",
    "pipe", "plan cul", "popotin", "queue", "quéquette",
    "ribaud", "se branler", "se palucher", "stupre", "touffe",
    "tringler", "téton", "zigounette", "zob"
  ]
};

const repertoire = new Set(Object.values(categories).flat());
export const estVert = fiche => fiche.registre === "vulgaire" || repertoire.has(fiche.mot);

export function listerVerts(riches, recherche = "", categorie = "") {
  const cle = s => normaliser(s).replace(/[’' -]+/g, " ").trim();
  const q = cle(recherche);
  const selection = categorie ? new Set(Object.hasOwn(categories, categorie) ? categories[categorie] : []) : null;
  return riches
    .filter(r => (selection ? selection.has(r.mot) : estVert(r)) && (!q || cle(r.mot).includes(q)))
    .sort((a, b) => a.mot.localeCompare(b.mot, "fr"));
}
