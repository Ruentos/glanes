import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createHash } from "node:crypto";

// Les caches sont partagés par toutes les apps de la même adresse (ruentos.github.io).
test("l'activation supprime les anciens caches de Glanes, pas ceux des autres apps", async () => {
  const code = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  const version = code.match(/VERSION = "([^"]+)"/)[1];
  const donnees = code.match(/DONNEES = "([^"]+)"/)?.[1];
  const cles = ["glanes-v1", version, donnees, "glanes-donnees-ancien", "angloword-v1"], supprimes = [], ecouteurs = {};
  runInNewContext(code, {
    self: { addEventListener: (nom, f) => { ecouteurs[nom] = f; }, clients: { claim: async () => {} } },
    caches: { keys: async () => cles, delete: async k => { supprimes.push(k); } },
  });
  let fin;
  ecouteurs.activate({ waitUntil: p => { fin = p; } });
  await fin;
  assert.deepEqual(supprimes, ["glanes-v1", "glanes-donnees-ancien"]);
});

// Les données pèsent lourd : elles ont leur propre cache, retéléchargé seulement si elles changent.
const code = () => readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const nomDonnees = () => code().match(/DONNEES = "([^"]+)"/)?.[1];
const FICHIERS_DONNEES = ["data/lexique.tsv", "data/riches.json", "data/sources-10k.txt", "data/sources-20k.txt"];

test("le nom du cache de données suit leur contenu", () => {
  const h = createHash("sha256");
  for (const f of FICHIERS_DONNEES) h.update(readFileSync(new URL("../" + f, import.meta.url)));
  assert.equal(nomDonnees(), `glanes-donnees-${h.digest("hex").slice(0, 8)}`);
});

async function installer(dejaLa) {
  const ajoutes = [], ecouteurs = {};
  const cache = nom => ({
    match: async f => (dejaLa && nom === nomDonnees() ? { f } : undefined),
    add: async r => { ajoutes.push(r); },
    addAll: async l => { ajoutes.push(...l); },
  });
  runInNewContext(code(), {
    self: { addEventListener: (n, f) => { ecouteurs[n] = f; }, skipWaiting: async () => {} },
    caches: { open: async nom => cache(nom) },
    Request: class { constructor(url, o) { this.url = url; this.cache = o?.cache; } },
  });
  let fin;
  ecouteurs.install({ waitUntil: p => { fin = p; } });
  await fin;
  return ajoutes;
}

test("une mise à jour du code ne retélécharge pas les données déjà en cache", async () => {
  const urls = (await installer(true)).map(r => r.url);
  assert.ok(urls.includes("js/app.js"));
  assert.ok(!urls.some(u => u.startsWith("data/")));
});

test("première installation : tout est pris sur le serveur, sans le cache du navigateur", async () => {
  const ajoutes = await installer(false);
  for (const f of FICHIERS_DONNEES) assert.ok(ajoutes.some(r => r.url === f), f);
  assert.ok(ajoutes.every(r => r.cache === "reload"));
});
