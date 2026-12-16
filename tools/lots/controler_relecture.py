"""Vérifie les exercices et répartit les relectures de Glanes, sans modifier les fiches."""
import csv
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def cle(mot):
    mot = re.sub(r"^(se |s['’])", "", mot.lower()).strip()
    return mot[:-1] if len(mot) > 4 and mot.endswith(("s", "x")) else mot


def controler():
    fiches = json.loads((ROOT / "data/riches.json").read_bytes())
    index = {e["mot"]: e for e in fiches}
    assert len(index) == len(fiches)
    with (ROOT / "docs/candidats-20k.tsv").open(encoding="utf8") as f:
        candidats = list(csv.reader(f, delimiter="\t"))[1:]
    assert len(candidats) == 10000
    assert Counter(int(l[0]) for l in candidats) == {15000: 5000, 20000: 5000}
    par_lot = {}
    for palier, lot, mot, _, _ in candidats:
        assert int(palier) == (15000 if int(lot) <= 380 else 20000)
        par_lot.setdefault(int(lot), []).append(mot)
    assert set(par_lot) == set(range(255, 506))
    assert sum(len(par_lot[n]) for n in range(255, 273)) == 700
    cles = {cle(w) for w in index}
    vus = set()
    for numero, mots in par_lot.items():
        if numero >= 273:
            assert len(mots) == (20 if numero == 380 else 40), numero
        chemin = ROOT / f"contenu/riches/lot-{numero}.json"
        integre = chemin.exists()
        if integre:
            contenu = json.loads(chemin.read_bytes())
            assert mots == [e["mot"] for e in contenu], numero
            assert all(index.get(e["mot"]) == e for e in contenu), numero
        for mot in mots:
            identifiant = cle(mot)
            assert identifiant not in vus, mot
            if not integre:
                assert identifiant not in cles, mot
            vus.add(identifiant)

    with (ROOT / "docs/relecture-10k.tsv").open(encoding="utf8") as f:
        file = list(csv.reader(f, delimiter="\t"))[1:]
    file_par_mot = {row[1]: row for row in file}
    assert len(file) == len(file_par_mot)
    risques = []
    total = 0
    for n in range(132, 255):
        lot = json.loads((ROOT / f"contenu/riches/lot-{n}.json").read_bytes())
        for e in lot:
            mot = e["mot"]
            assert index[mot] == e, mot
            t = e["trous"][0]
            exemple, second = e["exemples"][:2]
            assert re.sub(r"\{[^}]+\}", t["reponse"], t["phrase"]) == exemple, mot
            assert t["options"].count(t["reponse"]) == 1, mot
            assert exemple != second, mot
            total += 1
            if mot not in file_par_mot:
                continue
            numero, _, premier, dernier = file_par_mot.pop(mot)
            assert int(numero) == n
            alertes = []
            if re.search(r"\b" + re.escape(mot) + r"\b", e["definition"], re.I):
                alertes.append("mot dans la définition")
            if e["nature"].startswith("nom") and re.search(
                r"\b(?:très|a|était|sont|est|avoir|été|plus|moins) " + re.escape(mot) + r"\b",
                exemple + " " + second, re.I
            ):
                alertes.append("emploi nominal à confirmer")
            if re.search(r"\b(?:ces|cette|cet|ce dernier|celui-ci|celle-ci)\b", e["definition"], re.I):
                alertes.append("renvoi à vérifier")
            if premier and dernier:
                alertes.append("deux exemples hors article")
            if alertes:
                risques.append((n, mot, ", ".join(alertes)))

    assert not file_par_mot
    print(total, "exercices reconstruits.", len(file), "fiches en attente.")
    print("Candidats vérifiés pour les deux paliers.", len(risques), "fiches signalées.")
    with (ROOT / "docs/alertes-10k.tsv").open("w", encoding="utf8", newline="") as f:
        writer = csv.writer(f, delimiter="\t", lineterminator="\n")
        writer.writerow(["Lot", "Mot", "Indices à examiner"])
        writer.writerows(sorted(risques, key=lambda a: (-a[2].count(","), a[2] == "deux exemples hors article", a[0])))


if __name__ == "__main__":
    controler()
