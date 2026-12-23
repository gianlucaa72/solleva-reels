"""Material für das Look-System «Solleva Editorial» (src/look/).
  papier  : Papier-Relief als Graustufen-Textur (wird im Code mit dem Grundton multipliziert)
  fotos   : Freisteller beschneiden, Kante säubern (dunkler Saum weg), als WebP nach assets/silvester/foto/
  rauch   : Rauch-Wechsel aus echtem Mixkit-Footage als Bildfolge mit Alpha (steigt von unten nach oben,
            deckt in der Mitte das ganze Bild). Bilder: assets/look/rauch-wechsel/r-NN.webp
Aufruf: python3 -I tools/look_material.py [papier] [fotos] [rauch]"""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
R = Path(__file__).resolve().parent.parent
L = R / "assets/look"; L.mkdir(parents=True, exist_ok=True)
teile = sys.argv[1:] or ["papier", "fotos", "rauch"]

if "papier" in teile:
    rng = np.random.default_rng(3); W, H = 1320, 2160
    h = np.zeros((H, W), np.float32)
    for zelle, amp in ((3, .5), (7, .8), (16, 1.0), (40, .9), (120, .8)):
        n = rng.standard_normal((H // zelle + 2, W // zelle + 2)).astype(np.float32)
        h += amp * np.asarray(Image.fromarray(n).resize((W, H), Image.BICUBIC))
    # Fasern: kurze, weiche Striche
    from PIL import ImageDraw
    f = Image.new("L", (W, H), 0); d = ImageDraw.Draw(f)
    for _ in range(5200):
        x, y, a, l = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(0, np.pi), rng.uniform(8, 34)
        d.line([(x, y), (x + l / 2 * np.cos(a), y + l / 2 * np.sin(a)), (x + l * np.cos(a + .25), y + l * np.sin(a + .25))], fill=int(rng.uniform(60, 190)), width=1)
    h += np.asarray(f.filter(ImageFilter.GaussianBlur(.8)), np.float32) / 255 * 2.2
    h = (h + np.roll(h, 1, 0) + np.roll(h, 1, 1) + np.roll(h, (1, 1), (0, 1))) / 4
    gy, gx = np.gradient(h)
    licht = 1 + .085 * (gx + gy) / (gx + gy).std() * .24  # Licht von oben links
    wolke = np.asarray(Image.fromarray(rng.standard_normal((9, 6)).astype(np.float32)).resize((W, H), Image.BICUBIC))
    t = (licht * (1 + .008 * wolke) + rng.normal(0, .006, (H, W))) * .982
    Image.fromarray((t.clip(0, 1) * 255).astype(np.uint8), "L").save(L / "papier.jpg", quality=90)

if "fotos" in teile:
    Z = R / "assets/silvester/foto"; Z.mkdir(exist_ok=True)
    for n, hoehe in (("du-vorne", 1900), ("partyhut", 760), ("forscher-doku", 1154), ("laufschuhe", 752), ("wecker-kaffee-v2", 910)):
        im = Image.open(R / f"assets/silvester/objekte/{n}.png").convert("RGBA")
        a = im.getchannel("A"); bb = a.point(lambda v: 255 * (v > 40)).getbbox()
        im = im.crop((max(0, bb[0] - 4), max(0, bb[1] - 4), min(im.width, bb[2] + 4), min(im.height, bb[3] + 4)))
        arr = np.asarray(im).astype(np.float32)
        al = arr[..., 3] / 255
        if n != "wecker-kaffee-v2":  # Dampf darf halbtransparent bleiben
            al = np.clip((al - .42) / .5, 0, 1)
        im = Image.fromarray(np.dstack([arr[..., :3], al * 255]).astype(np.uint8), "RGBA")
        im = im.resize((round(im.width * hoehe / im.height), hoehe), Image.LANCZOS)
        im.save(Z / f"{n}.webp", quality=93, method=5); print(n, im.size)

if "rauch" in teile:
    N, w, h = 38, 540, 960; EIN, AUS = 14, 24  # Frames: rein, voll gedeckt, raus
    def lade(datei, ss, tempo, vf):
        p = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(ss), "-i", str(R / "assets/footage/rauch" / datei), "-vf", f"setpts=PTS/{tempo},fps=30,{vf},scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},format=gray", "-frames:v", str(N), "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
        return np.frombuffer(p, np.uint8).reshape(-1, h, w).astype(np.float32) / 255
    a, b, c = lade("rauch-dicht-hoch.mp4", .3, 2.6, "null"), lade("rauch-flaeche-quer.mp4", 2.5, 2.6, "null"), lade("rauch-dicht-hoch.mp4", 4.5, 2.6, "hflip")
    print("Footage-Bilder", len(a), len(b), len(c))
    Z = L / "rauch-wechsel"; Z.mkdir(exist_ok=True)
    y = np.linspace(0, 1, h)[:, None]; x = np.linspace(0, 1, w)[None]
    glatt = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    # gespiegelt gekachelt, damit beim Steigen keine Naht entsteht
    steigt = lambda M, v: np.roll(np.concatenate([M, M[::-1]]), v, 0)[:h]
    def bild(i):
        A, B, C = a[min(i, len(a) - 1)], b[min(i, len(b) - 1)], c[min(i, len(c) - 1)]
        hub = -int(i * 13)  # Rauch steigt
        oben, unten = steigt(A, hub), steigt(C, hub + 420)
        relief = .5 * B + .3 * oben + .2 * unten  # echte Schwaden, für Kante und Schattierung
        rf = (relief - relief.mean()) / relief.std()
        # Vorderkante steigt (unten → oben), Hinterkante folgt; die Schwaden verbiegen die Kante
        vorn = 1.28 - 1.72 * glatt(i / EIN) - .10 * np.sin(x * 3.1)
        hint = 1.42 - 1.95 * glatt((i - (N - 1 - AUS)) / AUS) + .10 * np.sin(x * 4 + 1)
        d1 = 1 / (1 + np.exp(-((y - vorn) + .085 * rf) / .042))
        d2 = 1 / (1 + np.exp(-((hint - y) + .10 * rf) / .06))
        al = np.clip(d1 * d2 * 1.03, 0, 1)
        ton = np.clip(.915 + .05 * rf - .03 * y, .6, 1)
        rgb = np.dstack([ton * 244, ton * 241, ton * 236])
        im = Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype(np.uint8), "RGBA").resize((1080, 1920), Image.BICUBIC)
        im.save(Z / f"r-{i:02d}.webp", quality=80, method=3)
        return i, round(float(al.min()), 3)
    with ThreadPoolExecutor(4) as p: m = list(p.map(bild, range(N)))
    print("voll gedeckt (Alpha ≥ 0,98 überall):", [i for i, v in m if v >= .98])
