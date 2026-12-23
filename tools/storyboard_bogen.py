"""Baut aus Storyboard-Einzelbildern einen Kontaktbogen mit Satz unter jedem Bild.
Aufruf: python3 -I tools/storyboard_bogen.py <bilder-ordner> <json> <schluessel> <ausgabe.png>"""
import json, sys, textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ordner, js, key, aus = Path(sys.argv[1]), sys.argv[2], sys.argv[3], sys.argv[4]
daten = json.load(open(js, encoding="utf-8"))[key]
bilder = sorted([*ordner.glob("element-*.png"), *ordner.glob("element-*.jpeg")], key=lambda p: int(p.stem.split("-")[1]))
TW, TH, SP, CAP, KOPF, RAND = 360, 640, 5, 150, 150, 30
notizen = daten.get("notizen", [])  # optional: Bewegung/Wechsel unter dem Satz
if notizen: CAP = 215
n = len(bilder)
spalten = min(n, SP)
reihen = (n + spalten - 1) // spalten
W = RAND * 2 + spalten * TW + (spalten - 1) * 24
H = KOPF + reihen * (TH + CAP) + RAND
bogen = Image.new("RGB", (W, H), "#0b0d28")
d = ImageDraw.Draw(bogen)
def font(gr, fett=False):
    for p in (["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"] if fett else ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]):
        try: return ImageFont.truetype(p, gr)
        except OSError: pass
    return ImageFont.load_default()
d.text((RAND, 30), daten["titel"], font=font(52, True), fill="#F6F5FC")
d.text((RAND, 98), daten["unter"], font=font(24), fill="#A98BFF")
for i, p in enumerate(bilder):
    r, s = divmod(i, spalten)
    x = RAND + s * (TW + 24)
    y = KOPF + r * (TH + CAP)
    bogen.paste(Image.open(p).convert("RGB").resize((TW, TH), Image.LANCZOS), (x, y))
    satz = daten["saetze"][i] if i < len(daten["saetze"]) else ""
    d.text((x, y + TH + 10), f"{i + 1}", font=font(26, True), fill="#F2C46D")
    for j, z in enumerate(textwrap.wrap(satz, 27)[:4]):
        d.text((x + 44, y + TH + 12 + j * 30), z, font=font(22), fill="#F6F5FC")
    for j, z in enumerate(textwrap.wrap(notizen[i], 32)[:2] if i < len(notizen) else []):
        d.text((x + 44, y + TH + 134 + j * 25), z, font=font(18), fill="#A98BFF")
bogen.save(aus)
print(aus, bogen.size)
