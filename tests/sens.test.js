import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dessiner } from "../js/ecrans/rituel.js";
import { dessiner as fiche } from "../js/ecrans/fiche.js";
import { sensDuMot, bluffRiche } from "../js/logique/bluff.js";

test("Tous les sens numérotés restent associés à leur exemple sans dévoiler la réponse", () => {
  const exemples = Array.from({ length: 12 }, (_, i) => "Exemple " + (i + 1));
  const definition = exemples.map((_, i) => (i + 1) + ". Sens " + (i + 1)).join(" ; ") + ".";
  const e = { definition, exemples, bluffs: ["Faux", "Erreur"], autresSens: ["Emploi régional."] };
  const sens = sensDuMot(e);
  assert.equal(sens.principal, "Sens 1.");
  assert.equal(sens.autres.length, 12);
  assert.deepEqual(sens.autres[10], { definition: "Sens 12.", exemple: "Exemple 12" });
  assert.equal(sens.autres[11].definition, "Emploi régional.");
  const b = bluffRiche(e, () => 0.3);
  assert.equal(b.options[b.bonne], "Sens 1.");
  assert.equal(sensDuMot({ definition: "1. Un. 2. Deux." }).autres[0].definition, "Deux.");
});

test("Un nombre terminant une définition ne masque pas les sens suivants", () => {
  const fiche = { definition: "1. Support. 2. Élément de numéro atomique 78. 3. Métal.", exemples: ["A", "B", "C"] };
  const sens = sensDuMot(fiche);
  assert.equal(sens.principal, "Support.");
  assert.deepEqual(sens.autres, [
    { definition: "Élément de numéro atomique 78.", exemple: "B" },
    { definition: "Métal.", exemple: "C" },
  ]);
});

const mot = "moucheron";
const riche = JSON.parse(readFileSync(new URL("../contenu/riches/lot-152.json", import.meta.url))).find(e => e.mot === mot);
const jour = "2026-12-16";

class Element {
  enfants = [];
  style = {};
  classList = { add() {} };
  append(...items) { this.enfants.push(...items); }
  replaceChildren(...items) { this.enfants = items; }
  addEventListener(type, fn) { this[type] = fn; }
  toString() { return this.enfants.join(" "); }
}

test("Les autres sens apparaissent dans l’Herbier et seulement après le choix dans le rituel", t => {
  const { Node, document } = globalThis;
  t.after(() => Object.assign(globalThis, { Node, document }));
  globalThis.Node = Element;
  globalThis.document = { createElement: () => new Element() };
  const app = {
    donnees: { richesParMot: new Map([[mot, riche]]), index: { parMot: new Map() } },
    aujourdhui: () => jour, maj() {},
    etat: { cartes: { [mot]: { niveau: "bronze", du: jour } } },
  };
  assert.match(String(fiche(app, { mot })), /mèche/);
  const longue = JSON.parse(readFileSync(new URL("../contenu/riches/lot-173.json", import.meta.url))).find(e => e.mot === "prendre");
  app.donnees.richesParMot.set(longue.mot, longue);
  app.etat.cartes[longue.mot] = app.etat.cartes[mot];
  assert.ok(sensDuMot(longue).nombre >= 23);
  const dernier = longue.exemples.at(-1);
  const page = String(fiche(app, { mot: longue.mot }));
  for (const exemple of longue.exemples) assert.ok(page.includes(exemple), exemple);
  for (const type of ["bluff", "motjuste", "rappel"]) {
    app.etat.rituel = { jour, formule: 2, index: 0, etapes: [{ type, mot: longue.mot }, { type, mot }] };
    const resultat = dessiner(app);
    assert.ok(!String(resultat).includes(dernier));
    resultat.enfants.find(e => e.className === "options").enfants[0].click();
    assert.ok(String(resultat).includes(dernier));
    app.etat.rituel = { jour, formule: 2, index: 0, etapes: [{ type, mot }, { type, mot }] };
    for (let i = 0; i < 3; i++) {
      const ecran = dessiner(app);
      assert.doesNotMatch(String(ecran), /mèche/);
      ecran.enfants.find(e => e.className === "options").enfants[i].click();
      assert.match(String(ecran), /Autre sens.*mèche/);
    }
  }
});
