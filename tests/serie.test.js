import { test } from "node:test";
import assert from "node:assert/strict";
import { enregistrerJour, serieAffichee } from "../js/logique/serie.js";

const VIDE = { compte: 0, dernierJour: null, jokerSemaine: null };

test("premier jour", () => assert.equal(enregistrerJour(VIDE, "2026-12-14").compte, 1));
test("jour suivant", () => {
  const s = enregistrerJour(enregistrerJour(VIDE, "2026-12-14"), "2026-12-15");
  assert.equal(s.compte, 2); assert.equal(s.dernierJour, "2026-12-15");
});
test("même jour : rien ne change", () => {
  const s = enregistrerJour(VIDE, "2026-12-14");
  assert.deepEqual(enregistrerJour(s, "2026-12-14"), s);
});
test("un jour manqué : le joker sauve la série", () => {
  const s = enregistrerJour({ compte: 5, dernierJour: "2026-12-14", jokerSemaine: null }, "2026-12-16");
  assert.equal(s.compte, 6); assert.equal(s.jokerSemaine, "2026-W51");
});
test("second oubli dans la même semaine : la série repart", () => {
  const s = enregistrerJour({ compte: 6, dernierJour: "2026-12-16", jokerSemaine: "2026-W51" }, "2026-12-18");
  assert.equal(s.compte, 1);
});
test("deux jours manqués : la série repart", () =>
  assert.equal(enregistrerJour({ compte: 5, dernierJour: "2026-12-14", jokerSemaine: null }, "2026-12-17").compte, 1));
test("serieAffichee", () => {
  const s = { compte: 4, dernierJour: "2026-12-14", jokerSemaine: null };
  assert.equal(serieAffichee(s, "2026-12-14"), 4);
  assert.equal(serieAffichee(s, "2026-12-15"), 4);
  assert.equal(serieAffichee(s, "2026-12-16"), 4);
  assert.equal(serieAffichee({ ...s, jokerSemaine: "2026-W51" }, "2026-12-16"), 0);
  assert.equal(serieAffichee(s, "2026-12-17"), 0);
  assert.equal(serieAffichee(VIDE, "2026-12-17"), 0);
});
