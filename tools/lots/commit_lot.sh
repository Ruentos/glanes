# usage : bash tools/lots/commit_lot.sh N   (depuis la racine du dépôt)
# Copie brouillons/lotN.json dans contenu/riches/lot-0N.json, construit, teste, monte le cache et commite.
set -e
N=$1
cd "$(dirname "$0")/../.."
P=$(printf "%03d" "$N")
cp brouillons/lot$N.json contenu/riches/lot-$P.json
PYTHONIOENCODING=utf-8 python tools/build_riches.py
python -m unittest discover tools/tests 2>&1 | tail -1
npm test 2>&1 | grep -E "^ℹ fail 0" >/dev/null || { echo "TESTS JS KO"; exit 1; }
V=$(grep -o 'glanes-v[0-9]*' sw.js | head -1 | sed 's/glanes-v//'); sed -i "s/glanes-v$V\"/glanes-v$((V+1))\"/" sw.js
INFO=$(PYTHONIOENCODING=utf-8 python -c "import json;a=json.load(open('contenu/riches/lot-$P.json',encoding='utf-8'));print('%d mots riches (%s → %s)'%(len(a),a[0]['mot'],a[-1]['mot']))")
git add contenu/riches data/riches.json sw.js
git commit -qm "contenu: lot $N, $INFO"
git log --oneline | head -1; grep -o 'glanes-v[0-9]*' sw.js | head -1
