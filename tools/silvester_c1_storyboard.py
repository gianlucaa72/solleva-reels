"""Storyboard-Kacheln für das Silvester-Reel im Look C1 (Glasröhre).
Nimmt die Look-Bilder aus assets/silvester/look und zeichnet Skizzen darüber
(Neon-Linien = was im Code dazukommt, gelbe Etiketten = Higgsfield, blaue = Kamera).
Version 2 (nach Referenzen Gianluca): 11 Szenen, freigestellte Objekte aus assets/silvester/objekte, Schrift-Seiten als Atempausen.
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



OBJ = LOOK.parent / "objekte"


def objekt(img, name, hoehe, mitte, drehen=0, schatten=True):
    """Freigestelltes Objekt (Higgsfield, transparent) mit weichem Schatten einsetzen."""
    o = Image.open(OBJ / f"{name}.png").convert("RGBA")
    bbox = o.getchannel("A").getbbox()
    o = o.crop(bbox)
    o = o.resize((int(o.width * hoehe / o.height), hoehe), Image.LANCZOS)
    if drehen:
        o = o.rotate(drehen, expand=True, resample=Image.BICUBIC)
    x, y = int(mitte[0] - o.width / 2), int(mitte[1] - o.height / 2)
    if schatten:
        s = Image.new("RGBA", o.size, (0, 0, 0, 0))
        s.putalpha(o.getchannel("A").point(lambda a: int(a * 0.55)))
        lage = Image.new("RGBA", img.size, (0, 0, 0, 0))
        lage.alpha_composite(s, (max(0, x + 24), max(0, y + 30)))
        img.alpha_composite(lage.filter(ImageFilter.GaussianBlur(26)))
    img.alpha_composite(o, (x, y))


def untertitel(img, txt, y=1470):
    """Kleine Untertitel-Zeile wie in der Referenz (funktioniert ohne Ton)."""
    d = ImageDraw.Draw(img)
    fo = BARLOW(38)
    l, o, r, u = d.textbbox((W // 2, y), txt, font=fo, anchor="mm")
    d.rounded_rectangle((l - 22, o - 12, r + 22, u + 14), 12, fill=(10, 6, 20, 200))
    d.text((W // 2, y), txt, font=fo, fill=WEISS + (255,), anchor="mm")


def leer():
    """Ruhige Schrift-Seite: fast schwarz, leichter violetter Schein."""
    im = Image.new("RGBA", (W, H), (7, 5, 13, 255))
    schein = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(schein).ellipse((-300, 500, 1380, 1500), fill=(80, 40, 150, 90))
    im.alpha_composite(schein.filter(ImageFilter.GaussianBlur(160)))
    return im


def gross(img, klein, gross_txt, y, gr=170):
    d = ImageDraw.Draw(img)
    d.text((W // 2, y - gr * 0.62 - 34), klein, font=BARLOW(56), fill=(200, 190, 230, 255), anchor="mm")
    d.text((W // 2 + 4, y + 6), gross_txt, font=ANTON(gr), fill=(40, 10, 80, 255), anchor="mm")
    d.text((W // 2, y), gross_txt, font=ANTON(gr), fill=WEISS + (255,), anchor="mm")


def sticker(img, txt, mitte, drehen=-8, farbe=GOLD):
    fo = BARLOW(40)
    tmp = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    l, o, r, u = tmp.textbbox((0, 0), txt, font=fo)
    s = Image.new("RGBA", (r - l + 60, u - o + 44), (0, 0, 0, 0))
    d = ImageDraw.Draw(s)
    d.rounded_rectangle((0, 0, s.width - 1, s.height - 1), 14, fill=farbe + (255,))
    d.text((30 - l, 22 - o), txt, font=fo, fill=(20, 10, 30))
    s = s.rotate(drehen, expand=True, resample=Image.BICUBIC)
    img.alpha_composite(s, (int(mitte[0] - s.width / 2), int(mitte[1] - s.height / 2)))


bilder = []
# 1 Hook: Makro der Murmel, im Glas spiegelt sich das Suchfeld
im = look("c1c-makro-murmel.png")
cx, cy, r = 518, 1015, 285
neon(im, lambda d, c, b: d.rounded_rectangle((cx - 150, cy - 150, cx + 150, cy - 95), 22, outline=c + (255,), width=b), VIOLETT, 5, 10)
neon(im, lambda d, c, b: d.text((cx - 130, cy - 123), "Diä|", font=MONO(34), fill=c + (255,), anchor="lm"), VIOLETT, 0, 8)
ImageDraw.Draw(im).ellipse((cx - r - 40, cy - r - 40, cx + r + 40, cy + r + 40), outline=(90, 170, 255, 255), width=5)
wort(im, "1. JANUAR", 400, 130)
untertitel(im, "Am 1. Januar googeln plötzlich viel mehr Menschen …")
etikett(im, (110, 1560), "Makro vorhanden (C1c)")
etikett(im, (110, 1640), "Fahrt rein, Zoom durchs Glas", "kamera")
bilder.append(im)


# 2 «Diät»: Suchfeld oben, grosses Wort, Waage fährt von unten davor
im = dunkel()
staub(im, 120)
neon(im, lambda d, c, b: d.rounded_rectangle((140, 330, 940, 450), 56, outline=c + (255,), width=b), VIOLETT, 7, 16)
ImageDraw.Draw(im).ellipse((185, 362, 237, 414), outline=HELL + (255,), width=6)
ImageDraw.Draw(im).line((228, 405, 250, 427), fill=HELL + (255,), width=6)
text_neon(im, (280, 390), "DIÄT", BARLOW(70), VIOLETT, "lm")
wort(im, "DIÄT.", 720, 330)
objekt(im, "waage", 820, (560, 1060), -6)
pfeil(im, (930, 1700), (930, 1430))
untertitel(im, "«Diät».")
etikett(im, (110, 1560), "Waage (vorhanden)")
etikett(im, (110, 1640), "Waage fährt von unten rein", "kamera")
bilder.append(im)

# 3 «Forschende haben das gemessen»: Forscherin fährt von rechts ins Messinstrument
im = look("c1-glasroehre.png", (0.0, 0.52, 0.56, 0.78))
im = Image.blend(im, Image.new("RGBA", (W, H), (8, 5, 16, 255)), 0.25)
d = ImageDraw.Draw(im)
for x, y in ((150, 920), (330, 900), (520, 935), (700, 900)):
    neon(im, lambda dd, c, b, x=x, y=y: dd.ellipse((x - 14, y - 14, x + 14, y + 14), fill=c + (255,)), GOLD, 0, 14)
wort(im, "GEMESSEN", 560, 190)
objekt(im, "forscherin", 1250, (880, 1130))
pfeil(im, (1050, 1760), (860, 1760))
untertitel(im, "Forschende haben das gemessen.")
d = ImageDraw.Draw(im)
d.text((110, 1395), "Dai, Milkman & Riis (2014)", font=MONO(30), fill=(210, 200, 240))
etikett(im, (110, 1560), "Forscherin (vorhanden)")
etikett(im, (110, 1640), "fährt langsam von rechts rein", "kamera")
bilder.append(im)

# 4 Nur Schrift: «nicht nur an NEUJAHR.»
im = leer()
gross(im, "und nicht nur an", "NEUJAHR.", 900, 200)
neon(im, lambda d, c, b: d.line([(240, 1100), (420, 1100), (500, 1060), (580, 1100), (840, 1100)], fill=c + (255,), width=b, joint="curve"), VIOLETT, 6, 14)
etikett(im, (110, 1640), "ruhig, Wort für Wort", "kamera")
bilder.append(im)

# 5 Stakkato: Wecker, Kalenderblatt, Törtchen auf der Röhre
im = Image.new("RGBA", (W, H), (0, 0, 0, 255))
for k, (t, obj, hoehe) in enumerate([("MONTAG", "wecker-kaffee", 400), ("MONATSERSTER", "kalenderblatt", 440), ("GEBURTSTAG", "toertchen", 400)]):
    y0 = k * 640
    stueck = look("c1-glasroehre.png", (0.05 + k * 0.12, 0.6, 0.45 + k * 0.12, 0.74)).resize((W, 640))
    im.paste(stueck, (0, y0))
    feld = Image.new("RGBA", (W, 640), (0, 0, 0, 0))
    objekt(feld, obj, hoehe, (700, 360), (-5, 4, -3)[k])
    ImageDraw.Draw(feld).text((60, 300), t, font=ANTON(96), fill=WEISS + (255,), anchor="lm")
    im.alpha_composite(feld, (0, y0))
    if k:
        ImageDraw.Draw(im).line((0, y0, W, y0), fill=(255, 255, 255, 255), width=4)
etikett(im, (110, 1180), "Wecker, Kalender, Törtchen (vorhanden)")
etikett(im, (110, 1250), "Stakkato: 3 Wischer im Takt", "kamera")
bilder.append(im)

# 6 Nur Schrift: «FRESH-START-EFFEKT» + Quellen-Sticker
im = leer()
gross(im, "das hat einen Namen:", "FRESH-START-", 820, 150)
gross(im, "", "EFFEKT", 980, 150)
sticker(im, "Studie 2014", (800, 1150), -9)
etikett(im, (110, 1640), "Sticker springt aufs Wort", "kamera")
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
untertitel(im, "Ein Stichtag fühlt sich an wie ein neues Ich.")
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
untertitel(im, "Der Schwung ist echt. Nutz ihn.", 1100)
etikett(im, (110, 1560), "Feuerwerk: Clip oder Code")
etikett(im, (110, 1640), "fährt mit der Murmel hoch", "kamera")
bilder.append(im)


# 9 «Und wenn er nachlässt»: halb leerer Ballon 2027 sinkt vor dem verschwommenen See
im = look("c1b-stadt-see.png", (0.0, 0.35, 1.0, 1.0)).filter(ImageFilter.GaussianBlur(14))
im = Image.blend(im, Image.new("RGBA", (W, H), (8, 5, 16, 255)), 0.35)
gross(im, "und wenn er", "NACHLÄSST", 620, 190)
objekt(im, "ballon-2027", 620, (560, 1060), 12)
pfeil(im, (930, 900), (930, 1180))
untertitel(im, "Und wenn er nachlässt:")
etikett(im, (110, 1560), "Ballon 2027 (vorhanden)")
etikett(im, (110, 1640), "sinkt langsam, leicht schief", "kamera")
bilder.append(im)

# 10 «Nächsten Montag gibts den nächsten Stichtag»: Klappkalender klappt auf MO
im = leer()
staub(im, 60)
d = ImageDraw.Draw(im)
for k, z in enumerate(("M", "O")):
    x0 = 250 + k * 310
    d.rounded_rectangle((x0, 640, x0 + 270, 1000), 24, fill=(28, 24, 36, 255))
    d.line((x0, 820, x0 + 270, 820), fill=(5, 5, 8, 255), width=6)
    d.text((x0 + 135, 820), z, font=ANTON(250), fill=WEISS + (255,), anchor="mm")
gross(im, "nächster", "STICHTAG", 450, 120)
pts = [(160, 1250), (380, 1250), (460, 1190), (540, 1250), (920, 1250)]
neon(im, lambda dd, c, b: dd.line(pts, fill=c + (255,), width=b, joint="curve"), VIOLETT, 10, 18)
funken(im, 460, 1180, 50, 20)
untertitel(im, "Nächsten Montag gibts den nächsten Stichtag.")
etikett(im, (110, 1560), "Klappkalender im Code")
etikett(im, (110, 1640), "Klappt mit Ratschen-Ton um", "kamera")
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
