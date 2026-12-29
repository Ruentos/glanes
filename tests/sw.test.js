import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// Les caches sont partagés par toutes les apps de la même adresse (ruentos.github.io).
test("l'activation supprime les anciens caches de Glanes, pas ceux des autres apps", async () => {
  const code = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  const version = code.match(/VERSION = "([^"]+)"/)[1];
  const cles = ["glanes-v1", version, "angloword-v1"], supprimes = [], ecouteurs = {};
  runInNewContext(code, {
    self: { addEventListener: (nom, f) => { ecouteurs[nom] = f; }, clients: { claim: async () => {} } },
    caches: { keys: async () => cles, delete: async k => { supprimes.push(k); } },
  });
  let fin;
  ecouteurs.activate({ waitUntil: p => { fin = p; } });
  await fin;
  assert.deepEqual(supprimes, ["glanes-v1"]);
});
