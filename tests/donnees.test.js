import { test } from "node:test";
import assert from "node:assert/strict";
import { parserLexique } from "../js/donnees.js";

test("parserLexique lit les 4 colonnes et ignore les lignes vides", () => {
  const l = parserLexique("vergogne\tnom\t3.05\tHonte, pudeur.\n\nfourbu\tadj\t2.1\tÉpuisé.\r\n");
  assert.deepEqual(l, [
    { mot: "vergogne", nature: "nom", zipf: 3.05, definition: "Honte, pudeur." },
    { mot: "fourbu", nature: "adj", zipf: 2.1, definition: "Épuisé." },
  ]);
});
test("parserLexique ignore les lignes incomplètes", () => assert.deepEqual(parserLexique("abc\tnom\n"), []));
