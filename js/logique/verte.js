// La langue verte : les mots riches de registre « vulgaire », pour le dictionnaire dédié.
import { normaliser } from "./texte.js";

export function listerVerts(riches, recherche = "") {
  const q = normaliser(recherche).trim();
  return riches
    .filter(r => r.registre === "vulgaire" && (!q || normaliser(r.mot).includes(q)))
    .sort((a, b) => normaliser(a.mot).localeCompare(normaliser(b.mot), "fr"));
}
