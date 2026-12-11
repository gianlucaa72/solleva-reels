// Reel 01 neu «Der graue Pin» (Stimme Take B, René Deutschmann). Ganzes Reel, 30 fps, 1080 × 1920.
//  1   0,0 s  M01 Kartenflug in die Glaskarte; «Und findet» → Pins fallen, grauer «Du»-Pin
//  2   4,5 s  M02 KONKURRENZ-Stapel
//  3   5,6 s  «Du?» Pin auf heller Seite, Seite 1 fällt und stösst ihn auf Seite 2, Klicks oben (Stiltest v1)
//  4   8,7 s  Flug durch den Pin-Punkt (Bullauge) → Bildhauer: «gute Arbeit», Splitter
//  5  12,6 s  Licht geht aus, «KEINER» als Kontur
//  6  14,4 s  Schnitt im Dunkeln: Klack, ein Spot auf die Marmorstatue; Kamera fährt zurück: ein Museum
//  7  15,3 s  «nicht zufällig»: klack-klack-klack, Lampe um Lampe zeigt die Halle; «Solleva»: alles hell
//  8  17,0 s  «anheben»: schwarzer Marmorsockel kommt aus dem Boden und hebt die Statue
//  9  18,6 s  Messingtafel am Sockel: «Folge für mehr», Tipp → «Folge ich ✓»
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { Ton } from "../../lib/kamera";
import { flussKamera, kameraCss, Stellung } from "../../lib/flussKamera";
import { M01Kartenflug } from "../../motion/M01Kartenflug";
import { M02Typo } from "../../motion/M02Typo";
import { SchriftenR04 } from "../r04/Look";
import { ARCHIVO } from "../r05/Look";
import { kontur, kopf, pin, zeile } from "./Pin";
import { PIN_H, Physik, Seiten, SEITEN_WEGE, simuliere, T as TS } from "./Stiltest";

const FPS = 30;
const W = 1080;
const H = 1920;
export const R01NEU_DAUER = 660;

const sek = (s: number) => Math.round(s * FPS);
// Pins fallen direkt nach dem Durchflug in die Karte, etwa alle 0,4 s einer (Feedback: kein Loch bis «Und findet»)
const PINS_AB = 15;
const PINS_TAKT = 3.75;
const PINS_BEI = [4, 8, 11, 14, 17, 20].map((b) => PINS_AB + b * PINS_TAKT);
const OFF = 126; // Stiltest-Frame + 126 = Reel-Frame (Stiltest begann bei 4,20 s)

// ---------- Takt (Reel-Frames) aus den Wortzeiten Take B ----------
const Z = {
  undFindet: sek(3.307), // 99
  stapel: 135, // 4,50 s
  du: TS.du + OFF, // 168
  zoomEin: 262,
  zoomEinEnde: 306,
  dabei: sek(9.44), // 283
  gute: sek(10.6), // 318
  arbeit: sek(10.96),
  nur: sek(11.824), // 355
  dunkeln: sek(12.6), // 378
  keiner: sek(13.44), // 403
  schnitt: 430, // harter Schnitt im Dunkeln ins Museum
  sichtbar: sek(14.4), // 432
  nicht: sek(15.28), // 458
  solleva: sek(16.48), // 494
  heben: 500,
  anheben: sek(17.72), // 532
  folge: sek(18.56), // 557
  tippen: 606,
};

// ---------- Helfer ----------
const klemm = (x: number) => Math.min(1, Math.max(0, x));
const glatt = (a: number, b: number, x: number) => {
  const t = klemm((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const minJerk = (t: number) => {
  const u = klemm(t);
  return u * u * u * (10 - 15 * u + 6 * u * u);
};
const expoAus = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * klemm(p)));
const zufall = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const bild = (st: Stellung, x: number, y: number) => ({ x: 540 + st.s * (x - st.cx), y: 960 + st.s * (y - st.cy) });
/** Punkt des Pins (Mitte des Kreises) relativ zur Spitze, Pin der Höhe h um rot° gedreht */
const punktVonSpitze = (h: number, rot: number) => {
  const d = (h * 34) / 54;
  const r = (rot * Math.PI) / 180;
  return { x: d * Math.sin(r), y: -d * Math.cos(r), r: (6.5 / 54) * h };
};

// ---------- Text: ruhige Zeile oben (steht einfach da) und Schlüsselwort (steigt mit Unschärfe auf) ----------
const Ruhig: React.FC<{ f: number; ab: number; bis: number; children: React.ReactNode; top?: number }> = ({ f, ab, bis, children, top = 300 }) => {
  const ein = glatt(ab, ab + 9, f);
  const aus = glatt(bis, bis + 6, f);
  if (ein <= 0 || aus >= 1) return null;
  return (
    <div style={{ position: "absolute", top, left: 60, width: 960, textAlign: "center", opacity: ein * (1 - aus), transform: `translateY(${(1 - ein) * 14 - aus * 10}px)`, filter: `blur(${aus * 8}px)`, ...zeile(38), textShadow: "0 3px 16px rgba(4,5,12,.85)" }}>
      {children}
    </div>
  );
};
const Steigt: React.FC<{ f: number; ab: number; bis: number; worte: { text: string; size: number; ab?: number }[]; top: number; left?: number; align?: "center" | "left" }> = ({ f, ab, bis, worte, top, left = 60, align = "center" }) => {
  const aus = glatt(bis, bis + 6, f);
  if (f < ab || aus >= 1) return null;
  return (
    <div style={{ position: "absolute", top, left, width: W - 2 * left, textAlign: align, opacity: 1 - aus, filter: `blur(${aus * 10}px)` }}>
      {worte.map((w, i) => {
        const p = expoAus((f - (w.ab ?? ab + i * 2)) / 26);
        return (
          <div key={i} style={{ ...kopf(w.size, 8), opacity: klemm(p * 1.4), transform: `translateY(${(1 - p) * 0.5 * w.size}px)`, filter: `blur(${(1 - p) * 16}px)` }}>
            {w.text}
          </div>
        );
      })}
    </div>
  );
};
const Getippt: React.FC<{ f: number; ab: number; bis: number; text: string; size: number; top: number; proZeichen?: number }> = ({ f, ab, bis, text, size, top, proZeichen = 1.2 }) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((f - ab) / proZeichen) + 1));
  const aus = glatt(bis, bis + 6, f);
  if (f < ab || aus >= 1) return null;
  return (
    <div style={{ position: "absolute", top, left: 40, width: W - 80, textAlign: "center", opacity: 1 - aus, filter: `blur(${aus * 10}px)`, ...kopf(size, 7) }}>
      {text.slice(0, n)}
      <span style={{ opacity: n < text.length || Math.floor(f / 8) % 2 === 0 ? 0.7 : 0, fontWeight: 400 }}>|</span>
    </div>
  );
};

// ---------- Durchflug: Kamera fliegt durch einen Kreis (Pin-Punkt) in die innere Welt ----------
const Durchflug: React.FC<{ p: number; punkt: { x: number; y: number }; r: number; aussen: React.ReactNode; innen: React.ReactNode }> = ({ p, punkt, r, aussen, innen }) => {
  const rEnde = 1250; // Kreis deckt das ganze Bild (halbe Diagonale ≈ 1100)
  const s = Math.exp(p * Math.log(rEnde / r));
  const m = glatt(0, 0.85, p);
  const c = { x: punkt.x + (540 - punkt.x) * m, y: punkt.y + (960 - punkt.y) * m };
  const k = 0.55 + 0.45 * p; // innere Welt wächst mit (Tiefe)
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${c.x}px, ${c.y}px) scale(${s}) translate(${-punkt.x}px, ${-punkt.y}px)`, transformOrigin: "0 0" }}>{aussen}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `circle(${r * s}px at ${c.x}px ${c.y}px)`, opacity: glatt(0, 0.12, p) }}>
        <AbsoluteFill style={{ transform: `translate(${c.x}px, ${c.y}px) scale(${k}) translate(-540px, -960px)`, transformOrigin: "0 0" }}>{innen}</AbsoluteFill>
        {/* Glaskante des Bullauges */}
        <div style={{ position: "absolute", left: c.x - r * s, top: c.y - r * s, width: 2 * r * s, height: 2 * r * s, borderRadius: "50%", boxShadow: `inset 0 0 ${Math.min(80, r * s * 0.25)}px rgba(7,10,36,.85), inset 0 0 0 ${Math.max(1.5, r * s * 0.012)}px rgba(246,245,252,.35)` }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Werkstatt: der Bildhauer im Pin ----------
const MEISSEL = { x: 916, y: 1406 }; // Spitze des Meissels im Bild (gemessen im Raster)
const SCHLAEGE = [Z.gute, Z.gute + 22];
const lichtWerkstatt = (f: number) => {
  if (f < Z.dunkeln) return 1;
  const d = f - Z.dunkeln;
  if (d < 2) return 0.22; // Glühbirne: aus, kurz noch einmal an, dann aus
  if (d < 4) return 0.55;
  return 0.06 + 0.49 * Math.exp(-(d - 4) / 2.5);
};
const Splitter: React.FC<{ f: number }> = ({ f }) => (
  <>
    {SCHLAEGE.flatMap((s, j) =>
      Array.from({ length: 16 }, (_, i) => {
        const t = (f - s) / FPS;
        if (t < 0 || t > 0.9) return null;
        const n = j * 31 + i;
        const winkel = -Math.PI * (0.55 + 0.4 * zufall(n)); // nach oben links
        const v = 380 + 520 * zufall(n + 7);
        const x = MEISSEL.x + Math.cos(winkel) * v * t;
        const y = MEISSEL.y + Math.sin(winkel) * v * t + 0.5 * 2600 * t * t;
        const g = 4 + 9 * zufall(n + 3);
        return (
          <div key={`${j}-${i}`} style={{ position: "absolute", left: x, top: y, width: g, height: g * (0.6 + 0.6 * zufall(n + 5)), background: `rgba(${236 - 30 * zufall(n + 9)},${232 - 30 * zufall(n + 9)},${244 - 20 * zufall(n + 9)},${1 - t / 0.9})`, transform: `rotate(${720 * t * (zufall(n + 2) - 0.5)}deg)`, clipPath: "polygon(0 20%, 60% 0, 100% 55%, 40% 100%)", filter: "drop-shadow(0 2px 3px rgba(0,0,0,.5))" }} />
        );
      }),
    )}
    {SCHLAEGE.map((s) => {
      const d = (f - s) / 14;
      if (d < 0 || d > 1) return null;
      return <div key={s} style={{ position: "absolute", left: MEISSEL.x - 90 - 60 * d, top: MEISSEL.y - 70 - 50 * d, width: 180 + 120 * d, height: 120 + 80 * d, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(240,238,248,${0.35 * (1 - d)}), transparent)`, filter: "blur(6px)" }} />;
    })}
  </>
);
const Werkstatt: React.FC<{ f: number }> = ({ f }) => {
  const q = klemm((f - Z.zoomEin) / (464 - Z.zoomEin));
  const st: Stellung = { s: 1.02 + 0.1 * q, cx: 540 + 20 * q, cy: 960 - 70 * q };
  const licht = lichtWerkstatt(f);
  return (
    <AbsoluteFill style={{ background: pin.nacht, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: kameraCss(st), transformOrigin: "0 0" }}>
        <Img src={staticFile("assets/r01neu/roh/bildhauer-b.png")} style={{ position: "absolute", left: -40, top: 0, width: W + 80, height: H, objectFit: "cover", filter: `brightness(${licht}) saturate(${0.55 + 0.45 * licht})` }} />
        {licht > 0.5 && <Splitter f={f} />}
        {/* Restlicht im Dunkeln: nur ein kühler Saum, damit die Figur zu ahnen ist */}
        <AbsoluteFill style={{ background: `radial-gradient(45% 30% at 62% 30%, rgba(90,59,196,${0.18 * (1 - licht)}), transparent 70%)`, mixBlendMode: "screen" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(75% 60% at 58% 45%, transparent 0%, rgba(7,10,36,${0.45 + 0.4 * (1 - licht)}) 85%)` }} />
    </AbsoluteFill>
  );
};

// ---------- Museum: Spot auf die Statue, Halle wird hell, Sockel hebt sie an, Tafel «Folge für mehr» ----------
// Welt = Museumsbild bei s 1 (cover: 1080 × 1930, oben −5). Gemessen im Raster: Boden ab y ≈ 1000, Fluchtpunkt ≈ 540/700.
const MUS = { top: -5, h: 1930 };
const FUSS = 1600; // Boden unter der Statue
const STATUE_H = 680;
const STATUE_W = (STATUE_H * 616) / 1268;
const STATUE_X = 548;
const SOCKEL = { b: 440, hub: 240 };
const LAMPE = { x: 560, y: -260 };
const SPOTS = [
  { bei: 459, x: 235, y: 960, rx: 260, ry: 360 }, // Besucher links
  { bei: 465, x: 870, y: 980, rx: 320, ry: 330 }, // Besucherin rechts + rote Bank
  { bei: 471, x: 540, y: 640, rx: 320, ry: 400 }, // Tür, Gemälde hinten
];
const HEBEN = { ab: Z.heben + 4, bis: Z.anheben + 14 };
const MUSEUM_KAMERA = flussKamera(
  [
    { f: Z.schnitt, s: 1.75, cx: STATUE_X, cy: 1170 },
    { f: 474, s: 1.55, cx: STATUE_X, cy: 1130 },
    { f: HEBEN.bis, s: 1.08, cx: 540, cy: 985 },
    { f: Z.folge + 14, s: 1.06, cx: 540, cy: 975 },
    { f: R01NEU_DAUER, s: 1.2, cx: 545, cy: 1105 },
  ],
  R01NEU_DAUER,
  { glaettung: 6, drift: 0.008 },
);
/** Lampe schaltet ein: kurzes Flackern, dann voll */
const lampe = (f: number, bei: number) => {
  const d = f - bei;
  if (d < 0) return 0;
  if (d < 1) return 0.75;
  if (d < 2) return 0.35;
  return 1;
};
const hub = (f: number) => SOCKEL.hub * minJerk((f - HEBEN.ab) / (HEBEN.bis - HEBEN.ab));
const tafel = (f: number) => {
  const fuss = FUSS - hub(f);
  return { x: STATUE_X, y: fuss + 16 + (FUSS - fuss) / 2 };
};
const MarmorKante = "linear-gradient(90deg, rgba(255,255,255,.05), rgba(255,255,255,0) 30%, rgba(0,0,0,.25))";
const Museum: React.FC<{ f: number }> = ({ f }) => {
  const st = MUSEUM_KAMERA.bei(f);
  const spot = lampe(f, Z.sichtbar);
  const hell = glatt(Z.solleva - 4, Z.solleva + 26, f); // ganze Halle
  const grund = 0.035 + 0.06 * SPOTS.filter((sp) => f >= sp.bei).length + 0.8 * hell;
  const h = hub(f);
  const fuss = FUSS - h;
  const sockelDa = klemm(h / 14);
  const bildStil: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: W, height: MUS.h, objectFit: "cover" };
  const tippe = f >= Z.tippen;
  const ring = klemm((f - Z.tippen) / 16);
  const druck = tippe && f < Z.tippen + 5 ? 0.96 : 1;
  const schrift = Math.max(0, Math.floor((f - Z.folge - 2) / 1.3));
  const folgeText = tippe ? "FOLGE ICH ✓" : "FOLGE FÜR MEHR".slice(0, schrift);
  const glanz = klemm((f - Z.tippen - 2) / 18);
  const tf = tafel(f);
  return (
    <AbsoluteFill style={{ background: "#050403", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: kameraCss(st), transformOrigin: "0 0" }}>
        {/* Halle: dunkel, dann Lampe um Lampe, bei «Solleva» ganz */}
        <div style={{ position: "absolute", left: 0, top: MUS.top, width: W, height: MUS.h }}>
          <Img src={staticFile("assets/r01neu/roh/museum-a.png")} style={{ ...bildStil, filter: `brightness(${grund}) saturate(${0.5 + 0.5 * hell})` }} />
          {SPOTS.map((sp) => {
            const an = lampe(f, sp.bei);
            if (an <= 0) return null;
            const maske = `radial-gradient(${sp.rx}px ${sp.ry}px at ${sp.x}px ${sp.y - MUS.top}px, #000 30%, transparent 100%)`;
            return <Img key={sp.bei} src={staticFile("assets/r01neu/roh/museum-a.png")} style={{ ...bildStil, opacity: an * (1 - 0.7 * hell), WebkitMaskImage: maske, maskImage: maske }} />;
          })}
        </div>
        {/* Lichtkegel von oben mit Staub */}
        {spot > 0 && (
          <AbsoluteFill style={{ mixBlendMode: "screen", opacity: spot * (1 - 0.55 * hell) }}>
            <div style={{ position: "absolute", left: STATUE_X - 330, top: LAMPE.y, width: 660, height: FUSS + 30 - LAMPE.y, clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, rgba(255,236,200,.34), rgba(255,226,180,.12) 70%, rgba(255,220,170,.05))", filter: "blur(10px)" }} />
            <div style={{ position: "absolute", left: STATUE_X - 330, top: FUSS - 70, width: 660, height: 150, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,225,170,.55), rgba(255,215,160,.18) 60%, transparent)" }} />
            {Array.from({ length: 34 }, (_, i) => {
              const y = LAMPE.y + 300 + ((zufall(i) * 1500 + (f - Z.sichtbar) * (0.6 + 0.8 * zufall(i + 2))) % 1500);
              const breite = 40 + (y - LAMPE.y) * 0.17;
              const x = STATUE_X + (zufall(i + 4) - 0.5) * breite * 1.6 + 10 * Math.sin(f / 25 + i);
              const g = 2 + 3 * zufall(i + 6);
              return <div key={i} style={{ position: "absolute", left: x, top: y, width: g, height: g, borderRadius: "50%", background: `rgba(255,240,215,${0.25 + 0.4 * zufall(i + 8)})` }} />;
            })}
          </AbsoluteFill>
        )}
        {/* Sockel: schwarzer Marmor, kommt aus dem Boden */}
        {h > 0.5 && (
          <>
            <div style={{ position: "absolute", left: STATUE_X - SOCKEL.b / 2 - 50, top: FUSS - 6, width: SOCKEL.b + 100, height: 56, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,.6), transparent)", opacity: klemm(h / 60) }} />
            <div style={{ position: "absolute", left: STATUE_X - SOCKEL.b / 2, top: fuss + 16, width: SOCKEL.b, height: FUSS - fuss, overflow: "hidden", background: `${MarmorKante}, repeating-linear-gradient(118deg, rgba(255,255,255,0) 0 46px, rgba(255,255,255,.035) 47px 49px, rgba(255,255,255,0) 50px 97px), linear-gradient(180deg, #34302c, #1b1917 55%, #100f0e)`, boxShadow: "inset 0 2px 0 rgba(242,196,109,.55)" }}>
              {/* Messingtafel */}
              <div style={{ position: "absolute", left: SOCKEL.b / 2 - 180, top: (FUSS - fuss) / 2 - 80 - 16, width: 360, height: 160, transform: `scale(${druck})`, borderRadius: 6, background: "linear-gradient(135deg, #7d5f28, #e6c47a 42%, #b8924a 56%, #6a4f20)", boxShadow: "inset 0 0 0 3px rgba(255,236,190,.35), inset 0 0 0 6px rgba(70,48,14,.35), 0 6px 18px rgba(0,0,0,.5)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, overflow: "hidden" }}>
                <div style={{ fontFamily: "Instrument Serif", fontSize: 54, lineHeight: 1, color: "#2a1b06", textShadow: "0 1px 0 rgba(255,240,200,.55)" }}>Solleva</div>
                <div style={{ fontFamily: ARCHIVO, fontWeight: 900, fontStretch: "112%", fontSize: 28, letterSpacing: 1, whiteSpace: "nowrap", color: "#2a1b06", textShadow: "0 1px 0 rgba(255,240,200,.55)", height: 34 }}>{f >= Z.folge ? folgeText : ""}</div>
                <div style={{ fontFamily: "JetBrains Mono", fontSize: 18, color: "#3a2a10", opacity: glatt(Z.folge + 20, Z.folge + 28, f) }}>@solleva.ch</div>
                {glanz > 0 && glanz < 1 && <div style={{ position: "absolute", top: -40, left: -120 + 560 * glanz, width: 70, height: 240, transform: "rotate(20deg)", background: "linear-gradient(90deg, transparent, rgba(255,250,230,.7), transparent)" }} />}
              </div>
            </div>
            {/* Deckfläche */}
            <div style={{ position: "absolute", left: STATUE_X - SOCKEL.b / 2, top: fuss - 26, width: SOCKEL.b, height: 42, opacity: sockelDa, clipPath: "polygon(5% 0, 95% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, #2a2724, #4a4540)" }} />
          </>
        )}
        {/* Statue (vom Spot beleuchtet) */}
        <div style={{ position: "absolute", left: STATUE_X - STATUE_W / 2 - 20, top: fuss - 18, width: STATUE_W + 40, height: 36, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,.55), transparent)", opacity: 0.3 + 0.7 * spot }} />
        <Img src={staticFile("assets/r01neu/frei/statue-a.png")} style={{ position: "absolute", left: STATUE_X - STATUE_W / 2, top: fuss - STATUE_H + 6, width: STATUE_W, height: STATUE_H, filter: `brightness(${0.03 + 1.02 * spot}) saturate(0.55) sepia(0.18) drop-shadow(0 0 30px rgba(255,230,190,${0.18 * spot}))` }} />
        {/* Tipp auf die Tafel */}
        {tippe && ring < 1 && <div style={{ position: "absolute", left: tf.x - 30 - 80 * ring, top: tf.y - 30 - 80 * ring, width: 60 + 160 * ring, height: 60 + 160 * ring, borderRadius: "50%", border: `4px solid rgba(255,244,220,${0.95 * (1 - ring)})`, boxShadow: `0 0 0 2px rgba(42,27,6,${0.5 * (1 - ring)})` }} />}
      </AbsoluteFill>
      {/* Decke abdunkeln, damit die Schrift oben lesbar bleibt */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,6,10,${0.62 * hell}) 0%, rgba(7,6,10,${0.35 * hell}) 30%, transparent 48%)` }} />
    </AbsoluteFill>
  );
};

// ---------- Seiten (Stiltest) mit Kamera, die am Ende zum liegenden Pin fährt ----------
const useSeiten = () =>
  useMemo(() => {
    const ph: Physik = simuliere();
    const ende = ph.posen[Z.zoomEinEnde - OFF];
    const pu = punktVonSpitze(PIN_H, ende.rot);
    const kamera = flussKamera([...SEITEN_WEGE, { f: Z.zoomEin - OFF + 8, s: 1.3, cx: ende.x + pu.x, cy: ende.y + pu.y - 60 }], 200, { glaettung: 8, drift: 0.01 });
    return { ph, kamera };
  }, []);

// Aufsetzer, wenn die Statue oben ankommt: ElevenLabs «Heavy stone settling» (Gianluca), Variante 1 oder 4
const AUFSETZER = { "1": { nr: "neu-stein-setzt-sich-1", vol: 0.8 }, "4": { nr: "neu-stein-setzt-sich-4", vol: 0.6 } } as const;
export const R01Neu: React.FC<{ stimme?: boolean; effekte?: boolean; aufsetzer?: "1" | "4" }> = ({ stimme = true, effekte = true, aufsetzer = "1" }) => {
  const f = useCurrentFrame();
  const { ph, kamera } = useSeiten();
  const fl = f - OFF;

  let szene: React.ReactNode;
  let hellerGrund = false;
  if (f < Z.stapel) {
    szene = <M01Kartenflug bild={f} pinsAb={PINS_AB} pinsTakt={PINS_TAKT} labelAb={Z.undFindet} />;
  } else if (f < Z.du) {
    szene = <M02Typo bild={f - Z.stapel} />;
  } else if (f < Z.zoomEin) {
    szene = <Seiten f={fl} physik={ph} kamera={kamera} textAus={Z.zoomEin - OFF - 10} />;
    hellerGrund = true;
  } else if (f < Z.zoomEinEnde) {
    const pose = ph.posen[Math.min(ph.posen.length - 1, fl)];
    const pu = punktVonSpitze(PIN_H, pose.rot);
    const st = kamera.bei(fl);
    const p = minJerk((f - Z.zoomEin) / (Z.zoomEinEnde - Z.zoomEin));
    szene = <Durchflug p={p} punkt={bild(st, pose.x + pu.x, pose.y + pu.y)} r={pu.r * st.s} aussen={<Seiten f={fl} physik={ph} kamera={kamera} textAus={Z.zoomEin - OFF - 10} />} innen={<Werkstatt f={f} />} />;
    hellerGrund = p < 0.5;
  } else if (f < Z.schnitt) {
    szene = <Werkstatt f={f} />;
  } else {
    szene = <Museum f={f} />;
  }

  return (
    <AbsoluteFill style={{ background: pin.nacht, overflow: "hidden" }}>
      <Schriften />
      <SchriftenR04 />
      {szene}

      {/* Text (Bildschirm-Ebene) */}
      <Ruhig f={f} ab={Z.dabei} bis={Z.nur - 8}>Dabei machst du richtig</Ruhig>
      <Steigt f={f} ab={Z.gute - 2} bis={Z.nur - 4} top={1470} left={70} align="left" worte={[{ text: "gute", size: 140 }, { text: "Arbeit.", size: 180, ab: Z.arbeit - 2 }]} />
      <Ruhig f={f} ab={Z.nur} bis={Z.schnitt - 8}>Nur: Im Dunkeln sieht sie</Ruhig>
      {f >= Z.keiner && f < Z.schnitt && (
        <div style={{ position: "absolute", top: 1480, left: 0, width: W, textAlign: "center", ...kontur(200, "rgba(246,245,252,.5)"), opacity: glatt(Z.keiner, Z.keiner + 12, f) * (1 - glatt(Z.schnitt - 3, Z.schnitt, f)) }}>Keiner.</div>
      )}
      <Ruhig f={f} ab={Z.sichtbar} bis={Z.solleva - 8}>Sichtbar wird man</Ruhig>
      <Getippt f={f} ab={Z.nicht} bis={Z.solleva - 6} text="nicht zufällig." size={118} top={370} />
      {f >= Z.solleva && f < Z.folge + 6 && (
        <div style={{ position: "absolute", top: 230, left: 0, width: W, textAlign: "center", opacity: glatt(Z.solleva, Z.solleva + 9, f) * (1 - glatt(Z.folge - 4, Z.folge + 2, f)), filter: `blur(${glatt(Z.folge - 4, Z.folge + 2, f) * 8}px)` }}>
          <span style={{ fontFamily: "Instrument Serif", fontSize: 96, color: pin.hell, textShadow: "0 4px 20px rgba(4,5,12,.8)" }}>Solleva</span>
          <span style={{ ...zeile(38) }}>&nbsp; heisst:</span>
        </div>
      )}
      <Steigt f={f} ab={Z.anheben - 2} bis={Z.folge - 4} top={330} worte={[{ text: "anheben.", size: 150 }]} />

      <AbsoluteFill style={{ background: `radial-gradient(85% 65% at 50% 50%, transparent 60%, rgba(7,10,36,${hellerGrund ? 0.1 : 0.22}))`, pointerEvents: "none" }} />
      <Filmlook vignette={hellerGrund ? 0.16 : 0.42} />

      {stimme && <Audio src={staticFile("assets/r01neu/stimme/take-b.mp3")} />}
      {effekte && (
        <>
          <Ton nr="swish-03" bei={4} vol={0.18} />
          {PINS_BEI.map((b) => <Ton key={b} nr="klick-04" bei={Math.round(b + 6)} vol={0.12} />)}
          {/* Stiltest v1 (freigegeben) */}
          <Ton nr="swish-06" bei={Z.stapel} vor={2} vol={0.3} />
          <Ton nr="klick-04" bei={Z.du + 2} vol={0.35} />
          <Ton nr="papier-05" bei={TS.seite1 + OFF + 7} vol={0.55} />
          <Ton nr="swish-03" bei={Math.round(ph.treffer) + OFF + 4} vol={0.22} />
          <Ton nr="schlag-07" bei={Math.round(ph.landung) + OFF} vol={0.45} />
          {ph.aufprall2 > 0 && <Ton nr="schlag-07" bei={Math.round(ph.aufprall2) + OFF} vol={0.14} />}
          <Ton nr="papier-01" bei={Math.round(ph.landung) + OFF + 6} vol={0.22} max={0.7} />
          <Ton nr="klick-03" bei={TS.klick1 + OFF} ab={0.17} max={0.3} vol={0.5} />
          <Ton nr="klick-03" bei={TS.klick2 + OFF} ab={0.17} max={0.3} vol={0.5} />
          {/* Flug in den Pin, Meisselschläge, Licht aus */}
          <Ton nr="whoosh-03" bei={Z.zoomEinEnde - 4} vol={0.32} />
          {SCHLAEGE.map((s) => <Ton key={s} nr="schlag-07" bei={s} vol={0.2} />)}
          <Ton nr="klick-04" bei={Z.dunkeln} vol={0.55} />
          {/* Museum: Klack (Spot), klack-klack-klack, Halle an, Sockel, Tafel */}
          <Ton nr="klick-04" bei={Z.sichtbar} vol={0.65} />
          <Ton nr="schlag-07" bei={Z.sichtbar} vol={0.16} />
          {SPOTS.map((sp, i) => (
            <React.Fragment key={sp.bei}>
              <Ton nr="klick-04" bei={sp.bei} vol={0.5 - 0.05 * i} />
              <Ton nr="schlag-07" bei={sp.bei} vol={0.08} />
            </React.Fragment>
          ))}
          <Ton nr="klick-04" bei={Z.solleva - 2} vol={0.4} />
          <Ton nr="schlag-07" bei={Z.solleva - 2} vol={0.12} />
          <Ton nr="whoosh-01" bei={HEBEN.ab + 6} vol={0.16} />
          <Ton nr={AUFSETZER[aufsetzer].nr} bei={HEBEN.bis - 2} vol={AUFSETZER[aufsetzer].vol} />
          <Ton nr="klick-04" bei={Z.folge + 2} vol={0.22} />
          <Ton nr="klick-03" bei={Z.tippen} ab={0.17} max={0.3} vol={0.5} />
        </>
      )}
    </AbsoluteFill>
  );
};
