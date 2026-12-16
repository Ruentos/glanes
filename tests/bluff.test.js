import { test } from "node:test";
import assert from "node:assert/strict";
import { creerRng, melanger, indexerLexique, bluffRiche, bluffSimple, motJuste, indiceSepare } from "../js/logique/bluff.js";

const RICHE = {
  mot: "fourbu", definition: "Épuisé de fatigue.", bluffs: ["Frotté jusqu'à briller.", "Rusé et trompeur."],
  trous: [
    { phrase: "Après la rando il était {très fatigué}.", options: ["fourbu", "las", "repu"], reponse: "fourbu", explication: "e1" },
    { phrase: "{Crevé}, il dormit.", options: ["Las", "Fourbu", "Repu", "Ivre"], reponse: "Fourbu", explication: "e2" },
  ],
};

function lexique() {
  const l = [];
  for (let i = 0; i < 10; i++) l.push({ mot: `nom${i}`, nature: "nom", zipf: 3, definition: `Définition du nom numéro ${i}.` });
  for (let i = 0; i < 10; i++) l.push({ mot: `adj${i}`, nature: "adj", zipf: 3, definition: `Qualité adjectivale numéro ${i}.` });
  return l;
}

test("creerRng est reproductible et dans [0,1)", () => {
  const a = creerRng(42), b = creerRng(42);
  const sa = [a(), a(), a()], sb = [b(), b(), b()];
  assert.deepEqual(sa, sb);
  assert.ok(sa.every(x => x >= 0 && x < 1));
  assert.notDeepEqual(sa, [creerRng(7)(), 0, 0]);
});
test("melanger garde les éléments sans modifier l'original", () => {
  const t = [1, 2, 3, 4, 5];
  const m = melanger(t, creerRng(1));
  assert.deepEqual([...m].sort(), [1, 2, 3, 4, 5]);
  assert.deepEqual(t, [1, 2, 3, 4, 5]);
});
test("indexerLexique", () => {
  const ix = indexerLexique(lexique());
  assert.equal(ix.tous.length, 20);
  assert.equal(ix.parNature.get("adj").length, 10);
  assert.equal(ix.parMot.get("nom3").nature, "nom");
});
test("bluffRiche", () => {
  const b = bluffRiche(RICHE, creerRng(3));
  assert.equal(b.mot, "fourbu");
  assert.equal(b.options.length, 3);
  assert.equal(b.options[b.bonne], RICHE.definition);
  assert.deepEqual([...b.options].sort(), [RICHE.definition, ...RICHE.bluffs].sort());
});
test("bluffSimple prend des leurres de même nature", () => {
  const lx = lexique(), ix = indexerLexique(lx);
  for (let g = 0; g < 20; g++) {
    const b = bluffSimple(lx[2], ix, creerRng(g));
    assert.equal(new Set(b.options).size, 3);
    assert.equal(b.options[b.bonne], lx[2].definition);
    b.options.forEach((o, i) => { if (i !== b.bonne) assert.match(o, /^Définition du nom/); });
  }
});
test("leurres du Bluff simple toujours 3 options distinctes", () => {
  const lx = [
    { mot: "a", nature: "nom", zipf: 3, definition: "Un." },
    { mot: "b", nature: "nom", zipf: 3, definition: "Une définition beaucoup beaucoup plus longue que l'autre." },
    { mot: "c", nature: "adj", zipf: 3, definition: "Trois." },
    { mot: "d", nature: "adj", zipf: 3, definition: "Quatre." },
    { mot: "e", nature: "adj", zipf: 3, definition: "Cinq." },
  ];
  const ix = indexerLexique(lx);
  for (let g = 0; g < 20; g++) {
    const b = bluffSimple(lx[0], ix, creerRng(g));
    assert.equal(new Set(b.options).size, 3);
    assert.equal(b.options.filter(o => o === "Un.").length, 1);
    assert.equal(b.options[b.bonne], "Un.");
  }
});
test("une définition identique n'est jamais prise comme leurre", () => {
  const lx = lexique();
  lx.push({ mot: "jumeau", nature: "nom", zipf: 3, definition: lx[0].definition });
  const ix = indexerLexique(lx);
  for (let g = 0; g < 30; g++) {
    const b = bluffSimple(lx[0], ix, creerRng(g));
    assert.equal(b.options.filter(o => o === lx[0].definition).length, 1);
  }
});
test("une définition complète sert d’indice séparé", () => {
  assert.equal(indiceSepare(RICHE), false);
  assert.equal(indiceSepare({ ...RICHE, trous: [{ phrase: "Il est {épuisé de fatigue}." }] }), true);
});

test("motJuste découpe la phrase", () => {
  const m = motJuste(RICHE, 0, creerRng(1));
  assert.equal(m.avant, "Après la rando il était ");
  assert.equal(m.plat, "très fatigué");
  assert.equal(m.apres, ".");
  assert.equal(m.options[m.bonne], "fourbu");
  assert.equal(m.explication, "e1");
  assert.equal(m.options.length, 3);
});
test("motJuste utilise le n-ième trou", () => {
  const m = motJuste(RICHE, 1, creerRng(1));
  assert.equal(m.avant, ""); assert.equal(m.plat, "Crevé"); assert.equal(m.options[m.bonne], "Fourbu");
  assert.equal(motJuste(RICHE, 2, creerRng(1)).plat, "très fatigué");
});

import { tirerMotLibre } from "../js/logique/bluff.js";

test("tirerMotLibre exclut les mots riches et préfère zipf 1.5–3.5", () => {
  const lx = [
    { mot: "laconique", nature: "adj", zipf: 2.5, definition: "d" },
    { mot: "rayon", nature: "nom", zipf: 4.8, definition: "d" },
    { mot: "jambier", nature: "nom", zipf: 2.0, definition: "d" },
  ];
  const exclus = new Set(["laconique"]);
  for (let g = 0; g < 30; g++) assert.equal(tirerMotLibre(lx, exclus, creerRng(g)).mot, "jambier");
});
test("tirerMotLibre se rabat sur n'importe quel mot non exclu", () => {
  const lx = [{ mot: "a", nature: "nom", zipf: 6, definition: "d" }, { mot: "b", nature: "nom", zipf: 2, definition: "d" }];
  assert.equal(tirerMotLibre(lx, new Set(["b"]), creerRng(1)).mot, "a");
});

import { positions, placer } from "../js/logique/bluff.js";

test("positions équilibrées et réponse conservée, y compris entre deux séries", () => {
  let prev = [];
  for (let n = 0; n < 1000; n++) {
    const p = positions(creerRng(n), prev);
    assert.deepEqual([...p].sort(), [0, 0, 1, 1, 2, 2]);
    for (const [i, x] of [...prev, ...p].entries()) {
      const t = [...prev, ...p];
      assert.ok(x !== t[i-1] || x !== t[i-2]);
      const b = placer({ options: ["a", "b", "c"], bonne: 1 }, x);
      assert.equal(b.options[x], "b");
      assert.equal(b.bonne, x);
    }
    prev = p;
  }
});
