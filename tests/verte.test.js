import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { categories, estVert, listerVerts } from "../js/logique/verte.js";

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

import { composerRituel, sansLangueVerte, repondre } from "../js/logique/rituel.js";
import { charger, CLE } from "../js/logique/stockage.js";
import { contientMot } from "../js/logique/texte.js";

const jour = "2026-12-15";
test("ancien profil, préférences indépendantes et retrait en cours de partie", () => {
  const etat = charger({ getItem: k => k === CLE ? JSON.stringify({ version: 1, reglages: { theme: "ocean" } }) : null });
  assert.deepEqual(etat.reglages, { theme: "ocean", afficherVerte: true, apprendreVerte: false });
  assert.ok(!composerRituel(etat, riches, jour).etapes.some(e => e.mot === "zut"));
  etat.reglages = { ...etat.reglages, afficherVerte: false, apprendreVerte: true };
  etat.rituel = composerRituel(etat, riches, jour);
  assert.equal(etat.rituel.etapes[2].mot, "zut");
  const suite = sansLangueVerte(repondre(etat, jour, true), riches);
  assert.equal(suite.rituel.index, 1);
  assert.equal(suite.rituel.etapes[0].reussi, true);
  assert.ok(!suite.rituel.etapes.some(e => e.mot === "zut"));
});

test("retrait des rappels, du bonus et du défi sans effacer les cartes", () => {
  const etat = charger(null);
  etat.cartes.zut = { mot: "zut", du: jour, type: "riche" };
  assert.ok(!composerRituel(etat, riches, jour).etapes.some(e => e.mot === "zut"));
  etat.reglages.apprendreVerte = true;
  etat.rituel = composerRituel(etat, riches, jour);
  etat.rituel.bonus = ["bordel", "pérenne"];
  etat.rituel.defi.mot = "zut";
  const suite = sansLangueVerte(etat, riches);
  assert.deepEqual(suite.rituel.bonus, ["pérenne"]);
  assert.equal(suite.rituel.defi.mot, null);
  assert.equal(suite.cartes, etat.cartes);
});

test("expressions et apostrophes dans la recherche et le défi", () => {
  const mots = [{ mot: "s’en foutre", registre: "vulgaire" }];
  assert.equal(listerVerts(mots, "s'en", "Argot populaire").length, 1);
  assert.equal(listerVerts(mots, "", "Insultes classiques").length, 0);
  assert.ok(contientMot("Il préfère s'en foutre.", "s’en foutre"));
  assert.ok(!contientMot("Il faudrait en foutre davantage.", "s’en foutre"));
});

test("une fiche familière peut appartenir à la langue verte sans changer de registre", () => {
  const mot = { mot: "gougnafier", registre: "familier" };
  assert.ok(estVert(mot));
  assert.deepEqual(listerVerts([mot], "GOUG", "Insultes fleuries"), [mot]);
  const profil = charger(null);
  assert.equal(composerRituel(profil, [mot], jour).etapes.length, 0);
  profil.reglages.apprendreVerte = true;
  assert.equal(composerRituel(profil, [mot], jour).etapes[0].mot, mot.mot);
  assert.equal(mot.registre, "familier");
});

test("une seule catégorie par entrée, recherche avec ou sans tirets", () => {
  const mots = Object.values(categories).flat();
  assert.equal(new Set(mots).size, mots.length);
  const fiche = { mot: "tire-au-flanc", registre: "familier" };
  assert.deepEqual(listerVerts([fiche], "tire au flanc"), [fiche]);
});

test("chaque entrée du dictionnaire correspond à une fiche unique et classée", () => {
  const fiches = JSON.parse(readFileSync(new URL("../data/riches.json", import.meta.url), "utf8"));
  const mots = Object.values(categories).flat();
  assert.ok(mots.length >= 500);
  assert.deepEqual(listerVerts(fiches).map(f => f.mot).sort(), mots.sort());
  const profil = charger(null);
  const ordinaires = fiches.filter(f => !estVert(f));
  profil.cartes = Object.fromEntries(ordinaires.map(f => [f.mot, { mot: f.mot, du: "2100-01-01" }]));
  assert.equal(composerRituel(profil, fiches, jour).etapes.length, 0);
  profil.reglages.apprendreVerte = true;
  assert.ok(composerRituel(profil, fiches, jour).etapes.length > 0);
});
