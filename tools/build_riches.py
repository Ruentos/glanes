"""Valide les lots de mots riches (contenu/riches/lot-*.json) et écrit data/riches.json.

Usage :  python tools/build_riches.py
"""
import json
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
REGISTRES = {"courant", "soutenu", "littéraire", "familier", "vulgaire"}
OBLIGATOIRES = {"mot", "nature", "registre", "definition", "etymologie", "exemples", "bluffs",
                "voisins", "trous", "defi"}
CHAMPS = OBLIGATOIRES | {"piege", "autresSens"}


def _texte(x):
    return isinstance(x, str) and x.strip() != ""


def _liste_textes(x, mini, maxi):
    return isinstance(x, list) and mini <= len(x) <= maxi and all(_texte(s) for s in x)


def valider(e):
    """Renvoie la liste des erreurs de l'entrée (vide si elle est bonne)."""
    if not isinstance(e, dict):
        return ["entrée : doit être un objet"]
    err = []
    for c in sorted(set(e) - CHAMPS):
        err.append(f"{c} : champ inconnu")
    for c in sorted(OBLIGATOIRES - set(e)):
        err.append(f"{c} : champ manquant")
    for c in ("mot", "nature", "definition", "etymologie"):
        if c in e and not _texte(e[c]):
            err.append(f"{c} : texte vide ou absent")
    if "autresSens" in e:
        sens = e["autresSens"]
        if not isinstance(sens, list) or not sens or not all(map(_texte, sens)):
            err.append("autresSens : liste non vide de textes attendue")
        else:
            normaliser = lambda s: str(s).strip().rstrip(".").casefold()
            exclus = {normaliser(e.get("definition"))}
            if isinstance(e.get("bluffs"), list):
                exclus.update(map(normaliser, e["bluffs"]))
            for s in map(normaliser, sens):
                if s in exclus:
                    err.append("autresSens : doublon ou réponse du bluff")
                exclus.add(s)
    if "piege" in e and not _texte(e["piege"]):
        err.append("piege : texte vide")
    if "registre" in e and e["registre"] not in REGISTRES:
        err.append(f"registre : doit être parmi {sorted(REGISTRES)}")
    if "exemples" in e:
        exemples = e["exemples"]
        if not isinstance(exemples, list) or len(exemples) < 2 or not all(map(_texte, exemples)):
            err.append("exemples : au moins deux phrases non vides")
    if "bluffs" in e:
        if not _liste_textes(e["bluffs"], 2, 2):
            err.append("bluffs : exactement 2 fausses définitions")
        else:
            vraie = str(e.get("definition", "")).strip().lower()
            b = [s.strip().lower() for s in e["bluffs"]]
            if vraie in b or b[0] == b[1]:
                err.append("bluffs : doivent différer entre eux et de la définition")
    if "voisins" in e:
        v = e["voisins"]
        if not (isinstance(v, list) and 2 <= len(v) <= 4
                and all(isinstance(x, dict) and set(x) == {"mot", "nuance"}
                        and _texte(x["mot"]) and _texte(x["nuance"]) for x in v)):
            err.append("voisins : 2 à 4 objets {mot, nuance}")
    if "trous" in e:
        t = e["trous"]
        if not (isinstance(t, list) and 1 <= len(t) <= 2):
            err.append("trous : 1 à 2 phrases à trou")
        else:
            for i, x in enumerate(t):
                err += [f"trous[{i}] : {m}" for m in _erreurs_trou(x)]
    if "defi" in e:
        d = e["defi"]
        if not (isinstance(d, dict) and set(d) == {"consigne", "exemples"}
                and _texte(d["consigne"]) and _liste_textes(d["exemples"], 2, 3)):
            err.append("defi : {consigne, exemples (2 à 3)}")
    return err


def _erreurs_trou(x):
    if not (isinstance(x, dict) and set(x) == {"phrase", "options", "reponse", "explication"}):
        return ["doit avoir exactement phrase, options, reponse, explication"]
    m = []
    if not _texte(x["phrase"]) or len(re.findall(r"\{[^{}]+\}", x["phrase"])) != 1 \
            or x["phrase"].count("{") != 1:
        m.append("la phrase doit contenir une seule {expression plate}")
    if not _liste_textes(x["options"], 3, 4):
        m.append("3 à 4 options")
    elif len({o.strip().lower() for o in x["options"]}) != len(x["options"]):
        m.append("options en double")
    elif x["reponse"] not in x["options"]:
        m.append("la réponse doit faire partie des options")
    if not _texte(x["explication"]):
        m.append("explication vide")
    return m


def construire(dossier, sortie):
    """Valide tous les lots du dossier (ordre des noms) et écrit la sortie. Lève ValueError si erreur."""
    dossier, sortie = Path(dossier), Path(sortie)
    entrees, erreurs, vus = [], [], {}
    for f in sorted(dossier.glob("lot-*.json")):
        try:
            lot = json.loads(f.read_text(encoding="utf-8"))
        except json.JSONDecodeError as ex:
            erreurs.append(f"{f.name} : JSON invalide ({ex})")
            continue
        if not isinstance(lot, list):
            erreurs.append(f"{f.name} : doit contenir un tableau")
            continue
        for i, e in enumerate(lot):
            nom = e.get("mot", f"#{i}") if isinstance(e, dict) else f"#{i}"
            erreurs += [f"{f.name} · {nom} · {m}" for m in valider(e)]
            if isinstance(e, dict) and _texte(e.get("mot")):
                k = e["mot"].strip().lower()
                if k in vus:
                    erreurs.append(f"{f.name} · {nom} · doublon (déjà dans {vus[k]})")
                vus[k] = f.name
            entrees.append(e)
    if erreurs:
        raise ValueError(f"{len(erreurs)} erreur(s) :\n" + "\n".join(erreurs))
    sortie.parent.mkdir(parents=True, exist_ok=True)
    sortie.write_text(json.dumps(entrees, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    return len(entrees)


if __name__ == "__main__":
    try:
        n = construire(RACINE / "contenu" / "riches", RACINE / "data" / "riches.json")
    except ValueError as ex:
        print(ex)
        sys.exit(1)
    print(f"{n} entrées écrites dans data/riches.json")
