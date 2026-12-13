// Rituel du jour : au plus 5 cartes. Les rappels passent avant les mots nouveaux,
// ce qui ne rentre pas va dans un tour bonus facultatif.
import { nouvelleCarte, revoir, promouvoirArgent, employer, aRevoir } from "./srs.js";
import { enregistrerJour } from "./serie.js";

const etape = (type, mot) => ({ type, mot, fait: false, reussi: null });

export function composerRituel(etat, riches, jour) {
  const dus = aRevoir(Object.values(etat.cartes), jour);
  const R = Math.min(dus.length, 4);
  const inedits = riches.filter(r => !(r.mot in etat.cartes)).map(r => r.mot);
  const N = Math.min(Math.max(1, 3 - Math.max(0, R - 1)), inedits.length);
  const nouveaux = inedits.slice(0, N);
  const rappels = dus.slice(0, R);
  const etapes = nouveaux.map(m => etape("bluff", m));
  if (N >= 1 && N + R < 5) etapes.push(etape("motjuste", nouveaux[0]));
  etapes.push(...rappels.map(c => etape("rappel", c.mot)));
  const defiMot = nouveaux[0] ?? rappels.find(c => c.type === "riche")?.mot ?? null;
  return { jour, etapes, index: 0, fini: false, bonus: dus.slice(R).map(c => c.mot),
           defi: { mot: defiMot, fait: false } };
}

export function rituelDuJour(etat, riches, jour) {
  return etat.rituel?.jour === jour ? etat.rituel : composerRituel(etat, riches, jour);
}

export function repondre(etat, jour, reussi) {
  const r = etat.rituel;
  if (!r || r.fini || r.index >= r.etapes.length) return etat;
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
  if (!r?.defi?.mot) return etat;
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
