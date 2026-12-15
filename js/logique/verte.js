// La langue verte : les mots riches de registre « vulgaire », pour le dictionnaire dédié.
import { normaliser } from "./texte.js";

export const categories = {
  "Jurons et grossièretés": ["merde", "putain", "bordel de Dieu", "nom de Dieu", "fait chier", "bordel", "merdier"],
  "Insultes classiques": ["con", "connard", "connasse", "couillon", "trou du cul", "salaud", "branleur"],
  "Insultes fleuries": ["foutriquet", "branle-couilles", "foutue canaille", "sac à merde"],
  "Argot populaire": ["connerie", "saloperie", "chier", "pisser", "emmerder", "faire chier", "déconner", "foutre", "s’en foutre", "se casser", "fermer sa gueule", "casser les couilles", "chiant", "merdique"],
  "Expressions grivoises": ["avoir le cul bordé de nouilles", "se geler le cul", "prendre son pied", "partie de jambes en l’air"],
  "Vocabulaire sexuel": ["baiser", "se branler", "bander", "queue"]
};

export function listerVerts(riches, recherche = "", categorie = "") {
  const cle = s => normaliser(s).replaceAll("’", "'").trim();
  const q = cle(recherche);
  return riches
    .filter(r => r.registre === "vulgaire" && (!categorie || categories[categorie]?.includes(r.mot)) && (!q || cle(r.mot).includes(q)))
    .sort((a, b) => normaliser(a.mot).localeCompare(normaliser(b.mot), "fr"));
}
