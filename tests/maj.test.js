import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { suivreMisesAJour, VERSION_APP } from "../js/maj.js";

function faux({ controlee, accueil }) {
  const ecouteurs = {}, appels = { maj: 0, recharge: 0 };
  const sw = {
    controller: controlee ? {} : null,
    addEventListener: (n, f) => { ecouteurs[n] = f; },
    register: async () => ({ update: async () => { appels.maj++; } }),
  };
  const page = { visibilityState: "visible", addEventListener: (n, f) => { ecouteurs[n] = f; } };
  const suivi = suivreMisesAJour(sw, { page, surAccueil: () => accueil, recharger: () => appels.recharge++ });
  const visibilite = etat => { page.visibilityState = etat; ecouteurs.visibilitychange?.(); };
  return { ecouteurs, appels, suivi, visibilite };
}

test("au retour dans l'app, on cherche une nouvelle version", async () => {
  const f = faux({ controlee: true, accueil: true });
  await f.suivi;
  f.visibilite("visible");
  assert.equal(f.appels.maj, 1);
});
test("nouvelle version installée sur l'accueil : rechargement immédiat", async () => {
  const f = faux({ controlee: true, accueil: true });
  await f.suivi;
  f.ecouteurs.controllerchange();
  assert.equal(f.appels.recharge, 1);
});
test("en plein exercice : rechargement quand l'app passe à l'arrière-plan", async () => {
  const f = faux({ controlee: true, accueil: false });
  await f.suivi;
  f.ecouteurs.controllerchange();
  assert.equal(f.appels.recharge, 0);
  f.visibilite("hidden");
  assert.equal(f.appels.recharge, 1);
});
test("première installation : pas de rechargement", async () => {
  const f = faux({ controlee: false, accueil: true });
  await f.suivi;
  f.ecouteurs.controllerchange?.();
  assert.equal(f.appels.recharge, 0);
});
test("la version affichée est celle du cache", () => {
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.equal(sw.match(/VERSION = "glanes-([^"]+)"/)[1], VERSION_APP);
});
