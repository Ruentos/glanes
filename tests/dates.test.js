import { test } from "node:test";
import assert from "node:assert/strict";
import { jourDe, ajouterJours, ecartJours, semaineIso } from "../js/logique/dates.js";

test("jourDe utilise l'heure locale", () => {
  assert.equal(jourDe(new Date(2026, 11, 13, 23, 59)), "2026-12-13");
  assert.equal(jourDe(new Date(2026, 0, 5, 0, 1)), "2026-01-05");
});
test("ajouterJours passe l'année", () => assert.equal(ajouterJours("2026-12-31", 1), "2027-01-01"));
test("ajouterJours traverse le passage à l'heure d'été", () => assert.equal(ajouterJours("2027-03-27", 2), "2027-03-29"));
test("ajouterJours accepte un nombre négatif", () => assert.equal(ajouterJours("2026-03-01", -1), "2026-02-28"));
test("ecartJours", () => {
  assert.equal(ecartJours("2026-12-13", "2026-12-15"), 2);
  assert.equal(ecartJours("2027-03-27", "2027-03-29"), 2);
  assert.equal(ecartJours("2026-12-15", "2026-12-13"), -2);
});
test("semaineIso", () => {
  assert.equal(semaineIso("2026-12-13"), "2026-W50");
  assert.equal(semaineIso("2027-01-01"), "2026-W53");
  assert.equal(semaineIso("2026-01-05"), "2026-W02");
});
