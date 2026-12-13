import { test } from "node:test";
import assert from "node:assert/strict";
import { INTERVALLES, nouvelleCarte, revoir, promouvoirArgent, employer, aRevoir } from "../js/logique/srs.js";

const J = "2026-12-13";

test("INTERVALLES", () => assert.deepEqual(INTERVALLES, [1, 3, 7, 14, 30, 60, 120]));
test("nouvelleCarte réussie", () => assert.deepEqual(nouvelleCarte("x", "riche", true, J),
  { mot: "x", type: "riche", niveau: "bronze", etape: 1, du: "2026-12-16", cueilli: J, vues: 1, reussites: 1 }));
test("nouvelleCarte ratée revient le lendemain", () => {
  const c = nouvelleCarte("x", "simple", false, J);
  assert.equal(c.etape, 0); assert.equal(c.du, "2026-12-14"); assert.equal(c.reussites, 0); assert.equal(c.type, "simple");
});
test("revoir réussi avance et passe en argent", () => {
  const c = revoir(nouvelleCarte("x", "riche", true, J), true, "2026-12-16");
  assert.equal(c.etape, 2); assert.equal(c.du, "2026-12-23"); assert.equal(c.niveau, "argent");
  assert.equal(c.vues, 2); assert.equal(c.reussites, 2);
});
test("revoir raté remet à zéro sans changer le niveau", () => {
  const c0 = { ...nouvelleCarte("x", "riche", true, J), etape: 4, niveau: "or" };
  const c = revoir(c0, false, J);
  assert.equal(c.etape, 0); assert.equal(c.du, "2026-12-14"); assert.equal(c.niveau, "or"); assert.equal(c.reussites, 1);
});
test("l'étape plafonne à 6", () => {
  const c = revoir({ ...nouvelleCarte("x", "riche", true, J), etape: 6 }, true, J);
  assert.equal(c.etape, 6); assert.equal(c.du, "2027-04-12");
});
test("revoir ne modifie pas la carte d'origine", () => {
  const c0 = nouvelleCarte("x", "riche", true, J);
  revoir(c0, true, J);
  assert.equal(c0.etape, 1);
});
test("promouvoirArgent", () => {
  const c = nouvelleCarte("x", "riche", true, J);
  assert.equal(promouvoirArgent(c).niveau, "argent");
  assert.equal(promouvoirArgent({ ...c, niveau: "or" }).niveau, "or");
});
test("employer une carte riche donne l'or", () => assert.equal(employer(nouvelleCarte("x", "riche", true, J), J).niveau, "or"));
test("une carte simple ne dépasse jamais argent", () => {
  const s = { ...nouvelleCarte("x", "simple", true, J), niveau: "argent" };
  assert.equal(employer(s, J).niveau, "argent");
  assert.equal(revoir(s, true, J).niveau, "argent");
});
test("aRevoir filtre et trie", () => {
  const cs = [
    { mot: "b", du: "2026-12-10" }, { mot: "a", du: "2026-12-10" },
    { mot: "c", du: "2026-12-14" }, { mot: "d", du: "2026-12-13" }, { mot: "e", du: "2026-12-01" },
  ];
  assert.deepEqual(aRevoir(cs, J).map(c => c.mot), ["e", "a", "b", "d"]);
});
