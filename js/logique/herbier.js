// L'herbier : une carte par mot rencontré ou cueilli.
import { normaliser } from "./texte.js";
import { nouvelleCarte } from "./srs.js";

const RANG = { or: 0, argent: 1, bronze: 2 };
const parDateDesc = (a, b) => (a.cueilli < b.cueilli ? 1 : a.cueilli > b.cueilli ? -1 : 0);

export function listerCartes(etat, { tri = "date", recherche = "" } = {}) {
  const q = normaliser(recherche).trim();
  const l = Object.values(etat.cartes).filter(c => !q || normaliser(c.mot).includes(q));
  if (tri === "alpha") return l.sort((a, b) => a.mot.localeCompare(b.mot, "fr"));
  if (tri === "niveau") return l.sort((a, b) => RANG[a.niveau] - RANG[b.niveau] || parDateDesc(a, b));
  return l.sort(parDateDesc);
}

export function cueillir(etat, entree, jour) {
  if (entree.mot in etat.cartes) return etat;
  return { ...etat, cartes: { ...etat.cartes, [entree.mot]: nouvelleCarte(entree.mot, "simple", true, jour) } };
}

export function compter(etat) {
  const n = { total: 0, bronze: 0, argent: 0, or: 0 };
  for (const c of Object.values(etat.cartes)) { n.total++; n[c.niveau]++; }
  return n;
}
