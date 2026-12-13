import { test } from "node:test";
import assert from "node:assert/strict";
import { listerCartes, cueillir, compter } from "../js/logique/herbier.js";
import { etatInitial } from "../js/logique/stockage.js";

function etat() {
  const e = etatInitial();
  const c = (mot, niveau, cueilli) => ({ mot, type: "riche", niveau, etape: 1, du: "2027-01-01", cueilli, vues: 1, reussites: 1 });
  e.cartes = {
    pérenne: c("pérenne", "bronze", "2026-12-10"),
    abscons: c("abscons", "or", "2026-12-01"),
    vergogne: c("vergogne", "argent", "2026-12-12"),
    écueil: c("écueil", "bronze", "2026-12-11"),
  };
  return e;
}
const mots = l => l.map(c => c.mot);

test("tri par niveau puis date décroissante", () =>
  assert.deepEqual(mots(listerCartes(etat(), { tri: "niveau", recherche: "" })), ["abscons", "vergogne", "écueil", "pérenne"]));
test("tri par date décroissante", () =>
  assert.deepEqual(mots(listerCartes(etat(), { tri: "date", recherche: "" })), ["vergogne", "écueil", "pérenne", "abscons"]));
test("tri alphabétique français", () =>
  assert.deepEqual(mots(listerCartes(etat(), { tri: "alpha", recherche: "" })), ["abscons", "écueil", "pérenne", "vergogne"]));
test("listerCartes recherche sans accents", () => {
  assert.deepEqual(mots(listerCartes(etat(), { tri: "alpha", recherche: "PEREN" })), ["pérenne"]);
  assert.deepEqual(mots(listerCartes(etat(), { tri: "alpha", recherche: "  ogn " })), ["vergogne"]);
});
test("cueillir ajoute une carte simple bronze", () => {
  const e = cueillir(etatInitial(), { mot: "pétrichor", nature: "nom", zipf: 1, definition: "Odeur de la pluie." }, "2026-12-13");
  assert.equal(e.cartes.pétrichor.type, "simple");
  assert.equal(e.cartes.pétrichor.niveau, "bronze");
  assert.equal(e.cartes.pétrichor.cueilli, "2026-12-13");
});
test("cueillir un mot déjà présent ne change rien", () => {
  const e = etat();
  assert.equal(cueillir(e, { mot: "abscons" }, "2026-12-13"), e);
});
test("compter", () => assert.deepEqual(compter(etat()), { total: 4, bronze: 2, argent: 1, or: 1 }));
