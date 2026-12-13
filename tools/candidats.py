"""Liste les mots candidats à l'étage riche : zipf entre 1.7 et 3.4 (bande calibrée sur les exemples
du document de conception, de « palabrer » 1.73 à « pérenne » 3.23). Le tri fin se fait à la main.

Usage :  python tools/candidats.py   →  contenu/candidats.txt
"""
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
ZIPF_MIN, ZIPF_MAX = 1.7, 3.4


def candidats(lignes):
    garde = []
    for ligne in lignes:
        c = ligne.rstrip("\n").split("\t")
        if len(c) == 4 and c[1] in {"nom", "adj", "verbe", "adv"} and ZIPF_MIN <= float(c[2]) <= ZIPF_MAX:
            garde.append(c)
    return sorted(garde, key=lambda c: -float(c[2]))


if __name__ == "__main__":
    lignes = (RACINE / "data" / "lexique.tsv").read_text(encoding="utf-8").splitlines()
    res = candidats(lignes)
    (RACINE / "contenu" / "candidats.txt").write_text("".join("\t".join(c) + "\n" for c in res), encoding="utf-8")
    print(f"{len(res)} candidats écrits dans contenu/candidats.txt")
