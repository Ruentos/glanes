import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from import_lexique import garder  # noqa: E402

FIX = Path(__file__).parent / "fixtures" / "mini.jsonl"
ENTREES = {d["word"]: d for d in map(json.loads, FIX.read_text(encoding="utf-8").splitlines())}


class TestGarder(unittest.TestCase):
    def test_garde_mot_long(self):
        r = garder(ENTREES["dithyrambique"])
        self.assertIsNotNone(r)
        self.assertEqual(r[0], "dithyrambique")
        self.assertEqual(r[1], "adj")

    def test_nature_traduite(self):
        self.assertEqual(garder(ENTREES["vergogne"])[1], "nom")
        self.assertEqual(garder(ENTREES["palabrer"])[1], "verbe")
        self.assertEqual(garder(ENTREES["naguère"])[1], "adv")
        self.assertIsNone(garder(ENTREES["Paris"]))

    def test_rejette_forme_flechie(self):
        self.assertIsNone(garder(ENTREES["chats"]))

    def test_rejette_vulgaire(self):
        self.assertIsNone(garder(ENTREES["putain"]))

    def test_rejette_locution(self):
        self.assertIsNone(garder(ENTREES["pomme de terre"]))

    def test_accepte_trait_union(self):
        self.assertIsNotNone(garder(ENTREES["va-et-vient"]))

    def test_zipf_minimum(self):
        self.assertIsNone(garder(ENTREES["zorglubique"]))

    def test_garde_sens_vieilli(self):
        d = {"word": "vergogne", "pos": "noun", "lang_code": "fr",
             "senses": [{"glosses": ["Retenue, pudeur, modestie, honte."], "tags": ["dated", "literary"]}]}
        self.assertIsNotNone(garder(d))

    def test_rejette_sens_archaique(self):
        d = {"word": "vergogne", "pos": "noun", "lang_code": "fr",
             "senses": [{"glosses": ["Honte."], "tags": ["archaic"]}]}
        self.assertIsNone(garder(d))

    def test_definition_terminee_par_point(self):
        r = garder(ENTREES["vergogne"])
        self.assertEqual(r[3], "Honte, pudeur.")
        self.assertIsInstance(r[2], float)


if __name__ == "__main__":
    unittest.main()
