import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lots"))
import academie

BASE = "https://www.dictionnaire-academie.fr/article/"


def res(ref, label):
    return {"url": BASE + ref, "label": label}


class ChoisirTest(unittest.TestCase):
    def test_tous_les_homonymes(self):
        r = [res("A9B0382", "barbe"), res("A9B0383", "barbe"), res("A9B0388", "barber")]
        self.assertEqual(academie.choisir(r, "barbe"), ["A9B0382", "A9B0383"])

    def test_accents_respectes(self):
        r = [res("A9C5324", "cure"), res("A9C5325", "curé")]
        self.assertEqual(academie.choisir(r, "curé"), ["A9C5325"])

    def test_labels_avec_feminin_et_pronom(self):
        r = [res("A9B0389", "barbet, -ette"), res("A9A0001", "abstenir (s’)")]
        self.assertEqual(academie.choisir(r, "barbet"), ["A9B0389"])
        self.assertEqual(academie.choisir(r, "abstenir"), ["A9A0001"])

    def test_anciennes_editions_ecartees(self):
        r = [res("A7C3642", "curage"), res("B0C0001", "curage")]
        self.assertEqual(academie.choisir(r, "curage"), ["B0C0001"])


if __name__ == "__main__":
    unittest.main()
