"""Consulte le Dictionnaire de l'Académie française (9e éd.) : python tools/lots/academie.py mot [mot...]
Affiche l'adresse de l'article et son texte (tous les sens). Sert à contrôler définitions et étymologies."""
import html, json, re, sys, urllib.parse, urllib.request

BASE = "https://www.dictionnaire-academie.fr/"
UA = {"User-Agent": "Mozilla/5.0"}

def choisir(resultats, mot):
    """Références des articles (9e ou 10e éd.) dont l'entrée est exactement le mot, homonymes compris."""
    refs = []
    for r in resultats:
        entree = re.split(r",| \(", r.get("label", ""))[0].strip().casefold()
        m = re.search(r"article/((?:A9|B0)\w+)", r.get("url", ""))
        if m and entree == mot.strip().casefold():
            refs.append(m.group(1))
    return refs

def chercher(mot):
    data = urllib.parse.urlencode({"term": mot, "options": 1}).encode()
    req = urllib.request.Request(BASE + "search", data, {**UA, "X-Requested-With": "XMLHttpRequest", "Accept": "application/json"})
    return json.load(urllib.request.urlopen(req, timeout=20)).get("result", [])

def texte(ref):
    h = urllib.request.urlopen(urllib.request.Request(BASE + "article/" + ref, headers=UA), timeout=20).read().decode("utf-8", "replace")
    h = re.sub(r"(?s)<(script|style|nav|header|footer)\b.*?</\1>", " ", h)
    i = h.find("<h1>")
    j = h.find('class="blocVersion', i)
    h = h[i:j if j > i else None]
    h = re.sub(r'</?(span class="s_(Entree|cat|sensNum)[^>]*|h2[^>]*|p|div|li|br)\b[^>]*>', " ", h)
    t = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", h)))
    return t.strip()

if __name__ == "__main__":
    for mot in sys.argv[1:]:
        resultats = chercher(mot)
        refs = choisir(resultats, mot)
        if not refs:
            proches = ", ".join(r.get("label", "") for r in resultats[:6])
            print(f"## {mot} : introuvable" + (f" (entrées proches : {proches})" if proches else "") + "\n")
            continue
        for ref in refs:
            print(f"## {mot} — {BASE}article/{ref}\n{texte(ref)[:14000]}\n")
