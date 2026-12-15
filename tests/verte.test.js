import { test } from "node:test";
import assert from "node:assert/strict";
import { listerVerts } from "../js/logique/verte.js";

const riches = [
  { mot: "pérenne", registre: "soutenu" },
  { mot: "zut", registre: "vulgaire" },
  { mot: "épater", registre: "familier" },
  { mot: "emmerder", registre: "vulgaire" },
  { mot: "bordel", registre: "vulgaire" },
];

test("ne garde que les mots vulgaires, triés de A à Z", () =>
  assert.deepEqual(listerVerts(riches, "").map(r => r.mot), ["bordel", "emmerder", "zut"]));

test("filtre par recherche, sans tenir compte des accents ni de la casse", () =>
  assert.deepEqual(listerVerts(riches, "EMM").map(r => r.mot), ["emmerder"]));

test("liste vide quand aucun mot vulgaire", () =>
  assert.deepEqual(listerVerts([{ mot: "a", registre: "soutenu" }], ""), []));
