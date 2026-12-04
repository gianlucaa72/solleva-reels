// Reel 01 neu «Der graue Pin» (Stimme Take B, René Deutschmann). Ganzes Reel, 30 fps, 1080 × 1920.
//  1   0,0 s  M01 Kartenflug in die Glaskarte; «Und findet» → Pins fallen, grauer «Du»-Pin
//  2   4,5 s  M02 KONKURRENZ-Stapel
//  3   5,6 s  «Du?» Pin auf heller Seite, Seite 1 fällt und stösst ihn auf Seite 2, Klicks oben (Stiltest v1)
//  4   8,7 s  Flug durch den Pin-Punkt (Bullauge) → Bildhauer: «gute Arbeit», Splitter
//  5  12,6 s  Licht geht aus, «KEINER» als Kontur
//  6  14,3 s  Rausflug aus dem Pin-Punkt auf den dunklen Stadtplan, Lichtkegel sucht und findet den Pin
//  7  16,1 s  Kamera fährt an den Pin, er hebt ab und füllt sich mit Licht: «anheben»
//  8  18,4 s  Rausfahrt bis zur Glaskarte (= erstes Bild, Loop), der Pin leuchtet, «Folge für mehr»
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { Ton } from "../../lib/kamera";
import { flussKamera, kameraCss, Stellung } from "../../lib/flussKamera";
import { M01Kartenflug, m01Du } from "../../motion/M01Kartenflug";
import { M02Typo } from "../../motion/M02Typo";
import { SchriftenR04 } from "../r04/Look";
import { GrosserPin, kontur, kopf, pin, PinSchatten, zeile } from "./Pin";
import { PIN_H, Physik, Seiten, SEITEN_WEGE, simuliere, T as TS } from "./Stiltest";

const FPS = 30;
const W = 1080;
const H = 1920;
export const R01NEU_DAUER = 650;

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
  zoomAus: 428,
  zoomAusEnde: 464,
  sichtbar: sek(14.4), // 432
  nicht: sek(15.28), // 458
  gefunden: 466,
  solleva: sek(16.48), // 494
  heben: 500,
  anheben: sek(17.72), // 532
  folge: sek(18.56), // 557
  rausEnde: 604,
  tippen: 612,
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
  const q = klemm((f - Z.zoomEin) / (Z.zoomAusEnde - Z.zoomEin));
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

// ---------- Stadtplan am Ende: Lichtkegel, Pin hebt ab, Rausfahrt bis zur Glaskarte ----------
const DU89 = m01Du(89);
const PIN_KLEIN = 54 * DU89.s; // Höhe des «Du»-Pins im Plan (Bildpixel)
const KARTEN_KAMERA = flussKamera(
  [
    { f: Z.zoomAus, s: 1, cx: 540, cy: 960 },
    { f: Z.gefunden, s: 1.06, cx: 600, cy: 1040 },
    { f: Z.solleva - 6, s: 1.12, cx: 640, cy: 1080 },
    { f: Z.anheben + 4, s: 2.5, cx: DU89.x, cy: DU89.y - 150 },
    { f: Z.folge - 4, s: 2.55, cx: DU89.x, cy: DU89.y - 170 },
    { f: Z.rausEnde, s: 1, cx: 540, cy: 960 },
    { f: R01NEU_DAUER, s: 1, cx: 540, cy: 960 },
  ],
  R01NEU_DAUER,
  { glaettung: 6, drift: 0.008 },
);
const kartenBild = (f: number) => (f < Z.folge ? 89 : 89 * (1 - minJerk((f - Z.folge) / (Z.rausEnde - Z.folge))));
/** Pose des eigenen «Du»-Pins im Plan (vor der Kamera): Spitze, Höhe, Anhub, Licht */
const kartenPin = (f: number) => {
  const b = kartenBild(f);
  const du = m01Du(b);
  const anhub = 70 * minJerk((f - Z.heben) / 40) * (1 - minJerk((f - Z.folge) / (Z.rausEnde - Z.folge - 10)));
  const licht = glatt(Z.anheben - 12, Z.anheben + 12, f);
  return { x: du.x, y: du.y, h: 54 * du.s, anhub, licht };
};
const KartenSzene: React.FC<{ f: number }> = ({ f }) => {
  const st = KARTEN_KAMERA.bei(f);
  const b = kartenBild(f);
  const p = kartenPin(f);
  // Plan: dunkel, solange gesucht wird; beim Anheben noch dunkler + unscharf; bei der Rausfahrt wieder hell
  const hell = f < Z.folge ? 0.3 - 0.12 * glatt(Z.solleva, Z.anheben, f) : 0.18 + 0.82 * glatt(Z.folge, Z.rausEnde - 6, f);
  const unscharf = 3 * glatt(Z.solleva, Z.anheben, f) * (1 - glatt(Z.folge, Z.folge + 25, f));
  // Lichtkegel: kommt von links, findet den Pin (minimum jerk), weicht dem eigenen Licht des Pins
  const sx = 140 + (p.x - 140) * minJerk((f - Z.sichtbar - 4) / (Z.gefunden - Z.sichtbar - 4));
  const spot = glatt(Z.zoomAus + 6, Z.sichtbar + 8, f) * (1 - glatt(Z.anheben - 6, Z.anheben + 14, f));
  return (
    <AbsoluteFill style={{ transform: kameraCss(st), transformOrigin: "0 0" }}>
      <AbsoluteFill style={{ filter: `brightness(${hell}) saturate(${0.6 + 0.4 * hell}) blur(${unscharf}px)` }}>
        <M01Kartenflug bild={b} ohneLabel ohneDu pinsAb={-100} />
      </AbsoluteFill>
      {spot > 0.01 && (
        <AbsoluteFill style={{ mixBlendMode: "screen", opacity: spot }}>
          <div style={{ position: "absolute", left: sx - 260, top: -400, width: 520, height: p.y + 440, clipPath: "polygon(45% 0, 55% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, rgba(246,245,252,.55), rgba(246,245,252,.14) 88%, transparent)", filter: "blur(14px)" }} />
          <div style={{ position: "absolute", left: sx - 170, top: p.y - 46, width: 340, height: 92, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(246,245,252,.6), transparent)" }} />
        </AbsoluteFill>
      )}
      {/* eigener «Du»-Pin: grau → hebt ab → leuchtet; Schatten bleibt am Boden */}
      <div style={{ position: "absolute", left: p.x, top: p.y }}>
        <PinSchatten breite={p.h * 0.75} hoehe={p.anhub * 3} />
        <div style={{ position: "absolute", left: 0, top: -p.anhub }}>
          <GrosserPin h={p.h} licht={p.licht} />
          {p.licht > 0 && <div style={{ position: "absolute", left: -p.h * 1.6, top: -p.h * 2.1, width: p.h * 3.2, height: p.h * 3.2, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(246,245,252,${0.35 * p.licht}), rgba(90,59,196,${0.25 * p.licht}) 50%, transparent)`, mixBlendMode: "screen" }} />}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Endkarte (Bildschirm-Ebene): «Folge für mehr», Tipp → «Folge ich ✓» ----------
const Endkarte: React.FC<{ f: number }> = ({ f }) => {
  if (f < Z.folge) return null;
  const pop = spring({ frame: f - Z.folge - 18, fps: FPS, config: { damping: 11, stiffness: 170, mass: 0.8 } });
  const tippe = f >= Z.tippen;
  const druck = tippe && f < Z.tippen + 5 ? 0.94 : 1;
  const ring = klemm((f - Z.tippen) / 16);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: 1400, display: "flex", justifyContent: "center", opacity: klemm(pop * 2), transform: `scale(${(0.5 + 0.5 * pop) * druck})` }}>
        <div style={{ padding: "24px 60px", borderRadius: 60, background: tippe ? "rgba(246,245,252,.12)" : pin.violett, border: `2px solid ${tippe ? "rgba(246,245,252,.6)" : "transparent"}`, boxShadow: tippe ? "none" : "0 0 50px rgba(90,59,196,.7), inset 0 1px 0 rgba(255,255,255,.35)", ...zeile(40), color: pin.hell }}>
          {tippe ? "Folge ich ✓" : "Folge für mehr"}
        </div>
      </div>
      {tippe && ring < 1 && <div style={{ position: "absolute", left: 540 - 30 - 80 * ring, top: 1450 - 30 - 80 * ring, width: 60 + 160 * ring, height: 60 + 160 * ring, borderRadius: "50%", border: `3px solid rgba(246,245,252,${0.7 * (1 - ring)})` }} />}
      <div style={{ position: "absolute", left: 0, width: W, top: 1545, textAlign: "center", ...zeile(28), opacity: 0.75 * glatt(Z.folge + 26, Z.folge + 36, f) }}>@solleva.ch</div>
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

export const R01Neu: React.FC<{ stimme?: boolean; effekte?: boolean }> = ({ stimme = true, effekte = true }) => {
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
  } else if (f < Z.zoomAus) {
    szene = <Werkstatt f={f} />;
  } else if (f < Z.zoomAusEnde) {
    const kp = kartenPin(f);
    const st = KARTEN_KAMERA.bei(f);
    const pu = punktVonSpitze(kp.h, 0);
    const p = 1 - minJerk((f - Z.zoomAus) / (Z.zoomAusEnde - Z.zoomAus));
    szene = <Durchflug p={p} punkt={bild(st, kp.x + pu.x, kp.y + pu.y)} r={pu.r * st.s} aussen={<KartenSzene f={f} />} innen={<Werkstatt f={f} />} />;
  } else {
    szene = <KartenSzene f={f} />;
  }

  return (
    <AbsoluteFill style={{ background: pin.nacht, overflow: "hidden" }}>
      <Schriften />
      <SchriftenR04 />
      {szene}

      {/* Text (Bildschirm-Ebene) */}
      <Ruhig f={f} ab={Z.dabei} bis={Z.nur - 8}>Dabei machst du richtig</Ruhig>
      <Steigt f={f} ab={Z.gute - 2} bis={Z.nur - 4} top={1470} left={70} align="left" worte={[{ text: "gute", size: 140 }, { text: "Arbeit.", size: 180, ab: Z.arbeit - 2 }]} />
      <Ruhig f={f} ab={Z.nur} bis={Z.zoomAus}>Nur: Im Dunkeln sieht sie</Ruhig>
      {f >= Z.keiner && f < Z.zoomAus + 8 && (
        <div style={{ position: "absolute", top: 1480, left: 0, width: W, textAlign: "center", ...kontur(200, "rgba(246,245,252,.5)"), opacity: glatt(Z.keiner, Z.keiner + 12, f) * (1 - glatt(Z.zoomAus, Z.zoomAus + 6, f)) }}>Keiner.</div>
      )}
      <Ruhig f={f} ab={Z.sichtbar} bis={Z.solleva - 8}>Sichtbar wird man</Ruhig>
      <Getippt f={f} ab={Z.nicht} bis={Z.solleva - 6} text="nicht zufällig." size={118} top={370} />
      {f >= Z.solleva && f < Z.folge + 6 && (
        <div style={{ position: "absolute", top: 270, left: 0, width: W, textAlign: "center", opacity: glatt(Z.solleva, Z.solleva + 9, f) * (1 - glatt(Z.folge - 4, Z.folge + 2, f)), filter: `blur(${glatt(Z.folge - 4, Z.folge + 2, f) * 8}px)` }}>
          <span style={{ fontFamily: "Instrument Serif", fontSize: 96, color: pin.hell, textShadow: "0 4px 20px rgba(4,5,12,.8)" }}>Solleva</span>
          <span style={{ ...zeile(38) }}>&nbsp; heisst:</span>
        </div>
      )}
      <Steigt f={f} ab={Z.anheben - 2} bis={Z.folge - 4} top={420} worte={[{ text: "anheben.", size: 150 }]} />
      <Endkarte f={f} />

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
          {/* Rausflug, Anheben, Endkarte */}
          <Ton nr="whoosh-01" bei={Z.zoomAusEnde - 6} vol={0.28} />
          <Ton nr="swish-02" bei={Z.heben + 6} vol={0.16} />
          <Ton nr="klick-04" bei={Z.folge + 20} vol={0.3} />
          <Ton nr="klick-03" bei={Z.tippen} ab={0.17} max={0.3} vol={0.5} />
        </>
      )}
    </AbsoluteFill>
  );
};
