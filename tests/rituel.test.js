import { test } from "node:test";
import assert from "node:assert/strict";
import { composerRituel, rituelDuJour, repondre, validerDefi, repondreBonus } from "../js/logique/rituel.js";
import { etatInitial } from "../js/logique/stockage.js";
import { nouvelleCarte } from "../js/logique/srs.js";

const J = "2026-12-13";
const RICHES = ["r1", "r2", "r3", "r4", "r5"].map(mot => ({ mot }));

// État avec `d` cartes à revoir aujourd'hui (mots "v0".."vN", de type riche sauf indication)
function etatAvecDus(d, typeSimple = false) {
  const e = etatInitial();
  for (let i = 0; i < d; i++) {
    const c = nouvelleCarte(`v${i}`, typeSimple ? "simple" : "riche", true, "2026-12-01");
    e.cartes[c.mot] = { ...c, du: `2026-12-${String(i + 1).padStart(2, "0")}` };
  }
  return e;
}
const types = r => r.etapes.map(x => x.type);
const compte = (r, t) => r.etapes.filter(x => x.type === t).length;

test("D=0 : 5 bluffs + 1 mot juste", () => {
  const r = composerRituel(etatAvecDus(0), RICHES, J);
  assert.deepEqual(types(r), ["bluff", "bluff", "bluff", "bluff", "bluff", "motjuste"]);
  assert.deepEqual(r.etapes.map(x => x.mot), ["r1", "r2", "r3", "r4", "r5", "r1"]);
  assert.equal(r.jour, J); assert.equal(r.index, 0); assert.equal(r.fini, false); assert.deepEqual(r.bonus, []);
  assert.ok(r.etapes.every(x => x.fait === false && x.reussi === null));
});
test("les rappels s'ajoutent aux 5 mots nouveaux sans en prendre la place", () => {
  for (const d of [1, 2, 3, 5]) {
    const r = composerRituel(etatAvecDus(d), RICHES, J);
    assert.deepEqual([compte(r, "bluff"), compte(r, "motjuste"), compte(r, "rappel")], [5, 1, d]);
    assert.deepEqual(r.bonus, []);
  }
});
test("au-delà de 5 rappels, le reste va en bonus", () => {
  const r = composerRituel(etatAvecDus(7), RICHES, J);
  assert.deepEqual(types(r), ["bluff", "bluff", "bluff", "bluff", "bluff", "motjuste",
    "rappel", "rappel", "rappel", "rappel", "rappel"]);
  assert.deepEqual(r.etapes.slice(6).map(x => x.mot), ["v0", "v1", "v2", "v3", "v4"]);
  assert.deepEqual(r.bonus, ["v5", "v6"]);
});
test("les mots nouveaux sont les premiers riches inédits", () => {
  const e = etatInitial();
  e.cartes.r1 = { ...nouvelleCarte("r1", "riche", true, J), du: "2027-01-01" };
  const r = composerRituel(e, RICHES, J);
  assert.deepEqual(r.etapes.filter(x => x.type === "bluff").map(x => x.mot), ["r2", "r3", "r4", "r5"]);
});
test("plus de mots inédits : seulement des rappels", () => {
  const e = etatAvecDus(2);
  const r = composerRituel(e, [], J);
  assert.deepEqual(types(r), ["rappel", "rappel"]);
  assert.deepEqual(composerRituel(etatInitial(), [], J).etapes, []);
});
test("defi : premier mot nouveau, sinon premier rappel riche, sinon null", () => {
  assert.deepEqual(composerRituel(etatAvecDus(0), RICHES, J).defi, { mot: "r1", fait: false });
  assert.equal(composerRituel(etatAvecDus(2), [], J).defi.mot, "v0");
  assert.equal(composerRituel(etatAvecDus(2, true), [], J).defi.mot, null);
  assert.equal(composerRituel(etatInitial(), [], J).defi.mot, null);
});
test("rituelDuJour reprend le rituel du jour", () => {
  const e = etatInitial();
  e.rituel = { ...composerRituel(e, RICHES, J), index: 2 };
  assert.equal(rituelDuJour(e, RICHES, J), e.rituel);
});
test("rituelDuJour recompose le lendemain", () => {
  const e = etatInitial();
  e.rituel = { ...composerRituel(e, RICHES, "2026-12-12"), index: 2 };
  const r = rituelDuJour(e, RICHES, J);
  assert.equal(r.jour, J); assert.equal(r.index, 0);
});
test("repondre sur un bluff nouveau crée une carte bronze", () => {
  let e = etatInitial();
  e.rituel = composerRituel(e, RICHES, J);
  e = repondre(e, J, false);
  assert.equal(e.cartes.r1.niveau, "bronze"); assert.equal(e.cartes.r1.type, "riche"); assert.equal(e.cartes.r1.du, "2026-12-14");
  assert.equal(e.rituel.index, 1);
  assert.deepEqual(e.rituel.etapes[0], { type: "bluff", mot: "r1", fait: true, reussi: false });
});
test("mot juste réussi : argent sans changer la date", () => {
  let e = etatInitial();
  e.rituel = composerRituel(e, RICHES, J);
  for (let i = 0; i < 5; i++) e = repondre(e, J, true);
  const du = e.cartes.r1.du;
  const e2 = repondre(e, J, true);
  assert.equal(e2.cartes.r1.niveau, "argent"); assert.equal(e2.cartes.r1.du, du);
  const e3 = repondre(e, J, false);
  assert.deepEqual(e3.cartes.r1, e.cartes.r1);
});
test("repondre sur un rappel révise la carte", () => {
  let e = etatAvecDus(1);
  e.rituel = composerRituel(e, RICHES, J);
  for (let i = 0; i < 6; i++) e = repondre(e, J, true);
  e = repondre(e, J, true);
  assert.equal(e.cartes.v0.etape, 2); assert.equal(e.cartes.v0.du, "2026-12-20");
});
test("après la dernière carte : fini et série +1", () => {
  let e = etatInitial();
  e.rituel = composerRituel(e, RICHES, J);
  for (let i = 0; i < 6; i++) {
    assert.equal(e.rituel.fini, false);
    e = repondre(e, J, true);
  }
  assert.equal(e.rituel.fini, true); assert.equal(e.serie.compte, 1); assert.equal(e.serie.dernierJour, J);
  assert.equal(repondre(e, J, true), e);
});
test("un rituel vide ne fait jamais avancer la série", () => {
  let e = etatInitial();
  e.rituel = composerRituel(e, [], J);
  e = repondre(e, J, true);
  assert.equal(e.serie.compte, 0); assert.equal(e.rituel.fini, false);
});
test("validerDefi", () => {
  let e = etatInitial();
  e.rituel = composerRituel(e, RICHES, J);
  e = repondre(e, J, true);
  const ok = validerDefi(e, J, true);
  assert.equal(ok.cartes.r1.niveau, "or"); assert.equal(ok.rituel.defi.fait, true);
  const ko = validerDefi(e, J, false);
  assert.equal(ko.cartes.r1.niveau, "bronze"); assert.equal(ko.rituel.defi.fait, true);
});
test("repondreBonus révise sans toucher à la série", () => {
  let e = etatAvecDus(7);
  e.rituel = composerRituel(e, RICHES, J);
  const serie = e.serie;
  e = repondreBonus(e, "v5", true, J);
  assert.deepEqual(e.rituel.bonus, ["v6"]);
  assert.equal(e.cartes.v5.etape, 2);
  assert.equal(e.serie, serie);
});

import { marquerJourVide } from "../js/logique/rituel.js";
import { enregistrerJour, serieAffichee } from "../js/logique/serie.js";

test("un jour sans rien à jouer garde la série et le joker", () => {
  let e = etatInitial();
  e.serie = { compte: 41, dernierJour: "2026-12-12", jokerSemaine: null };
  e.rituel = composerRituel(e, [], J);                 // 13 déc. : rien à faire
  e = marquerJourVide(e, J);
  assert.equal(e.serie.compte, 41);
  assert.equal(serieAffichee(e.serie, "2026-12-14"), 41);
  const s = enregistrerJour(e.serie, "2026-12-14");
  assert.equal(s.compte, 42); assert.equal(s.jokerSemaine, null);
});
test("marquerJourVide ne ressuscite pas une série perdue", () => {
  let e = etatInitial();
  e.serie = { compte: 5, dernierJour: "2026-12-01", jokerSemaine: null };
  e.rituel = composerRituel(e, [], J);
  assert.equal(marquerJourVide(e, J).serie.compte, 0);
});
test("marquerJourVide ne fait rien si le rituel du jour a des cartes", () => {
  let e = etatInitial();
  e.rituel = composerRituel(e, RICHES, J);
  assert.equal(marquerJourVide(e, J), e);
});
test("une réponse donnée après le changement de jour est ignorée", () => {
  let e = etatInitial();
  e.rituel = composerRituel(e, RICHES, "2026-12-12");
  assert.equal(repondre(e, J, true), e);
  assert.equal(validerDefi(e, J, true), e);
});

test("des mots tous distincts, et 5 rappels quand il n'y a plus de mot inédit", () => {
  for (let d = 0; d <= 7; d++) {
    const r = composerRituel(etatAvecDus(d), RICHES, J);
    assert.equal(new Set(r.etapes.map(e => e.mot)).size, 5 + Math.min(d, 5));
  }
  const r = composerRituel(etatAvecDus(6), [], J);
  assert.equal(r.etapes.length, 5);
  assert.deepEqual(r.bonus, ["v5"]);
});
test("un rituel du jour pas commencé, composé avec l'ancienne formule, est recomposé", () => {
  const e = etatInitial();
  const { formule, ...ancien } = composerRituel(e, RICHES, J);
  e.rituel = { ...ancien, etapes: ancien.etapes.slice(0, 1) };
  assert.equal(rituelDuJour(e, RICHES, J).etapes.length, 6);
});
test("un rituel commencé ou fini avec l'ancienne formule est conservé", () => {
  const e = etatInitial();
  const { formule, ...ancien } = composerRituel(e, RICHES, J);
  for (const suite of [{ index: 2 }, { fini: true }]) {
    e.rituel = { ...ancien, ...suite };
    assert.equal(rituelDuJour(e, RICHES, J), e.rituel);
  }
});
