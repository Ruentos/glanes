// Série de jours avec un joker par semaine ISO : un seul jour oublié ne casse pas la série.
import { ecartJours, semaineIso } from "./dates.js";

export function enregistrerJour(serie, jour) {
  if (serie.dernierJour === jour) return serie;
  const ecart = serie.dernierJour ? ecartJours(serie.dernierJour, jour) : Infinity;
  const semaine = semaineIso(jour);
  if (ecart === 1) return { ...serie, compte: serie.compte + 1, dernierJour: jour };
  if (ecart === 2 && serie.jokerSemaine !== semaine)
    return { ...serie, compte: serie.compte + 1, dernierJour: jour, jokerSemaine: semaine };
  return { ...serie, compte: 1, dernierJour: jour };
}

export function serieAffichee(serie, jour) {
  if (!serie.dernierJour) return 0;
  const ecart = ecartJours(serie.dernierJour, jour);
  if (ecart <= 1) return serie.compte;
  if (ecart === 2 && serie.jokerSemaine !== semaineIso(jour)) return serie.compte;
  return 0;
}

// Jour sans rien à jouer : la série est conservée (le joker est dépensé si un jour a été manqué juste avant).
export function garderJour(serie, jour) {
  if (serie.dernierJour === jour) return serie;
  if (serieAffichee(serie, jour) === 0) return { ...serie, compte: 0 };
  const joker = serie.dernierJour && ecartJours(serie.dernierJour, jour) === 2 ? semaineIso(jour) : serie.jokerSemaine;
  return { ...serie, dernierJour: jour, jokerSemaine: joker };
}
