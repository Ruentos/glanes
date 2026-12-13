import { test } from "node:test";
import assert from "node:assert/strict";
import { normaliser, contientMot } from "../js/logique/texte.js";

test("normaliser enlève accents, casse et ligatures", () => {
  assert.equal(normaliser("Œuvre Opiniâtre"), "oeuvre opiniatre");
  assert.equal(normaliser("Æthéré"), "aethere");
});
test("contientMot accepte les formes fléchies", () => assert.equal(contientMot("Il est resté opiniâtres.", "opiniâtre"), true));
test("contientMot ignore majuscules et accents", () => assert.equal(contientMot("OPINIATRE !", "opiniâtre"), true));
test("contientMot refuse une phrase sans le mot", () => assert.equal(contientMot("Il pleut.", "opiniâtre"), false));
test("contientMot compare le mot entier s'il est court", () => {
  assert.equal(contientMot("un mot vert", "vert"), true);
  assert.equal(contientMot("vertu", "vert"), false);
});
test("contientMot gère le trait d'union", () => assert.equal(contientMot("Quel va-et-vient !", "va-et-vient"), true));
