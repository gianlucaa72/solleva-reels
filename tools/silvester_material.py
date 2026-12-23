"""Freisteller fürs ganze Silvester-Reel aufbereiten → assets/silvester/foto/ + src/reels/silvester/material.json
Aufruf: python3 -I tools/silvester_material.py"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
R = Path(__file__).resolve().parent.parent; O = R / "assets/silvester/objekte"; Z = R / "assets/silvester/foto"
def kante(im):
    a = np.asarray(im.convert("RGBA")).astype(np.float32); a[..., 3] = np.clip((a[..., 3] / 255 - .42) / .5, 0, 1) * 255
    return Image.fromarray(a.astype(np.uint8), "RGBA")
def zu(im): return im.crop(im.getchannel("A").point(lambda v: 255 * (v > 60)).getbbox())
def hoch(im, h): return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
def spar(im, n, q=92): im.save(Z / f"{n}.webp", quality=q, method=5); print(n, im.size); return list(im.size)
M = {}
im = kante(Image.open(O / "menschen-oben.png")); w, h = im.width / 4, im.height / 2
M["menschen"] = []
for i in range(8):
    c = zu(im.crop((int(i % 4 * w), int(i // 4 * h), int((i % 4 + 1) * w), int((i // 4 + 1) * h))))
    M["menschen"].append(spar(hoch(c, 230), f"mensch-{i}", 88))
M["stufe"] = spar(hoch(zu(kante(Image.open(O / "du-stufe.png"))), 1100), "du-stufe")
M["waage"] = spar(hoch(zu(kante(Image.open(O / "zeigerwaage.png"))), 830), "zeigerwaage")
M["hand"] = spar(zu(kante(Image.open(O / "hand-drueckt.png"))), "hand-drueckt")
# Matterhorn auf 1080 breit, Gratlinie messen, Treppenstufen daraus ableiten (Streifen nur senkrecht verschoben)
b = zu(kante(Image.open(O / "matterhorn.png"))); b = b.resize((1080, round(b.height * 1080 / b.width)), Image.LANCZOS)
M["berg"] = spar(b, "matterhorn")
a = np.asarray(b)[..., 3] > 128; grat = np.argmax(a, 0); M["gipfel"] = [int(np.argmin(grat)), int(grat.min())]
M["grat"] = [int(np.sort(grat[60 + i * 160:60 + (i + 1) * 160])[-3]) for i in range(6)]  # tiefster Gratpunkt pro Streifen
# Schaukel: Ketten nach oben verlängern (eine Kettenperiode wiederholen)
s = kante(Image.open(O / "schaukel.png")); al = np.asarray(s)[..., 3].astype(float)
prof = al[:900].sum(1); prof -= prof.mean(); ak = [float((prof[:-k] * prof[k:]).mean()) for k in range(40, 200)]; P = 40 + int(np.argmax(ak)); k = 1 + 1700 // P
gross = Image.new("RGBA", (s.width, s.height + k * P))
for j in range(k): gross.paste(s.crop((0, 0, s.width, P)), (0, j * P))
gross.paste(s, (0, k * P)); bb = gross.getchannel("A").point(lambda v: 255 * (v > 60)).getbbox(); gross = gross.crop((bb[0], 0, bb[2], bb[3]))
f = 440 / gross.width; gross = gross.resize((440, round(gross.height * f)), Image.LANCZOS); M["schaukel"] = spar(gross, "schaukel"); print("Kettenperiode", P)
sitz = np.asarray(gross)[..., 3] > 128; M["sitzOben"] = int(np.argmax(sitz.mean(1) > .8)); 
json.dump(M, open(R / "src/reels/silvester/material.json", "w"), indent=1); print(M)
