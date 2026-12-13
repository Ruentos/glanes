// Jours au format local "AAAA-MM-JJ". Les calculs passent par l'UTC pour ignorer l'heure d'été.

const deux = n => String(n).padStart(2, "0");

export function jourDe(date) {
  return `${date.getFullYear()}-${deux(date.getMonth() + 1)}-${deux(date.getDate())}`;
}

function versUtc(jour) {
  const [a, m, j] = jour.split("-").map(Number);
  return Date.UTC(a, m - 1, j);
}

function depuisUtc(ms) {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${deux(d.getUTCMonth() + 1)}-${deux(d.getUTCDate())}`;
}

const JOUR_MS = 86400000;

export function ajouterJours(jour, n) {
  return depuisUtc(versUtc(jour) + n * JOUR_MS);
}

export function ecartJours(a, b) {
  return Math.round((versUtc(b) - versUtc(a)) / JOUR_MS);
}

export function semaineIso(jour) {
  const d = new Date(versUtc(jour));
  const jds = (d.getUTCDay() + 6) % 7;          // lundi = 0
  d.setUTCDate(d.getUTCDate() - jds + 3);        // jeudi de la même semaine
  const annee = d.getUTCFullYear();
  const premierJeudi = new Date(Date.UTC(annee, 0, 4));
  premierJeudi.setUTCDate(premierJeudi.getUTCDate() - ((premierJeudi.getUTCDay() + 6) % 7) + 3);
  const semaine = 1 + Math.round((d - premierJeudi) / (7 * JOUR_MS));
  return `${annee}-W${deux(semaine)}`;
}
