"""Storyboard-Kacheln für das Silvester-Reel im Look C1 (Glasröhre).
Nimmt die Look-Bilder aus assets/silvester/look und zeichnet Skizzen darüber
(Neon-Linien = was im Code dazukommt, gelbe Etiketten = Higgsfield, blaue = Kamera).
Aufruf: python3 -I tools/silvester_c1_storyboard.py <schrift-ordner> <ausgabe-ordner>"""
import math, random, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FONTS, AUS = Path(sys.argv[1]), Path(sys.argv[2])
AUS.mkdir(parents=True, exist_ok=True)
LOOK = Path(__file__).resolve().parent.parent / "assets/silvester/look"
W, H = 1080, 1920
VIOLETT, HELL, GOLD, WEISS = (168, 120, 255), (225, 205, 255), (255, 196, 110), (246, 245, 252)
random.seed(7)


def f(name, gr):
    return ImageFont.truetype(str(FONTS / f"{name}.ttf"), gr)


ANTON = lambda g: f("anton-latin-400-normal", g)
BARLOW = lambda g: f("barlow-latin-800-normal", g)
MONO = lambda g: f("jetbrains-mono-latin-500-normal", g)
SCHRIFT = lambda g: f("allura-latin-400-normal", g)
MARKER = lambda g: f("permanent-marker-latin-400-normal", g)


def look(name, crop=None):
    im = Image.open(LOOK / name).convert("RGB")
    if crop:  # crop in Bild-Anteilen (x0, y0, x1, y1), danach auf 9:16 gezogen
        w, h = im.size
        im = im.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
    return im.resize((W, H), Image.LANCZOS).convert("RGBA")


def dunkel():
    """Leerer Look-Hintergrund: Nachthimmel aus C1 mit violettem Dunst."""
    im = look("c1-glasroehre.png", (0.0, 0.0, 0.6, 0.55))
    return Image.blend(im, Image.new("RGBA", (W, H), (8, 5, 16, 255)), 0.35)


def neon(img, zeichne, farbe=VIOLETT, breite=10, glow=22):
    """zeichne(draw, farbe, breite) auf eigener Ebene, mit Leuchten."""
    lage = Image.new("RGBA", img.size, (0, 0, 0, 0))
    zeichne(ImageDraw.Draw(lage), farbe, breite)
    schein = lage.filter(ImageFilter.GaussianBlur(glow))
    img.alpha_composite(schein)
    img.alpha_composite(schein)
    kern = Image.new("RGBA", img.size, (0, 0, 0, 0))
    zeichne(ImageDraw.Draw(kern), HELL if farbe == VIOLETT else (255, 240, 210), max(2, breite // 2))
    img.alpha_composite(lage)
    img.alpha_composite(kern)


def text_neon(img, xy, txt, font, farbe=VIOLETT, anker="mm"):
    neon(img, lambda d, c, b: d.text(xy, txt, font=font, fill=c + (255,), anchor=anker), farbe, 0, 18)


def etikett(img, xy, txt, art="hf"):
    d = ImageDraw.Draw(img)
    fo = MONO(30)
    farbe = (242, 196, 70) if art == "hf" else (90, 170, 255)
    vor = "HF · " if art == "hf" else "KAMERA · "
    t = vor + txt
    x, y = xy
    l, o, r, u = d.textbbox((x, y), t, font=fo)
    d.rounded_rectangle((l - 16, o - 10, r + 16, u + 12), 10, fill=farbe + (235,))
    d.text((x, y), t, font=fo, fill=(10, 10, 20))


def staub(img, n=90, box=(0, 0, W, H)):
    lage = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(lage)
    for _ in range(n):
        x, y = random.uniform(box[0], box[2]), random.uniform(box[1], box[3])
        r = random.choice([1.5, 2, 2.5, 3.5])
        d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 225, 190, random.randint(70, 190)))
    img.alpha_composite(lage.filter(ImageFilter.GaussianBlur(0.8)))


def funken(img, cx, cy, r, n=60, farben=(GOLD,)):
    def z(d, c, b):
        for i in range(n):
            a = random.uniform(0, 2 * math.pi)
            r0, r1 = r * random.uniform(0.15, 0.35), r * random.uniform(0.6, 1.0)
            fc = random.choice(farben)
            d.line((cx + r0 * math.cos(a), cy + r0 * math.sin(a), cx + r1 * math.cos(a), cy + r1 * math.sin(a)), fill=fc + (255,), width=3)
            d.ellipse((cx + r1 * math.cos(a) - 4, cy + r1 * math.sin(a) - 4, cx + r1 * math.cos(a) + 4, cy + r1 * math.sin(a) + 4), fill=fc + (255,))
    neon(img, z, GOLD, 3, 10)


def pfeil(img, a, b, farbe=(90, 170, 255)):
    d = ImageDraw.Draw(img)
    d.line((a, b), fill=farbe + (255,), width=6)
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    for s in (2.6, -2.6):
        d.line((b, (b[0] + 34 * math.cos(ang + s), b[1] + 34 * math.sin(ang + s))), fill=farbe + (255,), width=6)


def wort(img, txt, y=360, gr=150):
    """Schlüsselwort auf dem Bild (wie im Reel: Archivo/Anton fett, Versalien)."""
    d = ImageDraw.Draw(img)
    d.text((W // 2 + 4, y + 6), txt, font=ANTON(gr), fill=(40, 10, 80, 255), anchor="mm")
    d.text((W // 2, y), txt, font=ANTON(gr), fill=WEISS + (255,), anchor="mm")


bilder = []

# 1 Hook: Makro der Murmel, im Glas spiegelt sich das Suchfeld
im = look("c1c-makro-murmel.png")
cx, cy, r = 518, 1015, 285
neon(im, lambda d, c, b: d.rounded_rectangle((cx - 150, cy - 150, cx + 150, cy - 95), 22, outline=c + (255,), width=b), VIOLETT, 5, 10)
neon(im, lambda d, c, b: d.text((cx - 130, cy - 123), "Diä|", font=MONO(34), fill=c + (255,), anchor="lm"), VIOLETT, 0, 8)
ImageDraw.Draw(im).ellipse((cx - r - 40, cy - r - 40, cx + r + 40, cy + r + 40), outline=(90, 170, 255, 255), width=5)
wort(im, "1. JANUAR", 400, 130)
etikett(im, (110, 1560), "Makro vorhanden (C1c)")
etikett(im, (110, 1640), "Fahrt rein, Zoom durchs Glas", "kamera")
bilder.append(im)

# 2 «Diät»: Suchfeld aus Glas, Lichtlinie schiesst raus und wird zur Röhre
im = dunkel()
staub(im, 120)
neon(im, lambda d, c, b: d.rounded_rectangle((110, 820, 970, 960), 60, outline=c + (255,), width=b), VIOLETT, 8, 18)
ImageDraw.Draw(im).ellipse((160, 860, 220, 920), outline=HELL + (255,), width=6)
ImageDraw.Draw(im).line((205, 905, 230, 930), fill=HELL + (255,), width=6)
text_neon(im, (260, 890), "DIÄT", BARLOW(80), VIOLETT, "lm")
pts = [(970, 890), (1010, 980), (980, 1120), (860, 1250), (620, 1330), (300, 1360), (-20, 1340)]
neon(im, lambda d, c, b: d.line(pts, fill=c + (255,), width=b, joint="curve"), VIOLETT, 14, 26)
wort(im, "DIÄT.", 470, 190)
ImageDraw.Draw(im).text((540, 1040), "ENTER", font=MONO(40), fill=GOLD + (255,), anchor="mm")
etikett(im, (110, 1560), "Suchfeld aus Glas")
etikett(im, (110, 1640), "folgt der Lichtlinie, kein Schnitt", "kamera")
bilder.append(im)

# 3 «Forschende haben das gemessen»: Röhre als Messinstrument
im = look("c1-glasroehre.png", (0.0, 0.52, 0.56, 0.78))
d = ImageDraw.Draw(im)
for i in range(0, 15):
    x = 60 + i * 70
    d.line((x, 1500, x - 40, 1500 + (40 if i % 5 else 80)), fill=(200, 180, 255, 160), width=3)
for x, t in ((150, "KW 49"), (520, "KW 51"), (880, "KW 1")):
    d.rounded_rectangle((x - 70, 1200, x + 70, 1250), 8, fill=(176, 140, 70, 255))
    d.text((x, 1225), t, font=MONO(28), fill=(30, 20, 10), anchor="mm")
for x, y in ((150, 920), (330, 900), (520, 935), (700, 900), (880, 640)):
    neon(im, lambda dd, c, b, x=x, y=y: dd.ellipse((x - 14, y - 14, x + 14, y + 14), fill=c + (255,)), GOLD, 0, 14)
wort(im, "GEMESSEN", 380, 140)
d.text((W // 2, 480), "Dai, Milkman & Riis (2014)", font=MONO(30), fill=(200, 190, 230), anchor="mm")
etikett(im, (110, 1640), "Seitenfahrt dicht an der Röhre", "kamera")
bilder.append(im)

# 4 Stakkato: Montag, Monatserster, Geburtstag
im = Image.new("RGBA", (W, H), (0, 0, 0, 255))
teile = [("MONTAG", "wecker"), ("1. DES MONATS", "kalender"), ("GEBURTSTAG", "kerze")]
for k, (t, obj) in enumerate(teile):
    stueck = look("c1-glasroehre.png", (0.05 + k * 0.12, 0.6, 0.45 + k * 0.12, 0.74)).resize((W, 640))
    im.paste(stueck, (0, k * 640))
    y0 = k * 640
    if obj == "wecker":
        neon(im, lambda d, c, b: (d.ellipse((440, y0 + 170, 640, y0 + 370), outline=c + (255,), width=b), d.line((540, y0 + 270, 540, y0 + 205), fill=c + (255,), width=b), d.line((540, y0 + 270, 590, y0 + 290), fill=c + (255,), width=b), d.line((470, y0 + 170, 440, y0 + 140), fill=c + (255,), width=b), d.line((610, y0 + 170, 640, y0 + 140), fill=c + (255,), width=b)), VIOLETT, 8, 16)
    if obj == "kalender":
        neon(im, lambda d, c, b: (d.rounded_rectangle((450, y0 + 160, 630, y0 + 370), 14, outline=c + (255,), width=b), d.line((450, y0 + 215, 630, y0 + 215), fill=c + (255,), width=b), d.text((540, y0 + 295), "1", font=ANTON(110), fill=c + (255,), anchor="mm"), d.arc((440, y0 + 120, 660, y0 + 300), 200, 330, fill=c + (255,), width=4)), VIOLETT, 8, 16)
    if obj == "kerze":
        neon(im, lambda d, c, b: (d.polygon([(450, y0 + 300), (630, y0 + 300), (600, y0 + 380), (480, y0 + 380)], outline=c + (255,), width=b), d.arc((440, y0 + 250, 640, y0 + 350), 180, 360, fill=c + (255,), width=b), d.line((540, y0 + 250, 540, y0 + 180), fill=c + (255,), width=b)), VIOLETT, 8, 16)
        funken(im, 540, y0 + 160, 40, 18)
    d = ImageDraw.Draw(im)
    d.text((W // 2, y0 + 90), t, font=ANTON(84), fill=WEISS + (255,), anchor="mm")
    if k:
        d.line((0, y0, W, y0), fill=(255, 255, 255, 255), width=4)
etikett(im, (110, 1560), "Wecker, Kalender, Kerze aus Glas")
etikett(im, (110, 1640), "Stakkato: 3 Wischer im Takt", "kamera")
bilder.append(im)

# 5 Fresh-Start-Effekt: Glas-Tor 2026 -> 2027, dann Enthüllung über der Stadt
im = look("c1b-stadt-see.png")
gx, gy = 430, 1000
neon(im, lambda d, c, b: (d.line((gx - 90, gy + 40, gx - 90, gy - 230), fill=c + (255,), width=b), d.line((gx + 90, gy + 40, gx + 90, gy - 230), fill=c + (255,), width=b), d.arc((gx - 90, gy - 320, gx + 90, gy - 140), 180, 360, fill=c + (255,), width=b)), HELL, 7, 14)
d = ImageDraw.Draw(im)
d.text((gx - 190, gy - 160), "2026", font=ANTON(54), fill=(150, 140, 170), anchor="mm")
text_neon(im, (gx + 200, gy - 160), "2027", ANTON(64), GOLD)
d.ellipse((gx - 220, gy - 30, gx - 170, gy + 20), fill=(110, 100, 120, 255))
wort(im, "NEUES ICH", 400, 140)
d.text((W // 2, 520), "FRESH-START-EFFEKT", font=MONO(40), fill=HELL, anchor="mm")
pfeil(im, (900, 1500), (900, 1250))
etikett(im, (110, 1560), "Stadt am See + Glas-Tor")
etikett(im, (110, 1640), "steigt hoch: grosse Enthüllung", "kamera")
bilder.append(im)

# 6 Schwung, 00:00: Gipfel und Feuerwerk über dem See
im = look("c1b-stadt-see.png")
for cx2, cy2, r2, fa in ((300, 420, 190, (GOLD, VIOLETT)), (800, 380, 230, (GOLD, (255, 140, 200))), (560, 250, 150, (HELL, GOLD))):
    funken(im, cx2, cy2, r2, 70, fa)
for cx2, cy2 in ((300, 1640), (800, 1680)):
    funken(im, cx2, cy2, 120, 30, ((120, 90, 160),))
wort(im, "00:00", 760, 170)
ImageDraw.Draw(im).text((W // 2, 900), "3 · 2 · 1", font=MONO(44), fill=HELL, anchor="mm")
etikett(im, (110, 1560), "Feuerwerk: Clip oder Code")
etikett(im, (110, 1640), "fährt mit der Murmel hoch", "kamera")
bilder.append(im)

# 7 Nächster Montag: Murmel rollt aus, nächster Hügel «MO» leuchtet
im = dunkel()
stadt = look("c1b-stadt-see.png", (0.1, 0.62, 0.9, 1.0)).resize((W, 960))
im.paste(stadt, (0, 960))
pts = [(-20, 300), (120, 560), (260, 860), (420, 960), (600, 970), (760, 860), (860, 820), (960, 870), (1100, 960)]
neon(im, lambda d, c, b: d.line(pts, fill=c + (255,), width=b, joint="curve"), VIOLETT, 16, 24)
d = ImageDraw.Draw(im)
d.ellipse((470, 880, 550, 960), outline=WEISS + (230,), width=4)
text_neon(im, (860, 720), "MO", ANTON(110), GOLD)
pfeil(im, (480, 1060), (720, 1060))
wort(im, "NÄCHSTER MONTAG", 420, 110)
etikett(im, (110, 1640), "Schwenk rechts, läuft aus", "kamera")
bilder.append(im)

# 8 Ende: Röhre schreibt «Guten Rutsch», dann Endkarte
im = dunkel()
staub(im, 80)
text_neon(im, (W // 2, 860), "Guten Rutsch", SCHRIFT(210), VIOLETT)
funken(im, 870, 700, 90, 30)
d = ImageDraw.Draw(im)
d.text((W // 2, 1180), "FOLGE FÜR MEHR", font=ANTON(90), fill=WEISS + (255,), anchor="mm")
d.text((W // 2, 1290), "@solleva.ch", font=MONO(40), fill=HELL, anchor="mm")
etikett(im, (110, 1640), "Röhre biegt sich zur Schrift", "kamera")
bilder.append(im)

for i, b in enumerate(bilder):
    b.convert("RGB").save(AUS / f"element-{i}.png")
print(len(bilder), "Kacheln in", AUS)
