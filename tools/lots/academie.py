"""Consulte le Dictionnaire de l'Académie française (9e éd.) : python tools/lots/academie.py mot [mot...]
Affiche l'adresse de l'article et son texte (tous les sens). Sert à contrôler définitions et étymologies."""
import html, re, sys, urllib.parse, urllib.request

BASE = "https://www.dictionnaire-academie.fr/"
UA = {"User-Agent": "Mozilla/5.0"}

class _Pas(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None

def article(mot):
    data = urllib.parse.urlencode({"term": mot, "options": 1}).encode()
    op = urllib.request.build_opener(_Pas)
    try:
        op.open(urllib.request.Request(BASE + "search", data, UA), timeout=20)
        return None
    except urllib.error.HTTPError as e:
        loc = e.headers.get("Location") or ""
    m = re.search(r"article/((?:A9|B0)\w+)", loc)
    return m.group(1) if m else None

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
        ref = article(mot)
        if not ref:
            print(f"## {mot} : introuvable\n")
            continue
        print(f"## {mot} — {BASE}article/{ref}\n{texte(ref)[:14000]}\n")
