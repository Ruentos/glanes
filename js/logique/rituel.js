// Rituel du jour : 5 mots nouveaux si disponibles, un exercice de consolidation, puis jusqu’à 5 rappels EN PLUS.
// Les rappels qui ne rentrent pas vont dans un tour bonus facultatif.
import { estVert } from "./verte.js";
import { nouvelleCarte, revoir, promouvoirArgent, employer, aRevoir } from "./srs.js";
import { enregistrerJour, garderJour } from "./serie.js";

// Augmenter quand la composition change : un rituel du jour pas encore commencé est alors recomposé.
const FORMULE = 2;

const etape = (type, mot) => ({ type, mot, fait: false, reussi: null });

export function composerRituel(etat, riches, jour) {
  const verts = new Set(riches.filter(estVert).map(r => r.mot));
  const inclure = etat.reglages?.apprendreVerte;
  const dus = aRevoir(Object.values(etat.cartes), jour).filter(c => inclure || !verts.has(c.mot));
  const inedits = riches.filter(r => !verts.has(r.mot) && !(r.mot in etat.cartes)).map(r => r.mot);
  if (inclure) {
    // Une découverte verte sur dix, ou la suite du lot si les autres mots sont épuisés.
    // Alterner le vocabulaire cru et les autres registres du dictionnaire.
    const crus = [], autres = [];
    for (const r of riches) {
      if (verts.has(r.mot) && !(r.mot in etat.cartes)) {
        (r.registre === "vulgaire" ? crus : autres).push(r.mot);
      }
    }
    const restants = [...crus, ...autres];
    const appris = riches.length - inedits.length - restants.length;
    if (!inedits.length) inedits.push(...restants);
    else if (restants.length) {
      const rang = verts.size - restants.length;
      const prochain = rang % 2 ? autres[0] ?? crus[0] : crus[0] ?? autres[0];
      inedits.splice((12 - appris % 10) % 10, 0, prochain);
    }
  }
  const nouveaux = inedits.slice(0, 5);
  const rappels = dus.slice(0, 5);
  const etapes = nouveaux.map(m => etape("bluff", m));
  if (nouveaux.length) etapes.push(etape("motjuste", nouveaux[0]));
  etapes.push(...rappels.map(c => etape("rappel", c.mot)));
  const defiMot = nouveaux[0] ?? rappels.find(c => c.type === "riche")?.mot ?? null;
  return { jour, formule: FORMULE, etapes, index: 0, fini: false, bonus: dus.slice(rappels.length).map(c => c.mot),
           defi: { mot: defiMot, fait: false } };
}

// Lors du retrait du consentement, garder les réponses et la série acquises.
export function sansLangueVerte(etat, riches) {
  const r = etat.rituel;
  if (!r) return etat;
  const verts = new Set(riches.filter(estVert).map(m => m.mot));
  const etapes = r.etapes.filter(e => !verts.has(e.mot));
  const index = etapes.filter(e => e.fait).length;
  const fini = r.fini || (index > 0 && index === etapes.length);
  const rituel = !etapes.length && !r.fini ? null : {
    ...r, etapes, index, fini, bonus: r.bonus.filter(m => !verts.has(m)),
    defi: verts.has(r.defi.mot) ? { mot: null, fait: false } : r.defi,
  };
  return { ...etat, rituel, serie: fini && !r.fini ? enregistrerJour(etat.serie, r.jour) : etat.serie };
}

export function rituelDuJour(etat, riches, jour) {
  const r = etat.rituel;
  const garder = r?.jour === jour && (r.formule === FORMULE || r.index > 0 || r.fini);
  return garder ? r : composerRituel(etat, riches, jour);
}

export function repondre(etat, jour, reussi) {
  const r = etat.rituel;
  if (!r || r.jour !== jour || r.fini || r.index >= r.etapes.length) return etat;   // réponse d'un autre jour : ignorée
  const e = r.etapes[r.index];
  const cartes = { ...etat.cartes };
  const carte = cartes[e.mot];
  if (e.type === "bluff") cartes[e.mot] = nouvelleCarte(e.mot, "riche", reussi, jour);
  else if (e.type === "motjuste") { if (reussi && carte) cartes[e.mot] = promouvoirArgent(carte); }
  else if (carte) cartes[e.mot] = revoir(carte, reussi, jour);
  const etapes = r.etapes.map((x, i) => (i === r.index ? { ...x, fait: true, reussi } : x));
  const index = r.index + 1;
  const fini = index === etapes.length;
  return { ...etat, cartes, rituel: { ...r, etapes, index, fini },
           serie: fini ? enregistrerJour(etat.serie, jour) : etat.serie };
}

export function validerDefi(etat, jour, juste) {
  const r = etat.rituel;
  if (!r?.defi?.mot || r.jour !== jour) return etat;
  const cartes = { ...etat.cartes };
  const carte = cartes[r.defi.mot];
  if (juste && carte) cartes[r.defi.mot] = employer(carte, jour);
  return { ...etat, cartes, rituel: { ...r, defi: { ...r.defi, fait: true } } };
}

export function repondreBonus(etat, mot, reussi, jour) {
  const carte = etat.cartes[mot];
  const cartes = carte ? { ...etat.cartes, [mot]: revoir(carte, reussi, jour) } : etat.cartes;
  const rituel = etat.rituel ? { ...etat.rituel, bonus: etat.rituel.bonus.filter(m => m !== mot) } : etat.rituel;
  return { ...etat, cartes, rituel };
}

// Le rituel du jour est vide (aucun mot à revoir, plus de mot inédit) : la série ne doit pas en souffrir.
export function marquerJourVide(etat, jour) {
  const r = etat.rituel;
  if (!r || r.jour !== jour || r.etapes.length) return etat;
  const serie = garderJour(etat.serie, jour);
  return serie === etat.serie ? etat : { ...etat, serie };
}
