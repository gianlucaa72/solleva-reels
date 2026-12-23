"""Material für das Storyboard «Editorial»: Rauch mit Alpha (aus dem Mixkit-Footage) und ein
gezeichneter Berg im Stich-Look als Platzhalter. Aufruf: python3 -I tools/silvester_editorial_material.py"""
import subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
R = Path(__file__).resolve().parent.parent
Z = R / "assets/silvester/storyboard-editorial"; Z.mkdir(parents=True, exist_ok=True)

def rauch(datei, t, aus, vf="null"):
    p = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t), "-i", str(R / "assets/footage/rauch" / datei), "-frames:v", "1", "-vf", vf + ",scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True, check=True).stdout
    g = np.frombuffer(p, np.uint8).reshape(1920, 1080).astype(float) / 255
    a = np.clip((g - 0.06) / 0.55, 0, 1) ** 0.8
    ton = np.clip(0.42 + 0.62 * g, 0, 1)  # eigene Schattierung behalten, damit Rauch auch auf Papier sichtbar ist
    rgb = np.stack([ton * 246, ton * 243, ton * 238], -1)
    Image.fromarray(np.dstack([rgb, a * 255]).clip(0, 255).astype(np.uint8), "RGBA").save(Z / aus, optimize=True)

rauch("rauch-dicht-hoch.mp4", 1.0, "rauch-a.png")
rauch("rauch-dicht-hoch.mp4", 6.0, "rauch-b.png", "vflip,hflip")

# Berg (Platzhalter): Fraktal-Relief, beleuchtet, als Linien-Stich gerastert
rng = np.random.default_rng(11); W, H = 1080, 1300
def rauschen(w, h, okt=8, p=0.55):
    s = np.zeros((h, w)); amp = 1
    for o in range(1, okt):
        n = rng.standard_normal((2 ** o + 1, 2 ** o + 1))
        s += amp * np.asarray(Image.fromarray(n.astype(np.float32)).resize((w, h), Image.BICUBIC)); amp *= p
    return s
x = np.linspace(-1, 1, W); y = np.arange(H)
px = [0, 90, 200, 300, 395, 455, 500, 535, 560, 585, 640, 690, 740, 830, 930, 1080]
py = [1120, 1010, 930, 760, 610, 430, 250, 130, 60, 75, 190, 300, 480, 650, 860, 1000]  # schiefer Zahn, Umriss frei gezeichnet
kante = np.interp(np.arange(W), px, py) + 16 * rauschen(W, 200, 9, 0.6)[100]
rel = rauschen(W, H, 9, 0.62)
X, Y = np.meshgrid(x - 0.05, y / H)
rel += -3.2 * np.abs(X + 0.12 * np.sin(Y * 9) + 0.05 * rauschen(W, H, 5)) * 2
gx, gy = np.gradient(rel)[1], np.gradient(rel)[0]
l = np.clip(0.55 + 9 * (gx * 0.8 + gy * 0.5), 0.05, 1)
l = np.asarray(Image.fromarray((l * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6))) / 255
YY = np.arange(H)[:, None] + 5 * np.sin(np.arange(W) / 60)[None] + 14 * (l - 0.5)
linie = (np.sin(YY * 2 * np.pi / 7) + 1) / 2
druck = 1 / (1 + np.exp(-(l * 1.25 - 0.12 - linie * 0.85) * 14))
ton = 27 + druck * (226 - 27)
maske = np.clip((y[:, None] - kante[None]) / 2, 0, 1)
Image.fromarray(np.dstack([ton, ton * .985, ton * .95, maske * 255]).astype(np.uint8), "RGBA").save(Z / "berg-platzhalter.png", optimize=True)

Image.fromarray(np.dstack([ton, ton * .985, ton * .95]).astype(np.uint8), "RGB").save(Z / "fels-platzhalter.jpg", quality=88)
print("Gipfel bei", int(np.argmin(kante)), int(kante.min()))

# vorhandene Objekte grösser beschneiden (transparenter Rand weg)
for n in ["forscher-doku", "forscherin-doku", "laufschuhe", "wecker-kaffee-v2", "waage", "kalenderblatt"]:
    im = Image.open(R / f"assets/silvester/objekte/{n}.png"); b = im.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
    print(n, im.size, b, "Anteil halbtransparent:", round(float(((np.asarray(im)[..., 3] > 5) & (np.asarray(im)[..., 3] < 250)).mean()), 4))
