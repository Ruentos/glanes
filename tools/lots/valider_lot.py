# usage : python tools/lots/valider_lot.py brouillons/lotNN.json
# Vérifie le format, les doublons avec les lots existants, puis affiche chaque phrase à trou remplie (à relire).
import glob, json, re, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RACINE / "tools"))
from build_riches import valider

a = json.load(open(sys.argv[1], encoding="utf-8"))
deja = {e["mot"] for f in glob.glob(str(RACINE / "contenu/riches/lot-*.json")) for e in json.load(open(f, encoding="utf-8"))}
ok = True
mots = [e.get("mot") for e in a]
if len(set(mots)) != len(mots):
    print("DOUBLON interne"); ok = False
for e in a:
    err = valider(e)
    if err:
        print(e.get("mot"), "->", err); ok = False
    if e.get("mot") in deja:
        print(e["mot"], "-> déjà présent dans un lot existant"); ok = False
print(len(a), "entrées", "OK" if ok else "ERREURS")
for e in a:
    for t in e.get("trous", []):
        print(re.sub(r"\{[^}]+\}", t["reponse"], t["phrase"]))
