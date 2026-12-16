import copy
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build_riches import construire, valider  # noqa: E402

OK = json.loads((Path(__file__).parent / "fixtures" / "riche_ok.json").read_text(encoding="utf-8"))


def variante(**changes):
    e = copy.deepcopy(OK)
    e.update(changes)
    return e


def erreurs_sur(e, champ):
    return [x for x in valider(e) if champ in x]


class TestValider(unittest.TestCase):
    def test_autres_sens(self):
        self.assertFalse(valider(variante(autresSens=["En musique, une suite de notes."])))
        for invalide in ([], "", [" "], [1], ["Sens", "sens."], [OK["definition"]], [OK["bluffs"][0]]):
            self.assertTrue(erreurs_sur(variante(autresSens=invalide), "autresSens"))

    def test_entree_valide(self):
        self.assertEqual(valider(OK), [])

    def test_piege_facultatif(self):
        e = copy.deepcopy(OK)
        del e["piege"]
        self.assertEqual(valider(e), [])

    def test_champ_inconnu(self):
        self.assertTrue(erreurs_sur(variante(exemple=["x"]), "exemple"))

    def test_champ_manquant(self):
        e = copy.deepcopy(OK)
        del e["etymologie"]
        self.assertTrue(erreurs_sur(e, "etymologie"))

    def test_bluffs_exactement_deux(self):
        self.assertTrue(erreurs_sur(variante(bluffs=["seul"]), "bluffs"))

    def test_exemples_sans_plafond(self):
        self.assertTrue(erreurs_sur(variante(exemples=["un"]), "exemples"))
        self.assertFalse(erreurs_sur(variante(exemples=list("abcdefghijkl")), "exemples"))

    def test_voisins_2_a_4(self):
        self.assertTrue(erreurs_sur(variante(voisins=[{"mot": "las", "nuance": "x"}]), "voisins"))

    def test_voisin_mal_forme(self):
        self.assertTrue(erreurs_sur(variante(voisins=[{"mot": "las"}, {"mot": "a", "nuance": "b"}]), "voisins"))

    def test_trous_1_a_2(self):
        self.assertTrue(erreurs_sur(variante(trous=[]), "trous"))

    def test_defi_exemples_2_a_3(self):
        self.assertTrue(erreurs_sur(variante(defi={"consigne": "c", "exemples": ["un"]}), "defi"))

    def test_trou_une_accolade(self):
        t = copy.deepcopy(OK["trous"][0])
        t["phrase"] = "Il était très fatigué."
        self.assertTrue(erreurs_sur(variante(trous=[t]), "trous"))
        t["phrase"] = "Il {était} très {fatigué}."
        self.assertTrue(erreurs_sur(variante(trous=[t]), "trous"))

    def test_reponse_dans_options(self):
        t = copy.deepcopy(OK["trous"][0])
        t["reponse"] = "éreinté"
        self.assertTrue(erreurs_sur(variante(trous=[t]), "trous"))

    def test_options_distinctes(self):
        t = copy.deepcopy(OK["trous"][0])
        t["options"] = ["fourbu", "las", "las"]
        self.assertTrue(erreurs_sur(variante(trous=[t]), "trous"))

    def test_options_3_a_4(self):
        t = copy.deepcopy(OK["trous"][0])
        t["options"] = ["fourbu", "las"]
        self.assertTrue(erreurs_sur(variante(trous=[t]), "trous"))

    def test_registre_connu(self):
        self.assertTrue(erreurs_sur(variante(registre="chic"), "registre"))

    def test_registre_vulgaire_admis(self):
        self.assertFalse(erreurs_sur(variante(registre="vulgaire"), "registre"))

    def test_bluff_different_definition(self):
        self.assertTrue(erreurs_sur(variante(bluffs=[OK["definition"].upper(), "autre"]), "bluffs"))

    def test_texte_vide(self):
        self.assertTrue(erreurs_sur(variante(definition="  "), "definition"))


class TestConstruire(unittest.TestCase):
    def ecrire(self, dossier, nom, entrees):
        (dossier / nom).write_text(json.dumps(entrees, ensure_ascii=False), encoding="utf-8")

    def test_construire_ecrit_json(self):
        with tempfile.TemporaryDirectory() as t:
            d = Path(t)
            self.ecrire(d, "lot-001.json", [OK])
            self.ecrire(d, "lot-002.json", [variante(mot="harassé")])
            sortie = d / "riches.json"
            self.assertEqual(construire(d, sortie), 2)
            relu = json.loads(sortie.read_text(encoding="utf-8"))
            self.assertEqual([e["mot"] for e in relu], ["fourbu", "harassé"])

    def test_doublon_entre_lots(self):
        with tempfile.TemporaryDirectory() as t:
            d = Path(t)
            self.ecrire(d, "lot-001.json", [OK])
            self.ecrire(d, "lot-002.json", [OK])
            with self.assertRaises(ValueError) as ctx:
                construire(d, d / "riches.json")
            self.assertIn("fourbu", str(ctx.exception))

    def test_erreurs_listees_avec_fichier(self):
        with tempfile.TemporaryDirectory() as t:
            d = Path(t)
            self.ecrire(d, "lot-001.json", [variante(bluffs=["x"])])
            with self.assertRaises(ValueError) as ctx:
                construire(d, d / "riches.json")
            self.assertIn("lot-001.json", str(ctx.exception))
            self.assertFalse((d / "riches.json").exists())


if __name__ == "__main__":
    unittest.main()
