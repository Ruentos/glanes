// Chargement des données : lexique (étage simple) et mots riches.
import { indexerLexique, vivierLibre } from "./logique/bluff.js";

export function parserLexique(tsv) {
  const l = [];
  for (const ligne of tsv.split("\n")) {
    const c = ligne.replace(/\r$/, "").split("\t");
    if (c.length < 4 || !c[0]) continue;
    l.push({ mot: c[0], nature: c[1], zipf: Number(c[2]), definition: c[3] });
  }
  return l;
}

export async function chargerDonnees() {
  const [tsv, riches] = await Promise.all([
    fetch("data/lexique.tsv").then(r => { if (!r.ok) throw new Error("lexique"); return r.text(); }),
    fetch("data/riches.json").then(r => { if (!r.ok) throw new Error("riches"); return r.json(); }),
  ]);
  const lexique = parserLexique(tsv);
  const richesParMot = new Map(riches.map(r => [r.mot, r]));
  const nbLibres = new Set(vivierLibre(lexique, richesParMot).map(e => e.mot)).size;
  return { lexique, index: indexerLexique(lexique), riches, richesParMot, nbLibres };
}
