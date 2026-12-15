import { test } from "node:test";
import assert from "node:assert/strict";
import { CLE, etatInitial, charger, sauver } from "../js/logique/stockage.js";

function store(init = {}) {
  const d = { ...init };
  return { getItem: k => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, d };
}

test("etatInitial", () => {
  const e = etatInitial();
  assert.equal(e.version, 1);
  assert.deepEqual(e.cartes, {});
  assert.deepEqual(e.serie, { compte: 0, dernierJour: null, jokerSemaine: null });
  assert.equal(e.rituel, null);
  assert.equal(e.reglages.theme, "encre");
});
test("charger sur un store vide donne l'état initial", () => assert.deepEqual(charger(store()), etatInitial()));
test("charger renvoie un état neuf si le JSON est invalide", () => assert.deepEqual(charger(store({ [CLE]: "{oops" })), etatInitial()));
test("charger renvoie un état neuf si la version diffère", () =>
  assert.deepEqual(charger(store({ [CLE]: JSON.stringify({ ...etatInitial(), version: 0 }) })), etatInitial()));
test("charger ne plante pas sans localStorage", () => assert.deepEqual(charger(undefined), etatInitial()));
test("charger complète un état partiel", () => {
  const e = charger(store({ [CLE]: JSON.stringify({ version: 1, cartes: { a: { mot: "a" } } }) }));
  assert.deepEqual(e.cartes, { a: { mot: "a" } });
  assert.equal(e.reglages.theme, "encre");
  assert.equal(e.serie.compte, 0);
});
test("sauver puis charger redonne le même état", () => {
  const s = store();
  const e = { ...etatInitial(), reglages: { theme: "ocean", afficherVerte: false, apprendreVerte: true } };
  sauver(e, s);
  assert.deepEqual(charger(s), e);
});
