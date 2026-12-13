"""Génère les icônes de Glanes : une feuille dorée sur fond bleu nuit.  Usage : python tools/icones.py"""
from pathlib import Path
from PIL import Image, ImageDraw

FOND, OR = (27, 35, 64), (227, 184, 92)
DOSSIER = Path(__file__).resolve().parents[1] / "icons"


def icone(taille):
    s = taille * 4                                   # sur-échantillonnage pour lisser
    img = Image.new("RGB", (s, s), FOND)
    feuille = Image.new("L", (s, s), 0)
    d = ImageDraw.Draw(feuille)
    d.ellipse((s * .30, s * .14, s * .70, s * .86), fill=255)
    feuille = feuille.rotate(-35, resample=Image.BICUBIC, center=(s / 2, s / 2))
    img.paste(OR, mask=feuille)
    d = ImageDraw.Draw(img)
    w = max(2, s // 40)
    d.line((s * .30, s * .80, s * .66, s * .26), fill=FOND, width=w)      # nervure
    d.line((s * .22, s * .90, s * .34, s * .74), fill=OR, width=w * 2)    # tige
    return img.resize((taille, taille), Image.LANCZOS)


if __name__ == "__main__":
    DOSSIER.mkdir(exist_ok=True)
    for t in (180, 192, 512):
        icone(t).save(DOSSIER / f"icon-{t}.png")
    print("icônes écrites dans", DOSSIER)
