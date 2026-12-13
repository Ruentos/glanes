// Répétition espacée : un mot raté revient le lendemain, un mot réussi de plus en plus tard.
import { ajouterJours } from "./dates.js";

export const INTERVALLES = [1, 3, 7, 14, 30, 60, 120];
const DERNIERE = INTERVALLES.length - 1;

export function nouvelleCarte(mot, type, reussi, jour) {
  const etape = reussi ? 1 : 0;
  return { mot, type, niveau: "bronze", etape, du: ajouterJours(jour, INTERVALLES[etape]),
           cueilli: jour, vues: 1, reussites: reussi ? 1 : 0 };
}

export function revoir(carte, reussi, jour) {
  const etape = reussi ? Math.min(carte.etape + 1, DERNIERE) : 0;
  const niveau = reussi && carte.niveau === "bronze" ? "argent" : carte.niveau;
  return { ...carte, etape, niveau, du: ajouterJours(jour, INTERVALLES[etape]),
           vues: carte.vues + 1, reussites: carte.reussites + (reussi ? 1 : 0) };
}

export function promouvoirArgent(carte) {
  return carte.niveau === "bronze" ? { ...carte, niveau: "argent" } : carte;
}

// L'or est réservé aux mots riches employés dans un défi d'écriture validé.
export function employer(carte, jour) {
  return carte.type === "riche" ? { ...carte, niveau: "or" } : carte;
}

export function aRevoir(cartes, jour) {
  return cartes.filter(c => c.du <= jour)
    .sort((a, b) => (a.du < b.du ? -1 : a.du > b.du ? 1 : a.mot.localeCompare(b.mot, "fr")));
}
