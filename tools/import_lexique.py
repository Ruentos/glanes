"""Filtre l'export Wiktionnaire de kaikki.org (JSONL, éventuellement .gz) en un lexique compact.

Sortie TSV, une ligne par mot, triée :  mot \t nature \t zipf \t définition
  nature ∈ nom, adj, verbe, adv

Adapté de Méandre (jeux de mots/tools/import_wiktionary.py), sans limite de longueur
et en conservant la nature du mot.

Usage :  python tools/import_lexique.py tools/brut/fr-extract.jsonl.gz data/lexique.tsv
"""
import gzip
import re
import sys
import unicodedata

try:
    import orjson
    loads = orjson.loads
except ImportError:  # repli plus lent
    import json
    loads = json.loads
from wordfreq import zipf_frequency

MIN_ZIPF = 1.0
NATURES = {"noun": "nom", "adj": "adj", "verb": "verbe", "adv": "adv"}
LETTRES = "a-zàâäçéèêëîïôöùûüÿœæ"
MOT = re.compile(rf"^[{LETTRES}]+(-[{LETTRES}]+)*$")
BAD_TAGS = {"form-of", "alt-of", "abbreviation", "initialism", "acronym", "obsolete", "archaic",
            "vulgar", "offensive", "derogatory", "slur", "misspelling", "nonstandard", "dated",
            "rare", "proscribed", "pronunciation-spelling", "eye-dialect", "historical", "uncommon",
            "trademark"}
BAD_RAW = {"vulgaire", "injurieux", "péjoratif", "désuet", "archaïsme", "vieilli", "très rare",
           "rare", "ethnonyme", "argot", "sexualité", "insultes", "raciste", "homophobe",
           "anglicisme informel", "néologisme", "hapax", "marque", "marque commerciale", "marque déposée"}
BAD_START = re.compile(
    r"^\W*(pluriel|féminin|masculin|participe|première|deuxième|troisième|personne|variante|"
    r"ancienne orthographe|graphie|voir|forme|singulier|alternative|"
    r"en usage|synonyme de|abréviation|nom de famille|prénom|marque)", re.I)
LANGUE = re.compile(r"^(une? )?langue .*parlée", re.I)


def cle(w):
    w = w.lower().replace("œ", "oe").replace("æ", "ae")
    return "".join(c for c in unicodedata.normalize("NFD", w) if unicodedata.category(c) != "Mn")


def nettoyer(g):
    g = re.sub(r"\^\(\[\d+\]\)", "", g)              # appels de note
    g = re.sub(r"\s+", " ", g).strip()
    g = re.sub(r"^\(\s*[^)]*\)\s*", "", g)          # étiquette « (Domaine) » en tête
    if len(g) > 230:
        g = g[:230].rsplit(" ", 1)[0].rstrip(",;:") + "…"
    return g


def garder(d):
    """Renvoie (mot, nature, zipf, définition) si l'entrée kaikki mérite d'entrer au lexique, sinon None."""
    w = d.get("word") or ""
    nature = NATURES.get(d.get("pos"))
    if not nature or not MOT.match(w) or d.get("lang_code") not in (None, "fr"):
        return None
    if BAD_TAGS & set(d.get("tags") or []):
        return None
    gloses = []
    for s in d.get("senses") or []:
        if "form_of" in s or "alt_of" in s:
            continue
        if BAD_TAGS & set(s.get("tags") or []):
            continue
        if {t.lower() for t in s.get("raw_tags") or []} & BAD_RAW:
            continue
        gl = (s.get("glosses") or [""])[-1]
        if not gl or BAD_START.search(gl) or LANGUE.search(gl) or w in gl.lower().split():
            continue
        gl = nettoyer(gl)
        if len(gl) >= 3:
            gloses.append(gl)
        if len(gloses) == 2:
            break
    if not gloses:
        return None
    z = zipf_frequency(w, "fr")
    if z < MIN_ZIPF:
        return None
    definition = gloses[0].rstrip(" .")
    if len(gloses) > 1 and len(definition) + len(gloses[1]) < 200:
        definition += " ; aussi, " + gloses[1][0].lower() + gloses[1][1:]
    if not definition.endswith(("…", ".", "!", "?")):
        definition += "."
    return (w, nature, round(float(z), 2), definition)


FEM = [("euse", "eux"), ("rice", "eur"), ("ive", "if"), ("ère", "er"), ("enne", "en"), ("onne", "on"),
       ("elle", "el"), ("ette", "et"), ("e", "")]


def est_feminin(w, nature, mots):
    """Adjectif féminin dont le masculin est déjà présent (diocésaine -> diocésain)."""
    return nature == "adj" and any(
        w.endswith(s) and (w[: -len(s)] + r) in mots and (w[: -len(s)] + r) != w for s, r in FEM)


def est_participe(w, nature, verbes):
    """Adjectif qui n'est qu'un participe (réduit, fini)."""
    if nature != "adj":
        return False
    c = []
    if w.endswith("é"): c.append(w[:-1] + "er")
    if w.endswith("i"): c.append(w + "r")
    if w.endswith("u"): c += [w[:-1] + "re", w[:-1] + "oir", w + "re"]
    if w.endswith("it"): c += [w[:-1] + "re", w[:-2] + "ire"]
    if w.endswith("is"): c += [w[:-1] + "r", w[:-2] + "ettre"]
    return any(x in verbes for x in c)


def main(src, out):
    meilleurs = {}          # mot -> (mot, nature, zipf, définition)
    noms_propres = set()
    ouvrir = gzip.open if src.endswith(".gz") else open
    n = 0
    with ouvrir(src, "rb") as f:
        for ligne in f:
            n += 1
            try:
                d = loads(ligne)
            except Exception:
                continue
            if d.get("pos") == "name":
                noms_propres.add((d.get("word") or "").lower())
            r = garder(d)
            if r and (r[0] not in meilleurs or r[2] > meilleurs[r[0]][2]):
                meilleurs[r[0]] = r
            if n % 500000 == 0:
                print(f"{n} lignes, {len(meilleurs)} mots", flush=True)
    verbes = {w for w, (_, nat, _, _) in meilleurs.items() if nat == "verbe"}
    mots = set(meilleurs)
    garde = [r for w, r in meilleurs.items()
             if w not in noms_propres and not est_participe(w, r[1], verbes) and not est_feminin(w, r[1], mots)]
    garde.sort(key=lambda r: (cle(r[0]), r[0]))
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        for w, nat, z, d in garde:
            f.write(f"{w}\t{nat}\t{z}\t{d.replace(chr(9), ' ')}\n")
    print(f"terminé : {n} lignes lues, {len(garde)} mots écrits dans {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
