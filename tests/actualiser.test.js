import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// Page de secours : forcer la mise à jour d'un téléphone resté sur une ancienne version, sans toucher à la progression.
async function ouvrir({ enLigne }) {
  const page = readFileSync(new URL("../actualiser.html", import.meta.url), "utf8");
  const script = page.match(/<script>([\s\S]*?)<\/script>/)[1];
  const vu = { supprimes: [], desinstalle: false, destination: null, message: { textContent: "" }, attente: null };
  const interdit = new Proxy({}, { get: () => { throw new Error("la progression ne doit pas être touchée"); } });
  runInNewContext(script, {
    localStorage: interdit,
    navigator: { onLine: enLigne, serviceWorker: { getRegistration: async () => ({ unregister: async () => { vu.desinstalle = true; } }) } },
    caches: { keys: async () => ["glanes-v640", "glanes-donnees-abc", "angloword-v1"], delete: async k => { vu.supprimes.push(k); } },
    location: { replace: u => { vu.destination = u; } },
    document: { getElementById: () => vu.message },
  });
  await new Promise(s => setTimeout(s, 20));
  return vu;
}

test("retire l'ancienne copie de Glanes seulement, puis rouvre l'application", async () => {
  const vu = await ouvrir({ enLigne: true });
  assert.deepEqual(vu.supprimes, ["glanes-v640", "glanes-donnees-abc"]);
  assert.equal(vu.desinstalle, true);
  assert.equal(vu.destination, "./");
});
test("hors connexion : rien n'est retiré", async () => {
  const vu = await ouvrir({ enLigne: false });
  assert.deepEqual(vu.supprimes, []);
  assert.equal(vu.desinstalle, false);
  assert.equal(vu.destination, null);
  assert.match(vu.message.textContent, /connexion/);
});
