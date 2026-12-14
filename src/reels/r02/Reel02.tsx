// Reel 2 «Vier Schichten» (ganzes Reel, Stimme René Take B mit Pause, 35 s).
// Aufbau (Storyboard v2, Ref. 13):
//   0,0 s  Rad aus 11 Website-Karten (Ref. B), dreht ab Frame 0, «4» landet auf «vier»
//   2,5 s  Rad dreht weiter, Glaskarte kommt in die Mitte: «… siehst du NIE»
//   4,6 s  Rad schliesst sich zum Stapel (Ref. A), «MARKE.» (Stiltest, freigegeben ab 5 s)
//   9,6 s  vorderste Karte fällt weg → «STRUKTUR.» (Raster-Welt, Stoppuhr, Kacheln sortieren sich)
//  14,1 s  → «KNOPF.» (Farbbänder), Tipp, Flip-Morph Knopf → Handy, «Termin angefragt»
//  18,0 s  Rücklauf: alle Karten zurück; Stapel legt sich als Schichten flach, Glas «darunter» (Welt Violett satt)
//  20,0 s  Glas als Held: Ladezeit, Lokal, Datenschutz steigen aus dem Glas; Ladezeit → Kreis 53 %
//  27,0 s  «Fehlt sie …» Glas gleitet raus, «… fällt alles»: Schichten stürzen, «FÄLLT.» bleibt liegen
//  29,5 s  harter Schnitt ins Weiss (Ref. C): Punkt → 4 Kapseln, «ZUSAMMEN»; «ANFRAGEN.» → Handy mit Anfragen
//  32,2 s  Endkarte «Folge für mehr» → «Folge ich ✓»
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { Ton as Effekt } from "../../lib/kamera";
import { Atmosphaere, Kontaktschatten, LichtSweep, STIMMUNGEN } from "./Atmosphaere";
import { floatDrehRest, floatDrift, floatRestS, floatWeg, schwebSchatten } from "../../lib/float";
import { fortschritt, kurve, overshoot } from "../../lib/bewegung";
import { flussKamera, kameraCss, Wegpunkt } from "../../lib/flussKamera";
import { SchriftenR04 } from "../r04/Look";
import { ARCHIVO } from "../r05/Look";
import { Chip, GlasGlanz, Handy, Icon, KartenArt, Knopf3D, KreisDiagramm, LogoKachel, mono, r02, Sterne, Stoppuhr, Welt, wortDunkel, wortHell, zeile } from "./Look";

const FPS = 30;
export const R02_DAUER = 962; // v3: Take D (schneller gesprochen) + 0,5 s vor «Erst» + 0,6 s vor «Folge», «Folge ich ✓» 1,5 s

// ---------- Takt (Wortzeiten Take D mit Pausen, Frame = s · 30) ----------
// dreh/schliessen/flip/fall1/fall2 sind keine Wörter: aus der alten Zeitleiste über die Wortanker umgerechnet
const T = {
  vier: 44, wichtigste: 67, siehst: 96, dreh: 82, nie: 110, schliessen: 121, eins: 130, marke: 155, flip: 169, farben: 174, schriften: 198, echte: 228,
  fall1: 254, zwei: 258, struktur: 278, fuenf: 309, klar: 335, anbietest: 353,
  fall2: 374, drei: 378, knopf: 403, anrufen: 424, buchen: 445, fertig: 460,
  und: 482, vier4: 487, liegt: 504, darunter: 511, schnell: 532, laden: 540, lokal: 557, gefunden: 566, werden: 578, daten: 596,
  laedt: 620, sie: 629, laenger: 634, als: 641, drei3: 646, sekunden: 650, mehr: 677, haelfte: 694, weg: 706,
  fehlt: 721, sie2: 732, faellt: 749, schnitt: 774, erst: 789, alle: 800, vier2: 805, zusammen: 811, bringen: 825, anfragen: 837, folge: 877, klick: 912, // take-d-pause: +0,5 s vor «Erst», +0,6 s vor «Folge»
};

const klemm = (x: number) => Math.min(1, Math.max(0, x));
const p = (f: number, a: number, d: number) => klemm((f - a) / d);
const heavy = (t: number) => 1 - Math.pow(1 - t, 3);
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeIn = (t: number) => t * t * t;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mischFarbe = (a: string, b: string, t: number) => { const x = hexRgb(a), y = hexRgb(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], t))).join(",")})`; };
const feder = (f: number, start: number, d = 13, s = 150, m = 0.8) => spring({ frame: f - start, fps: FPS, config: { damping: d, stiffness: s, mass: m } });

// ======================================================================
// Karten: 4 Schichten (Stapel) + 7 Website-Karten, die nur im Rad sind
// ======================================================================
type Pose = { cx: number; cy: number; w: number; h: number; rot: number; rx: number; op: number; z: number; ry?: number };
// v2 Fix 1: Rad zieht sich zu EINER Karte zusammen (Heavy, 0,7 s), sie fliegt ins Zentrum, dreht sich gerade und ist die Marke-Karte
const KONV = T.schliessen - 2, KONV_D = 21, FLUG = KONV + KONV_D, FLUG_D = 18, LANDUNG = FLUG + FLUG_D;
// Drehung um die Y-Achse (Heavy, 0,6 s); ab der Kante zeigt die Karte ihre Rückseite = fertige MARKE-Karte
const flugT = (f: number) => fortschritt(f, FLUG, FLUG_D, kurve.heavy);
const MARKE_AN = (() => { let f = FLUG; while (flugT(f) < 0.5) f++; return f; })();
// v2 Fix 2: Knopf-Stapel zieht sich zum Lichtpunkt zusammen (0,4 s), Punkt schiesst hoch, wird zum Spotlight, Glas fällt hinein
const PUNKT = T.und + 8, SPOT = PUNKT + 5, SPOT_D = 11, GLAS_FALL = T.darunter - 15, ZURUECK = T.weg + 3;
// v2 Prompt 3: MARKE → Lichtlinie (0,3 s) → Pause → Linie reisst auf, Struktur im Spalt (0,5 s, Whip)
const ZIEH_KURVE = Easing.bezier(0.55, 0, 0.9, 0.4);
const RISS_KURVE = Easing.bezier(0.6, 0, 0.1, 1); // Whip, aber reisst sofort sichtbar auf
const LINIE_ZU = T.fall1 - 6, LINIE = LINIE_ZU + 9, REISS = LINIE + 1, REISS_D = 13, LINIE_Y = 1000;
// v2 Prompt 8.2: Struktur → Knopf ohne Kartentausch: Kacheln saugen sich zusammen (0,4 s), die Kachel morpht
// zum Knopf, das Dunkel breitet sich vom Knopf über die Karte aus; «KNOPF.» kommt mit dem Knopf.
const SAUG = T.fall2, SAUG_D = 12, KMORPH = SAUG + SAUG_D, KMORPH_D = 14, TINTE = SAUG + 4, TINTE_D = 14, KNOPF_AN = KMORPH + 1, TAUSCH = KMORPH + KMORPH_D + 1;
const TINTE_MITTE = { x: 635, y: 515 }; // das Dunkel quillt aus der zusammengesaugten Kachel (Karten-Koordinaten)
const VERSTECKT: Pose = { cx: 540, cy: -9999, w: 10, h: 10, rot: 0, rx: 0, op: 1, z: -999 };
// Feste Lage im Fächer (wie ein echtes Deck): nichts springt beim Drehen durch eine andere Karte.
// Karte 0 (VIER/Marke) zuoberst, Glas direkt darunter (liegt über Struktur), sonst nach Abstand zu Karte 0
const RAD_Z: Record<string, number> = { s0: 0, s3: -0.5, s1: -1, e2: -1.2, s2: -2, e3: -3, e1: -3.2, e0: -4, e4: -4.2, e5: -5, e6: -6 };
const ARTEN: KartenArt[] = ["violett", "papier", "tinte", "glas"];
const RAD = { px: -640, py: 980, r: 1200, w: 820, h: 520, schritt: 13, n: 11 };
// Platz im Rad (oben → unten). Schicht-Karten: 0 VIER/Marke, 1 Struktur, 2 Knopf, 3 Glas. Extras: e0…e6
const PLATZ: (number | string)[] = ["e0", "e1", 2, "e2", 0, 1, 3, "e3", "e4", "e5", "e6"];

// Rad-Stellung k (welcher Platz in der Mitte liegt)
const radK = (f: number) => {
  // Float-Kurve (Ref. 16): 70 % des Weges in 0,6 s, dann langer Ausklang. Ziel 4,38, damit die «4» genau auf «vier»
  // in der Mitte liegt (Rest 6 % + Drift); der Überschuss wird beim Weiterdrehen abgezogen (Endstellung wie bisher).
  const anlauf = 4.38 - 6.88 * floatRestS(f / FPS);
  const drift = 0.006 * Math.max(0, f - 40); // danach langsam weiter (Ref. B)
  const dreh = 1.37 * inOut(p(f, T.dreh, 30)); // Glaskarte in die Mitte
  return anlauf + drift + dreh;
};
const radPose = (platz: number, k: number, extraSpin = 0): Pose => {
  let d = platz - k - extraSpin;
  d = ((d % RAD.n) + RAD.n * 1.5) % RAD.n - RAD.n / 2; // endloses Rad
  const winkel = d * RAD.schritt;
  const a = (winkel * Math.PI) / 180;
  const sk = 0.88 + 0.12 * Math.cos(a);
  return { cx: RAD.px + RAD.r * Math.cos(a), cy: RAD.py + RAD.r * Math.sin(a), w: RAD.w * sk, h: RAD.h * sk, rot: winkel, rx: 0, op: 1, z: -Math.abs(winkel) };
};

// Rad-Karte mit Float: Rotation startet 8° versetzt und dreht langsamer aus als das Rad, Restdrift je Karte
const radPoseF = (platz: number, f: number): Pose => {
  const ps = radPose(platz, radK(f));
  const d = floatDrift(f, platz);
  return { ...ps, cx: ps.cx + d.x, cy: ps.cy + d.y, rot: ps.rot + 8 * floatDrehRest(f) + d.r };
};
// Stapel: Fortschritt (welche Karte vorne liegt) und Rücklauf
const vorrueck = (f: number) => (f >= LINIE ? 1 : 0) + fortschritt(f, SAUG, TAUSCH - SAUG, kurve.heavy); // beide Schritte verdeckt (Lichtlinie, Knopf-Morph)
const fallT = (i: number, f: number) => {
  const start = 99999; // keine Karte fällt mehr weg
  return easeIn(p(f, start, 14));
};
const stapelPose = (q: number): Pose => {
  const s = 1 - q * 0.06;
  return { cx: 540, cy: 1050 - 70 * q, w: 900 * s, h: 900, rot: 0, rx: 0, op: 1, z: -q };
};
// Schichten flach (Ebenen-Diagramm): oben Marke, unten das Glas
const SCHICHT_Y = [700, 820, 940, 1170];
const GLAS_SCHATTEN_Y = 1405; // knapp unter der Unterkante des flach liegenden Glases (gemessen: y ≈ 1396)
const schichtPose = (i: number, f: number): Pose => {
  const oben = i < 3 ? 1 - inOut(p(f, ZURUECK, 22)) : 0; // Schichten 1–3 kommen erst zum Sturz von oben zurück
  const glasRaus = i === 3 ? easeIn(p(f, T.fehlt + 4, 20)) : 0;
  let cy = SCHICHT_Y[i] - 1300 * oben;
  let cx = 540 + 1350 * glasRaus;
  let rot = 0;
  let rx = 58;
  // Sturz: unterste zuerst, Schwerkraft
  if (i < 3) {
    const t0 = T.faellt - 4 + (2 - i) * 3;
    const t = Math.max(0, (f - t0) / FPS);
    cy += 0.5 * 4200 * t * t;
    rot += (i - 1) * 40 * t + 18 * t;
    rx += 50 * t;
    cx += (i - 1) * 260 * t;
  }
  return { cx, cy, w: 680, h: 680, rot, rx, op: 1, z: -SCHICHT_Y[i] };
};

const lerpPose = (a: Pose, b: Pose, t: number): Pose => ({
  cx: mix(a.cx, b.cx, t), cy: mix(a.cy, b.cy, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t), rot: mix(a.rot, b.rot, t), rx: mix(a.rx, b.rx, t), op: mix(a.op, b.op, t), z: mix(a.z, b.z, t), ry: mix(a.ry ?? 0, b.ry ?? 0, t),
});

// Karte 0 (VIER) ist der Anker: alle anderen ziehen sich auf sie zusammen
// Karte 0 zieht dabei in die Bildmitte (nicht oben links aus dem Bild)
const KONV_ZIEL: Pose = { cx: 540, cy: 880, w: 800, h: 508, rot: -8, rx: 0, op: 1, z: 0 };
const anker = (f: number): Pose => lerpPose(radPoseF(PLATZ.indexOf(0), Math.min(f, FLUG)), KONV_ZIEL, heavy(p(f, KONV, KONV_D)));
const flugPose = (f: number): Pose => {
  const t = flugT(f);
  const ps = lerpPose(anker(FLUG), stapelPose(0), t);
  return { ...ps, ry: t < 0.5 ? 180 * t : 180 * t - 180 }; // halbe Drehung: Kante → Rückseite = Marke
};
// Rad → zusammenziehen → Flug; Schichten 1–3 gleiten nach der Landung hinter der Marke hervor
const einlaufPose = (platz: number, i: number | null, f: number): Pose => {
  if (f < KONV) return radPoseF(platz, f);
  if (i === 0) return f < FLUG ? anker(f) : flugPose(f);
  if (f < FLUG) return lerpPose(radPoseF(platz, f), anker(f), heavy(p(f, KONV, KONV_D)));
  if (i === null) return flugPose(f);
  const q = Math.max(0, i - vorrueck(f));
  return lerpPose(flugPose(f), stapelPose(q), heavy(p(f, LANDUNG + (i - 1) * 3, 16)));
};

const schichtKartePose = (i: number, f: number): Pose => {
  if (f >= T.und) return spaetPose(i, f);
  if (i === 0 && f >= LINIE) return VERSTECKT; // Marke ist zur Lichtlinie geworden
  if (i === 1 && f >= TAUSCH) return VERSTECKT; // Struktur-Karte ist zur Knopf-Karte geworden (deckungsgleich getauscht)
  let ps = einlaufPose(PLATZ.indexOf(i), i, f);
  const fa = fallT(i, f);
  if (fa > 0) ps = { ...ps, cy: ps.cy + 1400 * fa, rot: ps.rot + (i ? -9 : 9) * fa, z: ps.z + 5 };
  return ps;
};
// ab «Und»: Knopf-Stapel (Karte 2 + Glas) → Lichtpunkt; Glas fällt flach ins Spotlight; 1–3 kommen zum Sturz zurück
const spaetPose = (i: number, f: number): Pose => {
  if (f < PUNKT && i >= 2) {
    const stapel = stapelPose(Math.max(0, i - vorrueck(f)));
    return lerpPose(stapel, { cx: 540, cy: 1020, w: 30, h: 30, rot: 0, rx: 0, op: 1, z: stapel.z }, inOut(p(f, T.und, PUNKT - T.und)));
  }
  if (i < 3) return f < ZURUECK ? VERSTECKT : schichtPose(i, f);
  if (f < GLAS_FALL) return VERSTECKT;
  const ps = schichtPose(3, f);
  return { ...ps, cy: ps.cy - 1500 * (1 - heavy(p(f, GLAS_FALL, 15))) };
};

const extraPose = (platz: number, f: number): Pose => einlaufPose(platz, null, f);

// ---------- Inhalte der Website-Karten im Rad ----------
const Nav: React.FC<{ hell?: boolean }> = ({ hell }) => (
  <div style={{ position: "absolute", left: 40, right: 40, top: 30, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <div style={{ ...zeile(28, hell ? "#fff" : r02.tinte), fontWeight: 900 }}>DEIN GYM<span style={{ color: hell ? "#B9A2FF" : r02.violett }}>.</span></div>
    <div style={{ display: "flex", gap: 22, ...zeile(20, hell ? "rgba(255,255,255,.7)" : "rgba(20,18,58,.6)"), fontWeight: 600 }}>
      <span>Training</span><span>Kurse</span><span>Preise</span><span>Kontakt</span>
    </div>
  </div>
);

const ExtraInhalt: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case "e0": // Kurse heute
      return (
        <>
          <Nav />
          <div style={{ position: "absolute", left: 40, top: 100, ...wortHell(56, 0), textShadow: "none" }}>Kurse heute</div>
          {[["07:00", "Functional", "6 Plätze"], ["12:15", "Kraft Basics", "2 Plätze"], ["18:30", "Hyrox", "voll"]].map(([z, k, pl], j) => (
            <div key={z} style={{ position: "absolute", left: 40, right: 40, top: 200 + j * 92, height: 76, borderRadius: 18, background: "#fff", display: "flex", alignItems: "center", padding: "0 26px", gap: 30, boxShadow: "0 6px 14px rgba(20,18,58,.08)" }}>
              <span style={{ ...mono(26), fontWeight: 700 }}>{z}</span><span style={{ ...zeile(30), fontWeight: 800, flex: 1 }}>{k}</span><span style={{ ...mono(22, j === 2 ? r02.rot : r02.violett) }}>{pl}</span>
            </div>
          ))}
        </>
      );
    case "e1": // Hero
      return (
        <>
          <Nav hell />
          <div style={{ position: "absolute", left: 40, top: 130, ...wortDunkel(74, 3), lineHeight: 1 }}>Krafttraining<br />in Olten.</div>
          <div style={{ position: "absolute", left: 40, top: 340, padding: "18px 34px", borderRadius: 40, background: r02.violett, ...zeile(26, "#fff"), fontWeight: 800 }}>Probetraining buchen</div>
          <div style={{ position: "absolute", left: 40, top: 432, display: "flex", alignItems: "center", gap: 14, ...zeile(24, "rgba(255,255,255,.7)") }}><Sterne farbe="#fff" /> 4,9 · 212 Bewertungen</div>
        </>
      );
    case "e2": // Farben + Schrift
      return (
        <>
          <div style={{ position: "absolute", left: 40, top: 34, ...mono(22, "rgba(20,18,58,.55)") }}>STYLEGUIDE</div>
          {[r02.tinte, r02.violett, "#B9A2FF", "#D6D6DC"].map((c, j) => (
            <div key={c} style={{ position: "absolute", left: 40 + j * 130, top: 90, width: 110, height: 110, borderRadius: 55, background: c, boxShadow: "0 10px 20px rgba(20,18,58,.18)" }} />
          ))}
          <div style={{ position: "absolute", left: 40, top: 240, ...wortHell(150, 0), textShadow: "none", textTransform: "none" }}>Aa</div>
          <div style={{ position: "absolute", left: 330, top: 250, fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 150, color: r02.violett, lineHeight: 1 }}>Aa</div>
        </>
      );
    case "e3": // Standort
      return (
        <>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.07) 2px, transparent 2px)", backgroundSize: "52px 52px" }} />
          <svg width={820} height={520} style={{ position: "absolute", inset: 0 }}>
            <path d="M -20 380 C 200 300, 380 420, 840 250" stroke="rgba(255,255,255,.22)" strokeWidth={22} fill="none" />
            <path d="M 300 -20 C 330 200, 260 380, 330 560" stroke="rgba(255,255,255,.18)" strokeWidth={14} fill="none" />
          </svg>
          <div style={{ position: "absolute", left: 300, top: 120, width: 90, height: 90, borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", background: r02.violett }} />
          <div style={{ position: "absolute", left: 420, top: 120, padding: "18px 26px", borderRadius: 20, background: "#fff" }}>
            <div style={{ ...zeile(32), fontWeight: 900, whiteSpace: "nowrap" }}>Dein Gym · Olten</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}><Sterne farbe={r02.violett} /><span style={{ ...mono(28) }}>4,9</span></div>
          </div>
        </>
      );
    case "e4": // Bewertung
      return (
        <>
          <div style={{ position: "absolute", left: 40, top: 48 }}><Sterne farbe={r02.violett} /></div>
          <div style={{ position: "absolute", left: 40, top: 130, right: 40, fontFamily: "Instrument Serif", fontSize: 76, lineHeight: 1.02, color: r02.tinte }}>«Endlich ein Gym, das sich Zeit nimmt.»</div>
          <div style={{ position: "absolute", left: 40, bottom: 40, ...mono(24, "rgba(20,18,58,.6)") }}>LEA M. · GOOGLE</div>
        </>
      );
    case "e5": // Preise
      return (
        <>
          <Nav hell />
          {[["Basic", "59"], ["Plus", "79"], ["Pro", "109"]].map(([n, pr], j) => (
            <div key={n} style={{ position: "absolute", left: 40 + j * 250, top: 110, width: 230, height: 360, borderRadius: 24, background: j === 1 ? r02.violett : "rgba(255,255,255,.08)", padding: 26, border: "2px solid rgba(255,255,255,.14)" }}>
              <div style={{ ...zeile(30, "#fff"), fontWeight: 800 }}>{n}</div>
              <div style={{ ...wortDunkel(70, 0), textShadow: "none", marginTop: 30 }}>{pr}.–</div>
              <div style={{ ...mono(20, "rgba(255,255,255,.7)"), marginTop: 8 }}>pro Monat</div>
            </div>
          ))}
        </>
      );
    default: // e6 Team
      return (
        <>
          <div style={{ position: "absolute", left: 40, top: 40, ...wortHell(60, 0), textShadow: "none" }}>Dein Team</div>
          {[0, 1, 2].map((j) => (
            <div key={j} style={{ position: "absolute", left: 40 + j * 250, top: 140, width: 230, height: 330, borderRadius: 24, background: `linear-gradient(170deg, ${["#E2E2E7", "#D8D8DE", "#E9E9ED"][j]}, #fff)`, overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 65, top: 50, width: 100, height: 100, borderRadius: 50, background: "rgba(20,18,58,.18)" }} />
              <div style={{ position: "absolute", left: 25, top: 170, width: 180, height: 200, borderRadius: "90px 90px 0 0", background: "rgba(20,18,58,.14)" }} />
            </div>
          ))}
        </>
      );
  }
};
const EXTRA_ART: Record<string, React.CSSProperties> = {
  e0: { background: "linear-gradient(160deg, #F6F6F8, #E9E9ED)" },
  e1: { background: `linear-gradient(160deg, #24204F 0%, ${r02.tinte} 60%, #0B0A24 100%)` },
  e2: { background: "linear-gradient(160deg, #FFFFFF, #EFEDF7)" },
  e3: { background: "linear-gradient(160deg, #26252E, #16151C)" },
  e4: { background: "linear-gradient(160deg, #FFFFFF, #EDEDF0)" },
  e5: { background: "linear-gradient(160deg, #26252E, #1D1C24 60%, #141319)" },
  e6: { background: "linear-gradient(160deg, #FFFFFF, #ECEAF5)" },
};

// ---------- Inhalte der Schicht-Karten ----------
// Text-Kante auf der Karte pro Szene: die Kamera zoomt verschieden stark (Marke bis 1,23, Struktur 1,27, Knopf 1,30),
// gemessen mit r02BildX: Texte stehen auf dem Bildschirm immer zwischen ca. 86 und 150 px (Aussenrand ≥ 80 px)
const KANTE_MARKE = 80, KANTE_STRUKTUR = 94, KANTE_KNOPF = 104;
const VierInhalt: React.FC<{ f: number }> = ({ f }) => {
  const puls = 1 + 0.05 * Math.max(0, 1 - Math.abs(f - T.vier - 2) / 7);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 820, height: 520 }}>
      <div style={{ position: "absolute", left: 44, top: 40, ...zeile(36, "rgba(255,255,255,.92)") }}>Jede gute Website hat</div>
      <div style={{ position: "absolute", right: 46, top: 6, ...wortDunkel(360, 9), transform: `scale(${puls})`, transformOrigin: "100% 30%" }}>4</div>
      <div style={{ position: "absolute", left: 44, bottom: 44, ...wortDunkel(84, 5) }}>Schichten.</div>
    </div>
  );
};

const FotoKarte: React.FC<{ schatten?: string }> = ({ schatten = "0 30px 50px rgba(20,10,60,.45)" }) => (
  // echtes Foto (Higgsfield, freigegeben 13.12.2026, Variante A)
  <div style={{ width: 300, height: 360, borderRadius: 18, background: "#fff", padding: 14, boxShadow: schatten }}>
    <div style={{ position: "relative", width: "100%", height: 270, borderRadius: 10, overflow: "hidden", background: "#2E1708" }}>
      <Img src={staticFile("assets/r02/foto/trainerin-a.png")} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 40%" }} />
    </div>
    <div style={{ ...mono(20, "rgba(20,18,58,.6)"), marginTop: 18 }}>ECHTES FOTO</div>
  </div>
);

const MarkeInhalt: React.FC<{ f: number }> = ({ f }) => {
  const eins = 1; // Rückseite ist sofort die fertige Marke-Karte
  const stempel = 1;
  const kachelEin = 1;
  const hin = easeIn(p(f, T.flip, T.farben - T.flip));
  const zurueck = heavy(p(f, T.farben, 8));
  const nachFlip = f >= T.farben;
  // Float-Kurve (Ref. 16): Fächer, Verschieben und Foto schnell rein, langer Ausklang, Rotation läuft nach
  const faecher = floatWeg(f - (T.farben + 4));
  const faecherDreh = floatDrehRest(f - (T.farben + 4));
  const aa = floatWeg(f - T.schriften);
  const foto = floatWeg(f - (T.echte + 2));
  const fotoDreh = floatDrehRest(f - (T.echte + 2));
  const fotoDrift = floatDrift(f, 7);
  const farbKarten = [
    { c: r02.tinte, t: "60 %", r: -14, x: -150, v: -8 },
    { c: "#F6F5FC", t: "30 %", r: -3, x: 0, v: 7 },
    { c: "#8A62F2", t: "10 %", r: 9, x: 150, v: -9 },
  ];
  return (
    <>
      <div style={{ position: "absolute", left: KANTE_MARKE, top: 50, ...zeile(46, "rgba(255,255,255,.85)"), opacity: eins, transform: `translateY(${(1 - eins) * 16}px)` }}>Eins: die</div>
      <div style={{ position: "absolute", left: KANTE_MARKE, top: 110, ...wortDunkel(150, 8), opacity: klemm(stempel * 3), transform: `scale(${mix(1.25, 1, stempel)})`, transformOrigin: "0 50%", filter: `blur(${Math.max(0, (1 - stempel) * 8)}px)` }}>Marke.</div>
      <div style={{ position: "absolute", left: KANTE_MARKE, top: 270, ...zeile(40, "rgba(255,255,255,.9)"), opacity: p(f, T.farben, 6) }}>
        Zwei Farben,<span style={{ opacity: p(f, T.schriften, 6) }}> zwei Schriften,</span>
        <br /><span style={{ opacity: p(f, T.echte, 6) }}>echte Bilder.</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 380, width: 900, height: 500, perspective: 1400 }}>
        {!nachFlip && (
          <div style={{ position: "absolute", left: 300, top: 70, transform: `rotateY(${90 * hin}deg) scale(${0.6 + 0.4 * kachelEin})`, opacity: klemm(kachelEin * 2) }}>
            <LogoKachel s={1} />
          </div>
        )}
        {nachFlip && (
          <div style={{ position: "absolute", left: 340, top: 60, width: 220, height: 300, transform: `rotateY(${-90 * (1 - zurueck)}deg)` }}>
            {farbKarten.map((k, j) => {
              const d = floatDrift(f, j + 1);
              const rot = k.r * (1 - faecherDreh) + k.v * faecherDreh + d.r; // startet versetzt, dreht langsamer aus
              return (
                <div key={k.t} style={{
                  position: "absolute", left: 0, top: 0, width: 220, height: 300, borderRadius: 22, background: k.c,
                  transform: `translateX(${k.x * faecher - aa * 120 + d.x}px) translateY(${(1 - faecher) * -8 * j + d.y}px) rotate(${rot}deg)`,
                  boxShadow: schwebSchatten(rot, 0.22, 26, 50, "20,10,60"), padding: 22, ...wortHell(56, 0), color: k.c === "#F6F5FC" ? r02.tinte : "#fff", textShadow: "none", zIndex: j,
                }}>{k.t}</div>
              );
            })}
          </div>
        )}
        {/* zwei Aa-Karten kommen gleichzeitig: aus gegenüberliegenden Ecken (oben rechts / unten links), diagonal gespiegelt */}
        {[{ y: 70, s: { ...wortHell(80, 0), textTransform: "none" as const, textShadow: "none" } }, { y: 230, s: { fontFamily: "Instrument Serif", fontStyle: "italic" as const, fontSize: 92, color: r02.violett } }].map((a, j) => {
          const start = T.schriften + j * 4;
          const rest = 1 - floatWeg(f - start);
          const vz = j ? -1 : 1; // Karte 0 von oben rechts, Karte 1 von unten links
          const d = floatDrift(f, j + 4);
          const rot = (j ? 4 : -3) + vz * 9 * floatDrehRest(f - start) + d.r;
          return (
            <div key={j} style={{
              position: "absolute", left: 640, top: a.y, width: 220, height: 140, borderRadius: 22, background: "#fff", padding: "14px 24px",
              boxShadow: schwebSchatten(rot, 0.22, 26, 50, "20,10,60"), transform: `translate(${vz * 700 * rest + d.x}px, ${-vz * 480 * rest + d.y}px) rotate(${rot}deg)`, ...a.s,
            }}>Aa</div>
          );
        })}
        {/* echte Bilder: Foto fällt von oben auf das Moodboard und landet mit Gewicht */}
        {f >= T.echte && (
          <div style={{ position: "absolute", left: 470, top: 120, transform: `translate(${fotoDrift.x}px, ${(1 - foto) * -420 + fotoDrift.y}px) rotate(${7 - 9 * fotoDreh + fotoDrift.r}deg)`, zIndex: 5 }}>
            <FotoKarte schatten={schwebSchatten(7 - 9 * fotoDreh, 0.24, 28, 54, "20,10,60")} />
          </div>
        )}
      </div>
    </>
  );
};

const KACHELN = ["Training", "Kurse", "Preise", "Team", "Standort", "Kontakt"];
const KACHEL_ZIEL = { x: 635 - 97.5, y: 515 - 65 }; // Mitte des Kachel-Rasters
// die zusammengesaugte Kachel streckt sich zum Knopf «Probetraining buchen» (Geometrie wie KnopfMorph am Anfang)
const KachelZuKnopf: React.FC<{ f: number }> = ({ f }) => {
  const m = fortschritt(f, KMORPH, KMORPH_D, kurve.heavy);
  const x = mix(KACHEL_ZIEL.x, KNOPF.x, m), y = mix(KACHEL_ZIEL.y, 290 + KNOPF.y, m);
  const w = mix(195, KNOPF.w, m), h = mix(130, KNOPF.h, m), rad = mix(20, KNOPF.h / 2, m);
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y + 19.2 * m, width: w, height: h, borderRadius: rad, background: "#2E1680" }} />
      <div style={{
        position: "absolute", left: x, top: y, width: w, height: h, borderRadius: rad, overflow: "hidden",
        background: `linear-gradient(${mix(150, 180, m)}deg, #8A62F2, ${r02.violett})`,
        boxShadow: `inset 0 ${3 * m}px 0 rgba(255,255,255,.35), 0 ${mix(14, 30, m)}px ${mix(26, 50, m)}px rgba(${mix(20, 40, m)},${mix(18, 20, m)},${mix(58, 120, m)},${mix(0.16, 0.35, m)})`,
      }}>
        {/* «Training» rollt nach oben raus, «Probetraining buchen» rollt von unten rein */}
        <div style={{ position: "absolute", left: 20, top: 16 - 120 * fortschritt(m, 0, 0.55, kurve.heavy), ...zeile(30, "#fff"), fontWeight: 800, whiteSpace: "nowrap" }}>Training</div>
        <div style={{ position: "absolute", left: 20, bottom: 18 - 120 * fortschritt(m, 0, 0.55, kurve.heavy), width: 110, height: 10, borderRadius: 5, background: "rgba(255,255,255,.4)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - fortschritt(m, 0.35, 1, kurve.heavy)) * 140}px)`, ...zeile(41.6, "#fff"), fontWeight: 800, whiteSpace: "nowrap" }}>Probetraining buchen</div>
      </div>
    </>
  );
};
const StrukturInhalt: React.FC<{ f: number }> = ({ f }) => {
  const zwei = p(f, T.zwei, 8);
  const stempel = feder(f, T.struktur, 11, 180, 0.7);
  const uhr = inOut(p(f, T.fuenf, T.anbietest - T.fuenf));
  return (
    <>
      <div style={{ position: "absolute", left: KANTE_STRUKTUR, top: 50, ...zeile(46), opacity: zwei, transform: `translateY(${(1 - zwei) * 16}px)` }}>Zwei:</div>
      <div style={{ position: "absolute", left: KANTE_STRUKTUR, top: 110, ...wortHell(98, 7), opacity: klemm(stempel * 3), transform: `scale(${mix(1.25, 1, stempel)})`, transformOrigin: "0 50%", filter: `blur(${Math.max(0, (1 - stempel) * 8)}px)` }}>Struktur.</div>
      <div style={{ position: "absolute", left: 50, top: 300, transform: `scale(${0.7 + 0.3 * feder(f, T.zwei + 8, 14, 120, 1)})`, opacity: p(f, T.zwei + 6, 8) }}>
        <Stoppuhr d={330} sek={Math.min(5, Math.floor(uhr * 5.999))} anteil={uhr} />
      </div>
      <div style={{ position: "absolute", left: KANTE_STRUKTUR, top: 790, ...zeile(40), opacity: p(f, T.fuenf, 8) }}>
        In 5 Sekunden klar, was du anbietest.
      </div>
      {/* Übergang zum Knopf: Dunkel breitet sich vom Knopf aus, darüber schon die Knopf-Texte */}
      {f >= TINTE && <div style={{ position: "absolute", inset: 0, background: KartenGrund.tinte, clipPath: `circle(${(860 * fortschritt(f, TINTE, TINTE_D, kurve.heavy)).toFixed(1)}px at ${TINTE_MITTE.x}px ${TINTE_MITTE.y}px)` }} />}
      {f >= KNOPF_AN - 4 && <KnopfInhalt f={f} ohneKnopf={f < KMORPH + KMORPH_D} />}
      {f >= KMORPH && f < KMORPH + KMORPH_D && <KachelZuKnopf f={f} />}
      {f < KMORPH && [1, 2, 3, 4, 5, 0].map((j) => {
        const k = KACHELN[j];
        // Float-Kurve (Ref. 16): Kacheln schweben herein (je zwei gleichzeitig aus gegenüberliegenden Ecken, diagonal
        // gespiegelt), sortieren sich mit Float ins Raster, Rotation läuft nach, Restdrift bis zum Zusammensaugen
        const ein = T.zwei + 10 + j * 2, sort = T.fuenf + 4 + j * 4;
        const einRest = 1 - floatWeg(f - ein);
        const ord = floatWeg(f - sort);
        const saug = fortschritt(f, SAUG, SAUG_D, kurve.heavy);
        const gx = 430 + (j % 2) * 215, gy = 300 + Math.floor(j / 2) * 150; // Platz im Raster
        const ux = [500, 690, 420, 640, 520, 700][j], uy = [520, 300, 700, 600, 330, 450][j], ur = [-18, 12, 8, -10, 22, -6][j];
        // gerade von oben rechts, ungerade von unten links (diagonal gespiegelt); kurzer Weg, damit keine Kachel
        // über «Struktur.» oder die Stoppuhr fliegt
        const vz = j % 2 ? -1 : 1;
        const d = floatDrift(f, j + 10);
        const ruhe = 1 - saug; // beim Zusammensaugen keine Restdrift (Morph bleibt knackig)
        const rotEin = ur + vz * 8 * floatDrehRest(f - ein);
        const rot = (mix(rotEin, 0, 1 - floatDrehRest(f - sort)) + d.r) * ruhe; // beim Saugen gerade, wie der Knopf-Morph erwartet
        return (
          <div key={k} style={{
            position: "absolute", left: mix(mix(ux + vz * 140 * einRest, gx, ord) + d.x, KACHEL_ZIEL.x, saug), top: mix(mix(uy - vz * 100 * einRest, gy, ord) + d.y, KACHEL_ZIEL.y, saug), width: 195, height: 130, borderRadius: 20,
            background: j === 0 ? `linear-gradient(150deg, #8A62F2, ${r02.violett})` : "#fff", boxShadow: schwebSchatten(rot, 0.18, 24, 46, "20,18,58"),
            transform: `rotate(${rot}deg)`, padding: "16px 20px", ...zeile(30, j === 0 ? "#fff" : r02.tinte), fontWeight: 800,
            opacity: p(f, ein, 6),
          }}>
            {k}
            <div style={{ position: "absolute", left: 20, bottom: 18, width: 110, height: 10, borderRadius: 5, background: j === 0 ? "rgba(255,255,255,.4)" : "rgba(20,18,58,.12)" }} />
          </div>
        );
      })}
    </>
  );
};

// Knopf-Szene (v2): Klick staucht auf 96 % und federt zurück → Knopf streckt sich zum Handy-Screen
// (Lila bleibt als Header) → «Termin angefragt» ploppt aus der Stelle, an der der Knopf war.
const KLICK = T.anrufen, MORPH = T.buchen - 2, MORPH_D = 15, TOAST = T.fertig - 6;
const KNOPF = { x: 130, y: 150, w: 640, h: 134.4 }; // Knopf-Fläche (Box-Koordinaten)
const HANDY = { x: 335, y: -30, w: 230, h: 471.5, rand: 8 }; // Handy (wie bisher)
const HANDY_ZEILEN = ["7 Tage gratis testen.", "Mo–So · 6–22 Uhr"];
const KnopfMorph: React.FC<{ f: number; ein: number }> = ({ f, ein }) => {
  const tipp = f - KLICK;
  const druck = tipp < 0 ? 1 : tipp < 3 ? mix(1, 0.96, kurve.land(tipp / 3)) : 0.96 + 0.04 * feder(f, KLICK + 3, 9, 240, 0.6);
  const t = fortschritt(f, MORPH, MORPH_D, kurve.heavy);
  const w = mix(KNOPF.w, HANDY.w, t);
  const h = mix(KNOPF.h, HANDY.h, t);
  const x = 450 - w / 2;
  const y = mix(KNOPF.y, HANDY.y, t);
  const rad = mix(KNOPF.h / 2, HANDY.w * 0.16, t);
  const rand = HANDY.rand * t;
  const kopf = mix(100, 44, t); // Lila-Anteil des Screens: ganzer Knopf → Header
  const inhalt = (d: number) => heavy(p(f, MORPH + 9 + d, 8)); // Handy-Inhalte schieben sich hinein
  // Label «Probetraining buchen» wandert vom Knopf in den Header und wird zur Pille
  const lx = mix(450, HANDY.x + HANDY.rand + 16 + 76, t);
  const ly = mix(KNOPF.y + KNOPF.h / 2, HANDY.y + HANDY.rand + 150 + 15, t);
  const lf = mix(41.6, 13, t);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 900, height: 480, transform: `scale(${(0.5 + 0.5 * ein) * druck})`, transformOrigin: "450px 217px", opacity: klemm(ein * 2) }}>
      {/* Unterseite des 3D-Knopfs, verschwindet beim Strecken hinter der Fläche */}
      <div style={{ position: "absolute", left: x, top: y + 19.2 * (1 - t), width: w, height: h, borderRadius: rad, background: "#2E1680" }} />
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: rad, background: "#0B0A1E", padding: rand, boxShadow: `0 ${30 + 20 * t}px ${50 + 30 * t}px rgba(40,20,120,.35), inset 0 0 0 2px rgba(255,255,255,${0.18 * t})` }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: Math.max(0, rad - rand), overflow: "hidden", background: "#F6F5FC" }}>
          <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: `${kopf}%`, background: `linear-gradient(180deg, ${mischFarbe("#8A62F2", r02.tinte, t)}, ${mischFarbe(r02.violett, r02.tinte, t)})`, boxShadow: `inset 0 ${3 * (1 - t)}px 0 rgba(255,255,255,.35)` }}>
            <div style={{ position: "absolute", left: 16, top: 26, ...zeile(15, "#fff"), fontWeight: 900, transform: `translateY(${(1 - inhalt(0)) * -40}px)` }}>DEIN GYM<span style={{ color: "#D9CCFF" }}>.</span></div>
            <div style={{ position: "absolute", left: 16, top: 70, ...zeile(24, "#fff"), fontWeight: 900, lineHeight: 1.05, transform: `translateX(${(1 - inhalt(2)) * -230}px)` }}>Krafttraining<br />in Olten.</div>
          </div>
          {/* Website-Ausschnitt statt Platzhalter: Bild + zwei Textzeilen */}
          <div style={{ position: "absolute", left: 16, right: 16, top: 214, height: 118, borderRadius: 12, overflow: "hidden", background: "#2E1708", transform: `translateY(${(1 - inhalt(3)) * 260}px)` }}>
            <Img src={staticFile("assets/r02/foto/trainerin-a.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 35%" }} />
          </div>
          {HANDY_ZEILEN.map((z, j) => <div key={z} style={{ position: "absolute", left: 16, top: 346 + j * 22, ...zeile(13, j ? "rgba(20,18,58,.6)" : r02.tinte), fontWeight: j ? 500 : 700, whiteSpace: "nowrap", transform: `translateY(${(1 - inhalt(5 + j * 2)) * 260}px)` }}>{z}</div>)}
        </div>
      </div>
      <div style={{ position: "absolute", left: lx, top: ly, transform: "translate(-50%, -50%)", padding: `${8 * t}px ${14 * t}px`, borderRadius: 20, background: `rgba(108,63,212,${t})`, ...zeile(lf, "#fff"), fontWeight: 800, whiteSpace: "nowrap" }}>Probetraining buchen</div>
      {/* Finger-Tipp: Kreis drückt, Ring läuft aus */}
      {tipp > -10 && tipp < 20 && (
        <>
          <div style={{ position: "absolute", left: KNOPF.x + 440 - 45, top: KNOPF.y + 75 - 45, width: 90, height: 90, borderRadius: 45, background: "rgba(255,255,255,.55)", transform: `scale(${tipp >= 0 && tipp < 6 ? 0.8 : 1})`, opacity: klemm((tipp + 10) / 5) * (1 - p(tipp, 8, 8)) }} />
          <div style={{ position: "absolute", left: KNOPF.x + 440 - 45, top: KNOPF.y + 75 - 45, width: 90, height: 90, borderRadius: 45, border: "4px solid rgba(255,255,255,.8)", transform: `scale(${1 + 2.2 * p(tipp, 0, 16)})`, opacity: tipp >= 0 ? 1 - p(tipp, 0, 16) : 0 }} />
        </>
      )}
    </div>
  );
};

const KnopfInhalt: React.FC<{ f: number; ohneKnopf?: boolean }> = ({ f, ohneKnopf }) => {
  const drei = p(f, KNOPF_AN - 2, 8);
  const stempel = feder(f, KNOPF_AN, 11, 180, 0.7); // «KNOPF.» gleichzeitig mit dem Knopf
  const knopfEin = 1; // der Knopf entsteht aus der Kachel (Struktur-Szene)
  const toast = overshoot(f, TOAST, 12, 1.06); // Land-Kurve mit leichtem Overshoot
  const woerter: [string, number][] = [["Anrufen,", T.anrufen], ["buchen,", T.buchen], ["fertig.", T.fertig]];
  return (
    <>
      <div style={{ position: "absolute", left: KANTE_KNOPF, top: 50, ...zeile(46, "rgba(255,255,255,.85)"), opacity: drei, transform: `translateY(${(1 - drei) * 16}px)` }}>Drei: ein</div>
      <div style={{ position: "absolute", left: KANTE_KNOPF, top: 110, ...wortDunkel(150, 8), opacity: klemm(stempel * 3), transform: `scale(${mix(1.25, 1, stempel)})`, transformOrigin: "0 50%", filter: `blur(${Math.max(0, (1 - stempel) * 8)}px)` }}>Knopf.</div>
      <div style={{ position: "absolute", left: 0, top: 290, width: 900, height: 480 }}>
        {!ohneKnopf && <KnopfMorph f={f} ein={knopfEin} />}
        {!ohneKnopf && f >= TOAST && (
          // ploppt aus der Knopf-Mitte (450, 217) an seinen Platz unter dem Knopf (Knopf bleibt frei, rechter Rand ≥ 80 px)
          <div style={{ position: "absolute", left: 400, top: 250, transform: `translate(${(1 - toast) * -155}px, ${(1 - toast) * -71}px) scale(${mix(0.15, 1, toast)}) rotate(${mix(-8, 4, toast)}deg)`, transformOrigin: "205px 38px", opacity: klemm(toast * 5) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 26px", borderRadius: 24, background: "#fff", boxShadow: "0 24px 40px rgba(10,5,40,.45)", ...zeile(32), fontWeight: 800, whiteSpace: "nowrap" }}>
              <Icon name="hakenKreis" farbe={r02.violett} />Termin angefragt
            </div>
          </div>
        )}
      </div>
      <div style={{ position: "absolute", left: KANTE_KNOPF, top: 790, ...zeile(46, "#fff"), display: "flex", gap: 16 }}>
        {woerter.map(([w, t]) => {
          const e = heavy(p(f, t, 8));
          return <span key={w} style={{ opacity: e, transform: `translateY(${(1 - e) * 20}px)`, display: "inline-block" }}>{w}</span>;
        })}
      </div>
    </>
  );
};

const NieInhalt: React.FC<{ f: number }> = ({ f }) => {
  const t = heavy(p(f, T.nie - 4, 12));
  const woerter: [string, number][] = [["Die", T.wichtigste], ["wichtigste", T.wichtigste + 3], ["siehst", T.siehst], ["du", T.siehst + 9]];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 820, height: 520 }}>
      <div style={{ position: "absolute", right: 44, top: 40, ...zeile(36), display: "flex", gap: 11 }}>{/* rechts: links oben liegt die «4»-Karte darüber */}
        {woerter.map(([w, z]) => {
          const e = heavy(p(f, z, 9));
          return <span key={w} style={{ display: "inline-block", opacity: e, transform: `translateY(${(1 - e) * 16}px)`, filter: `blur(${(1 - e) * 6}px)` }}>{w}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 40, top: 150, ...wortHell(300, 0), color: `rgba(255,255,255,${0.92 * t})`, filter: `blur(${(1 - t) * 10}px)` }}>Nie.</div>
    </div>
  );
};

const LABEL = ["Marke", "Struktur", "Knopf", "Fundament"];
const SchichtInhalt: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const imStapel = f >= MARKE_AN ? 1 : 0; // Wechsel, während Karte 0 auf der Kante steht
  const q = Math.max(0, i - vorrueck(f));
  const vorne = q <= 0.001 ? 1 : 0; // Karte liegt vorne → volle Szene (Wechsel immer verdeckt)
  const flach = f >= PUNKT ? 1 : 0; // ab dem Lichtpunkt nur noch flache Schichten
  const dunkel = i === 0 || i === 2;
  const streifen = imStapel * (1 - vorne) * (1 - flach);
  const glasLabel = i === 3 ? 1 - p(f, T.schnell + 8, 10) * (1 - p(f, T.weg + 8, 12)) : 1;
  return (
    <>
      {i === 0 && f < MARKE_AN && <VierInhalt f={f} />}
      {i === 3 && f < MARKE_AN && <NieInhalt f={f} />}
      {/* Rad-Inhalte der Schicht-Karten (fallen beim Schliessen weg) */}
      {i === 1 && <div style={{ position: "absolute", left: 0, top: 0, width: 820, height: 520, opacity: 1 - imStapel }}><Nav /><StrukturVorschau /></div>}
      {i === 2 && <div style={{ position: "absolute", left: 0, top: 0, width: 820, height: 520, opacity: 1 - imStapel }}><Nav hell /><div style={{ position: "absolute", left: 120, top: 180 }}><Knopf3D w={580} text="Probetraining buchen" /></div></div>}
      {/* Szene, wenn die Karte vorne liegt */}
      <div style={{ position: "absolute", inset: 0, opacity: vorne * imStapel * (1 - flach) }}>
        {i === 0 && f >= MARKE_AN && <MarkeInhalt f={f} />}
        {i === 1 && f >= T.zwei - 4 && <StrukturInhalt f={f} />}
        {i === 2 && f >= T.drei - 4 && <KnopfInhalt f={f} />}
      </div>
      {/* Streifen-Beschriftung hinten im Stapel */}
      {i < 3 && <div style={{ position: "absolute", left: 44, top: 14, ...(dunkel ? wortDunkel(40, 2) : wortHell(40, 2)), opacity: streifen }}>{LABEL[i]}</div>}
      {/* flach liegend: Schicht-Name gross */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 680, paddingTop: 230, paddingLeft: 60, textAlign: "left", opacity: flach * glasLabel }}>
        <div style={{ ...mono(40, i === 1 ? "rgba(20,18,58,.6)" : "rgba(255,255,255,.75)") }}>0{i + 1}</div>
        <div style={{ ...(i === 1 ? wortHell(96, 5) : wortDunkel(96, 5)), fontSize: i === 3 ? 70 : 96, whiteSpace: "nowrap", ...(i === 3 ? { color: "rgba(255,255,255,.92)" } : {}) }}>{LABEL[i]}</div>
      </div>
    </>
  );
};

const StrukturVorschau: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 40, top: 100, width: 460, height: 190, borderRadius: 18, background: `linear-gradient(150deg, #8A62F2, ${r02.violett})`, padding: 24, ...zeile(40, "#fff"), fontWeight: 900 }}>Training</div>
    {["Kurse", "Preise", "Team", "Kontakt"].map((k, j) => (
      <div key={k} style={{ position: "absolute", left: j < 2 ? 520 : 40 + (j - 2) * 240, top: j < 2 ? 100 + j * 100 : 310, width: j < 2 ? 260 : 220, height: j < 2 ? 90 : 150, borderRadius: 18, background: "#fff", boxShadow: "0 8px 16px rgba(20,18,58,.1)", padding: "16px 20px", ...zeile(28), fontWeight: 800 }}>{k}</div>
    ))}
    <div style={{ position: "absolute", left: 520, top: 310, width: 260, height: 150, borderRadius: 18, border: "3px dashed rgba(20,18,58,.18)" }} />
  </>
);

const KartenGrund: Record<KartenArt, string> = {
  violett: `linear-gradient(160deg, #27262F 0%, ${r02.graphit} 55%, #141319 100%)`, // Design-Durchgang: neutral dunkel (Name bleibt)
  papier: `linear-gradient(160deg, #FFFFFF 0%, ${r02.papier} 60%, #E9E7F4 100%)`,
  tinte: `linear-gradient(160deg, #24204F 0%, ${r02.tinte} 55%, #0B0A24 100%)`,
  glas: "linear-gradient(135deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,.10) 38%, rgba(255,255,255,.04) 60%, rgba(255,255,255,.30) 100%)",
};

const KartenRahmen: React.FC<{ ps: Pose; glas?: boolean; grund: string; f: number; dunkleWelt: number; children: React.ReactNode }> = ({ ps, glas, grund, f, dunkleWelt, children }) => (
  <div style={{
    position: "absolute", left: ps.cx - ps.w / 2, top: ps.cy - ps.h / 2, width: ps.w, height: ps.h, borderRadius: 34, overflow: "hidden", opacity: ps.op,
    transform: `rotate(${ps.rot}deg) rotateY(${ps.ry ?? 0}deg) rotateX(${ps.rx}deg)`,
    boxShadow: glas
      ? `0 30px 60px rgba(40,42,60,.14), inset 0 0 0 2px rgba(255,255,255,.85), inset 0 2px 0 #fff`
      : (() => {
          const st = p(f, FLUG, LANDUNG - FLUG); // 0 = schwebt im Rad, 1 = steht im Stapel
          return `${schwebSchatten(ps.rot, 0.2 * (1 - st))}, 0 40px 70px rgba(40,42,60,${(0.3 * st).toFixed(3)}), 0 8px 18px rgba(40,42,60,${(0.18 * st).toFixed(3)}), inset 0 2px 0 rgba(255,255,255,.25)`;
        })(),
    background: glas ? `linear-gradient(135deg, rgba(255,255,255,${0.42 + 0.2 * dunkleWelt}) 0%, rgba(255,255,255,${0.1 + 0.12 * dunkleWelt}) 38%, rgba(255,255,255,${0.04 + 0.1 * dunkleWelt}) 60%, rgba(255,255,255,.30) 100%)` : grund,
    backdropFilter: glas ? "blur(5px) saturate(1.2)" : undefined,
  }}>
    {glas && <GlasGlanz pos={0.15 + 0.7 * ((f % 150) / 150)} />}
    {children}
  </div>
);

// ======================================================================
// Glas als Held: Lichtebenen steigen aus dem Glas, Ladezeit → Kreis 53 %
// ======================================================================
const HELLGLAS: React.CSSProperties = {
  background: "linear-gradient(135deg, rgba(255,255,255,.96), rgba(240,240,244,.9))", boxShadow: "0 16px 32px rgba(10,5,40,.28), inset 0 2px 0 #fff", borderRadius: 30,
};
// Ebenen und Ladezeit-Karte liegen innerhalb der Glaskanten (Glas oben ca. x 234–846)
const EBENE_X = 250, EBENE_W = 580;
const Ebene: React.FC<{ f: number; start: number; y: number; label: string; children: React.ReactNode; aus: number }> = ({ f, start, y, label, children, aus }) => {
  const e = feder(f, start, 14, 120, 1);
  return (
    <div style={{ position: "absolute", left: EBENE_X, top: mix(1180, y, e), width: EBENE_W, height: 150, boxSizing: "border-box", transform: `perspective(1400px) rotateX(${(1 - e) * 80}deg) scale(${mix(0.7, 1, e) * (1 - 0.3 * aus)})`, opacity: klemm(e * 3) * (1 - aus), padding: "20px 30px", ...HELLGLAS }}>
      <div style={{ ...mono(28, "rgba(20,18,58,.55)") }}>{label}</div>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 14, ...zeile(38), fontWeight: 800, whiteSpace: "nowrap" }}>{children}</div>
    </div>
  );
};

// Knopf-Stapel → heller Punkt → schiesst nach oben (wird zum Spotlight)
const Lichtpunkt: React.FC<{ f: number }> = ({ f }) => {
  if (f < T.und + 2 || f >= SPOT + 1) return null;
  const zu = inOut(p(f, T.und, PUNKT - T.und));
  const an = p(f, T.und + 1, 4);
  const schuss = easeIn(p(f, PUNKT, SPOT - PUNKT));
  const d = mix(320, 66, zu);
  const w = d * (1 - 0.45 * schuss);
  const h = d + 300 * schuss; // Lichtspur beim Hochschiessen
  const cy = 1020 - 1750 * schuss;
  return (
    <div style={{
      position: "absolute", left: 540 - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: 999, opacity: an,
      background: "radial-gradient(closest-side, #FBF9FF 0%, #E6DCFF 38%, rgba(184,156,255,.9) 68%, rgba(184,156,255,0) 100%)",
      boxShadow: `0 0 ${30 + 20 * zu}px ${8 + 8 * zu}px rgba(214,200,255,.85), 0 0 ${90 + 50 * zu}px ${24 + 20 * zu}px rgba(138,98,242,${0.5 + 0.4 * zu})`,
    }} />
  );
};

const GlasHeld: React.FC<{ f: number }> = ({ f }) => {
  if (f < T.schnell - 2 || f > T.weg + 34) return null;
  const zurueck = inOut(p(f, T.weg + 2, 16)); // alles sinkt zurück ins Glas (53 % steht max. 1,2 s)
  const ladeAus = inOut(p(f, T.laedt - 2, 10)); // obere Ebene wird zur grossen Ladezeit-Karte
  const andereAus = inOut(p(f, T.laedt, 12));
  const sek = mix(1.0, 3.2, inOut(p(f, T.laedt + 4, 44)));
  const balken = (s: number) => Math.min(1, s / 4);
  const gross = feder(f, T.laedt + 2, 14, 120, 1);
  const kreis = heavy(p(f, T.mehr - 2, 30));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: 1 - zurueck, transform: `translateY(${zurueck * 200}px) scale(${1 - 0.3 * zurueck})`, transformOrigin: "540px 1190px" }}>
      {f < T.laedt + 8 && (
        <Ebene f={f} start={T.schnell} y={650} label="LADEZEIT · HANDY" aus={ladeAus}>
          <div style={{ flex: 1, height: 18, borderRadius: 9, background: "rgba(20,18,58,.1)" }}><div style={{ width: `${balken(1) * 100 * p(f, T.schnell + 4, 14)}%`, height: 18, borderRadius: 9, background: r02.gruen }} /></div>
          <span style={{ ...mono(40), fontWeight: 700 }}>1,0 s</span>
        </Ebene>
      )}
      <Ebene f={f} start={T.schnell + 8} y={830} label="LOKAL GEFUNDEN" aus={andereAus}>
        <Icon name="pin" /> <span style={{ flex: 1 }}>Dein Gym · Olten</span> <Icon name="stern" farbe={r02.violett} gefuellt /><span style={{ ...mono(28), fontWeight: 700 }}>4,9</span>
      </Ebene>
      <Ebene f={f} start={T.schnell + 14} y={1010} label="DATENSCHUTZ" aus={andereAus}>
        <Icon name="schloss" /> <span>revDSG</span> <Icon name="hakenKreis" farbe={r02.violett} />
      </Ebene>
      {/* Ladezeit gross: Balken läuft über 3 s, wird rot; Kreis 53 % */}
      {f >= T.laedt && (
        <div style={{ position: "absolute", left: EBENE_X, top: 600, width: EBENE_W, height: 640, boxSizing: "border-box", padding: "34px 40px", ...HELLGLAS, transform: `perspective(1400px) rotateY(${(1 - gross) * -70}deg) scale(${0.85 + 0.15 * gross})`, opacity: klemm(gross * 2.5) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", ...mono(28, "rgba(20,18,58,.55)") }}><span>LADEZEIT · HANDY</span><span style={{ ...mono(40, sek > 3 ? r02.rot : r02.tinte), fontWeight: 700 }}>{sek.toFixed(1).replace(".", ",")} s</span></div>
          <div style={{ position: "relative", marginTop: 18, height: 22, borderRadius: 11, background: "rgba(20,18,58,.1)" }}>
            <div style={{ position: "absolute", left: 0, top: 0, height: 22, borderRadius: 11, width: `${balken(Math.min(sek, 3)) * 100}%`, background: r02.gruen }} />
            {sek > 3 && <div style={{ position: "absolute", left: "75%", top: 0, height: 22, borderRadius: "0 11px 11px 0", width: `${(balken(sek) - 0.75) * 100}%`, background: r02.rot }} />}
            <div style={{ position: "absolute", left: "75%", top: -14, width: 4, height: 50, background: r02.tinte, opacity: 0.6 }} />
            <div style={{ position: "absolute", left: "75%", top: 42, transform: "translateX(-50%)", ...mono(28), whiteSpace: "nowrap" }}>3 s</div>
          </div>
          <div style={{ position: "absolute", left: 40, top: 140, opacity: p(f, T.mehr - 4, 8) }}>
            <KreisDiagramm d={280} anteil={0.53 * kreis} text={`${Math.round(53 * kreis)} %`} />
          </div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 446, textAlign: "left", ...zeile(34), opacity: p(f, T.laedt + 10, 8) }}>springen ab, wenn die Seite über 3 s lädt.</div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 552, textAlign: "left", ...mono(28, "rgba(20,18,58,.5)"), opacity: p(f, T.laedt + 14, 8) }}>Quelle: Google, 2016</div>
        </div>
      )}
    </div>
  );
};

// ======================================================================
// Kamera K06 (eine Bahn für das ganze Reel)
// ======================================================================
const WEGE: Wegpunkt[] = [
  { f: 0, s: 1.0, cx: 540, cy: 960, rot: -2 },
  { f: 46, s: 1.03, cx: 545, cy: 965, rot: 0 },
  { f: 106, s: 1.05, cx: 560, cy: 985, rot: 1 },
  { f: 139, s: 1.0, cx: 540, cy: 990 },
  { f: 167, s: 1.05, cx: 540, cy: 1010 },
  { f: 241, s: 1.12, cx: 540, cy: 1045 },
  { f: 267, s: 1.07, cx: 540, cy: 1035 },
  { f: 366, s: 1.12, cx: 540, cy: 1045 },
  { f: 392, s: 1.06, cx: 540, cy: 1030 },
  { f: 472, s: 1.12, cx: 540, cy: 1045 },
  { f: 495, s: 0.96, cx: 540, cy: 880 },
  { f: 526, s: 0.98, cx: 540, cy: 940 },
  { f: 566, s: 1.06, cx: 540, cy: 990 },
  { f: 620, s: 1.08, cx: 540, cy: 960 },
  { f: 706, s: 1.12, cx: 540, cy: 940 },
  { f: 735, s: 0.98, cx: 540, cy: 900 },
  { f: 768, s: 1.04, cx: 540, cy: 960 },
  { f: 962, s: 1.06, cx: 540, cy: 960 },
];
const KAMERA = flussKamera(WEGE, R02_DAUER, { glaettung: 9, drift: 0.008 });

// ======================================================================
// Welten (Bildschirm-Ebene): Lavendel → Raster → Bänder → Violett satt → Weiss
// ======================================================================
// ---------- Lichtlinie / Riss (Signatur, 1× im Reel) ----------
const rissE = (f: number) => fortschritt(f, REISS, REISS_D, RISS_KURVE);
// halbe Spalthöhe an Stelle x: reisst in der Mitte zuerst auf, die Enden folgen
const spalt = (f: number, x: number) => {
  const e = rissE(f);
  const u = Math.min(1, Math.abs(x - 540) / 470);
  return 1150 * e * (1 - (1 - e) * 0.85 * u * u);
};
const XS = [60, 140, 220, 300, 380, 460, 540, 620, 700, 780, 860, 940, 1020];
// Spalt als Polygon; abb bildet Welt-Koordinaten ab (für die Bildschirm-Ebene mit der Kamera)
const spaltPolygon = (f: number, abb: (x: number, y: number) => [number, number] = (x, y) => [x, y]) => {
  const pt = (x: number, y: number) => abb(x, y).map((v) => `${v.toFixed(1)}px`).join(" ");
  const oben = [pt(-3000, LINIE_Y - spalt(f, 1020)), ...XS.map((x) => pt(x, LINIE_Y - spalt(f, x))), pt(4000, LINIE_Y - spalt(f, 1020))];
  const unten = [pt(4000, LINIE_Y + spalt(f, 1020)), ...[...XS].reverse().map((x) => pt(x, LINIE_Y + spalt(f, x))), pt(-3000, LINIE_Y + spalt(f, 1020))];
  return `polygon(${[...oben, ...unten].join(", ")})`;
};
const LICHT_KERN = "#FBF9FF";
const LICHT_GLUT = "drop-shadow(0 0 6px rgba(246,242,255,1)) drop-shadow(0 0 16px rgba(176,148,255,.95)) drop-shadow(0 0 44px rgba(124,77,255,.5))";
const Lichtlinie: React.FC<{ f: number }> = ({ f }) => {
  if (f < LINIE - 3 || f > REISS + REISS_D + 2) return null;
  if (f < REISS) {
    // dünne helle Linie, breitet sich in der Pause leicht aus
    const w = mix(900, 980, inOut(p(f, LINIE, REISS - LINIE)));
    return (
      <div style={{ position: "absolute", left: 540 - w / 2, top: LINIE_Y - 4, width: w, height: 8, borderRadius: 4, opacity: p(f, LINIE - 3, 3), filter: LICHT_GLUT,
        background: `linear-gradient(90deg, rgba(251,249,255,0), ${LICHT_KERN} 10%, #fff 50%, ${LICHT_KERN} 90%, rgba(251,249,255,0))` }} />
    );
  }
  // zwei Lichtränder öffnen sich nach oben und unten (Streifen werden mit dem Tempo länger = Bewegungsunschärfe)
  const tempo = Math.min(1, (rissE(f + 1) - rissE(f - 1)) * 4);
  const dicke = 7 + 26 * tempo;
  const rand = (vz: number) => `M ${[20, ...XS, 1060].map((x) => `${x} ${LINIE_Y + vz * spalt(f, Math.min(1020, Math.max(60, x)))}`).join(" L ")}`;
  return (
    <svg width={1080} height={3000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: LICHT_GLUT }}>
      <defs>
        <linearGradient id="r02-riss" gradientUnits="userSpaceOnUse" x1="20" x2="1060" y1="0" y2="0">
          <stop offset="0" stopColor={LICHT_KERN} stopOpacity="0" /><stop offset=".12" stopColor={LICHT_KERN} /><stop offset=".88" stopColor={LICHT_KERN} /><stop offset="1" stopColor={LICHT_KERN} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[-1, 1].map((vz) => <path key={vz} d={rand(vz)} stroke="url(#r02-riss)" strokeWidth={dicke} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
    </svg>
  );
};
// Stapel-Ebene: zieht sich zur Linie zusammen, ist in der Pause weg, erscheint dann im Spalt
const stapelStil = (f: number): React.CSSProperties | null => {
  if (f >= LINIE_ZU && f < LINIE) {
    const t = fortschritt(f, LINIE_ZU, LINIE - LINIE_ZU, ZIEH_KURVE); // bleibt lange Karte, wird erst am Ende zur Linie (kurze graue Phase)
    return { transform: `scaleY(${mix(1, 0.006, t)})`, transformOrigin: `540px ${LINIE_Y}px`, filter: `brightness(${1 + 3.5 * t}) saturate(${1 - 0.8 * t})` };
  }
  if (f >= LINIE && f < REISS) return null;
  if (f >= REISS && f < REISS + REISS_D) {
    const tempo = rissE(f + 1) - rissE(f - 1);
    return { clipPath: spaltPolygon(f), filter: `blur(${Math.min(3, tempo * 9).toFixed(2)}px)` };
  }
  return {};
};

const Welten: React.FC<{ f: number; kam: { s: number; cx: number; cy: number; rot?: number } }> = ({ f, kam }) => {
  const raster = 1;
  const th = ((kam.rot ?? 0) * Math.PI) / 180;
  const aufBild = (x: number, y: number): [number, number] => {
    const dx = (x - kam.cx) * kam.s, dy = (y - kam.cy) * kam.s;
    return [540 + dx * Math.cos(th) - dy * Math.sin(th), 960 + dx * Math.sin(th) + dy * Math.cos(th)];
  };
  const rasterClip = f < REISS || f >= TINTE + TINTE_D + 4 ? null : f < REISS + REISS_D ? spaltPolygon(f, aufBild) : undefined;
  const [kx, ky] = aufBild(90 + TINTE_MITTE.x, 600 + TINTE_MITTE.y); // Kachel-Mitte auf dem Bildschirm
  const baenderClip = f < TINTE ? null : f < TINTE + TINTE_D + 4 ? `circle(${(2400 * fortschritt(f, TINTE, TINTE_D + 4, kurve.heavy)).toFixed(1)}px at ${kx.toFixed(1)}px ${ky.toFixed(1)}px)` : undefined;
  const spot = heavy(p(f, SPOT, SPOT_D));
  const voll = f >= SPOT + SPOT_D;
  const a = 30 + 900 * spot; // halbe Breite oben (Lichtquelle)
  const b = 160 + 1400 * spot; // halbe Breite unten
  const kegel = (k: number) => `polygon(${540 - a * k}px -80px, ${540 + a * k}px -80px, ${540 + b * k}px 2000px, ${540 - b * k}px 2000px)`;
  return (
    <>
      {/* Lebendige Hintergründe: jede Welt mit eigener Atmosphäre (Lichtflecken, Lichteinfall) und Parallaxe (40 %),
          beide werden mit ihrer Welt geschnitten (Riss, Kreis, Spotlight), nie überblendet */}
      {!voll && <AbsoluteFill style={{ transform: hgParallaxe(f, kam), transformOrigin: "540px 960px" }}><Welt ton="lavendel" licht={0.15 + 0.7 * (0.5 + 0.5 * Math.sin(f / 70))} /><Atmosphaere f={f} s={STIMMUNGEN.rad} /></AbsoluteFill>}
      {!voll && rasterClip !== null && <AbsoluteFill style={{ opacity: raster, clipPath: rasterClip }}><AbsoluteFill style={{ transform: hgParallaxe(f, kam), transformOrigin: "540px 960px" }}><Welt ton="raster" licht={0.5 + 0.4 * Math.sin(f / 60)} phase={f / 30} /><Atmosphaere f={f} s={STIMMUNGEN.struktur} /><LichtSweep f={f} start={REISS} farbe="217,204,255" /></AbsoluteFill></AbsoluteFill>}
      {!voll && baenderClip !== null && <AbsoluteFill style={{ clipPath: baenderClip }}><AbsoluteFill style={{ transform: hgParallaxe(f, kam), transformOrigin: "540px 960px" }}><Welt ton="nacht" licht={0.5 + 0.4 * Math.sin(f / 60)} /><Atmosphaere f={f} s={STIMMUNGEN.knopf} /></AbsoluteFill></AbsoluteFill>}
      {f >= SPOT && (
        <AbsoluteFill style={{ clipPath: voll ? undefined : kegel(1) }}>
          <AbsoluteFill style={{ transform: hgParallaxe(f, kam), transformOrigin: "540px 960px" }}>
            <Welt ton="violett" licht={0.5 + 0.45 * Math.sin(f / 55)} />
            <Atmosphaere f={f} s={STIMMUNGEN.glas} />
            <LichtSweep f={f} start={SPOT} farbe="230,220,255" />
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </>
  );
};

// Überschriften im dunklen Teil (Bildschirm-Ebene)
const Wort: React.FC<{ f: number; t: number; children: React.ReactNode; style: React.CSSProperties }> = ({ f, t, children, style }) => {
  const e = heavy(p(f, t, 9));
  return <span style={{ display: "inline-block", marginRight: 14, opacity: e, transform: `translateY(${(1 - e) * 22}px)`, filter: `blur(${(1 - e) * 7}px)`, ...style }}>{children}</span>;
};
const Stempel: React.FC<{ f: number; t: number; children: React.ReactNode; style: React.CSSProperties }> = ({ f, t, children, style }) => {
  const s = feder(f, t, 11, 180, 0.7);
  return <div style={{ ...style, opacity: klemm(s * 3), transform: `scale(${mix(1.25, 1, s)})`, transformOrigin: "0 50%", filter: `blur(${Math.max(0, (1 - s) * 8)}px)` }}>{children}</div>;
};
const KANTE = 108; // gemeinsame linke Kante aller Texte auf Bildschirm-Ebene (mit Kamera-Zoom ≥ 88 px)
const Block: React.FC<{ f: number; von: number; bis: number; children: React.ReactNode }> = ({ f, von, bis, children }) => {
  if (f < von - 1 || f > bis + 10) return null;
  const aus = inOut(p(f, bis, 9));
  return <div style={{ position: "absolute", top: 280, left: KANTE, width: 1080 - KANTE - 96, opacity: 1 - aus, filter: `blur(${aus * 10}px)`, transform: `translateY(${-24 * aus}px)` }}>{children}</div>;
};
const KopfDunkel: React.FC<{ f: number }> = ({ f }) => {
  const z = zeile(50, "rgba(255,255,255,.92)");
  return (
    <>
      <Block f={f} von={SPOT + 2} bis={T.schnell - 4}>
        <div style={z}><Wort f={f} t={SPOT + 2} style={{}}>Und</Wort><Wort f={f} t={SPOT + 6} style={{}}>vier?</Wort><Wort f={f} t={T.liegt + 1} style={{}}>Liegt</Wort></div>
        <Stempel f={f} t={T.darunter} style={{ ...wortDunkel(124, 8), marginTop: 8 }}>Darunter.</Stempel>
      </Block>
      <Block f={f} von={T.schnell} bis={T.laedt - 4}>
        <div style={zeile(44, "rgba(255,255,255,.92)")}>
          <Wort f={f} t={T.schnell} style={{}}>Schnell</Wort><Wort f={f} t={T.laden} style={{}}>laden.</Wort><Wort f={f} t={T.lokal} style={{}}>Lokal</Wort><Wort f={f} t={T.gefunden} style={{}}>gefunden</Wort><Wort f={f} t={T.werden} style={{}}>werden.</Wort>
        </div>
        <Stempel f={f} t={T.daten} style={{ ...wortDunkel(86, 7), marginTop: 10 }}>Datenschutz.</Stempel>
      </Block>
      <Block f={f} von={T.laedt} bis={T.fehlt - 6}>
        <div style={zeile(44, "rgba(255,255,255,.92)")}>
          <Wort f={f} t={T.laedt} style={{}}>Lädt</Wort><Wort f={f} t={T.sie} style={{}}>sie</Wort><Wort f={f} t={T.laenger} style={{}}>länger</Wort><Wort f={f} t={T.als} style={{}}>als</Wort><Wort f={f} t={T.drei3} style={{}}>drei</Wort><Wort f={f} t={T.sekunden} style={{}}>Sekunden,</Wort>
        </div>
        <Stempel f={f} t={T.haelfte} style={{ ...wortDunkel(84, 8), marginTop: 10, whiteSpace: "nowrap" }}>Hälfte weg.</Stempel>
      </Block>
      <Block f={f} von={T.fehlt} bis={T.schnitt - 2}>
        <div style={zeile(54, "rgba(255,255,255,.92)")}><Wort f={f} t={T.fehlt} style={{}}>Fehlt</Wort><Wort f={f} t={T.sie2} style={{}}>sie …</Wort></div>
      </Block>
    </>
  );
};

// «FÄLLT.» fällt mit den Schichten und bleibt schief liegen
const Faellt: React.FC<{ f: number }> = ({ f }) => {
  if (f < T.faellt - 2 || f >= T.schnitt) return null;
  const t = Math.max(0, (f - T.faellt + 2) / FPS);
  const boden = 1250;
  const y0 = -260;
  let y = y0 + 0.5 * 5200 * t * t;
  let rot = -2 - 30 * t;
  const tLand = Math.sqrt((2 * (boden - y0)) / 5200);
  if (t >= tLand) {
    const u = t - tLand;
    y = boden - 60 * Math.exp(-u * 9) * Math.abs(Math.sin(u * 16)); // kleiner Nachhüpfer
    rot = -9 + 3 * Math.exp(-u * 8) * Math.cos(u * 18);
  }
  return (
    <div style={{ position: "absolute", left: KANTE, top: y, ...wortDunkel(230, 10), transform: `rotate(${rot}deg)`, transformOrigin: "30% 100%" }}>Fällt.</div>
  );
};

// ======================================================================
// Weiss (Ref. C): Punkt → Kapseln, «ZUSAMMEN», «ANFRAGEN.» → Handy, Endkarte
// ======================================================================
// v2 Prompt 4: Aufprall → Kamera-Ruck → 3 Frames fast Schwarz → hart Weiss: lila Punkt pulsiert,
// wird zum Plus-Knopf; jeder Klick (95 %, federt zurück) schiebt eine Pille heraus, die älteren rücken hoch.
const AUFPRALL = T.faellt - 2 + Math.round(Math.sqrt((2 * (1250 + 260)) / 5200) * FPS); // «Fällt.» schlägt auf
const SCHWARZ = T.schnitt - 3;
const PLUS = T.schnitt + 4; // Punkt wird zum Plus-Knopf
const KLICKS = [T.schnitt + 12, T.schnitt + 18, T.schnitt + 24, T.schnitt + 30]; // je 0,2 s, startet in der Stille vor «Erst», letzte Pille kurz vor «zusammen»
const PILLEN = ["Marke", "Struktur", "Knopf", "Fundament"];
const KNOPF_Y = 1250, PILLE_0 = KNOPF_Y - 60 - 36 - 55, PILLE_ABSTAND = 140;
const ruck = (f: number) => {
  const r: Record<number, [number, number, number]> = { 0: [0, 22, 0.5], 1: [-6, -12, -0.3], 2: [3, 5, 0.1] };
  const z = r[f - AUFPRALL];
  return z ? `translate(${z[0]}px, ${z[1]}px) rotate(${z[2]}deg) scale(1.03)` : undefined;
};
const KapselR02: React.FC<{ text: string; cy: number; s: number; zieh: number; f: number; t: number }> = ({ text, cy, s, zieh, f, t }) => {
  const textE = p(f, t + 6, 8);
  const w = mix(110, 640, zieh);
  return (
    <div style={{
      position: "absolute", left: (1080 - w) / 2, top: cy - 55, width: w, height: 110, borderRadius: 55, transform: `scale(${s})`,
      background: zieh < 0.5 ? r02.violett : "#fff", border: `2px solid ${zieh < 0.5 ? r02.violett : r02.linie}`, overflow: "hidden", boxSizing: "border-box",
      boxShadow: "0 14px 28px rgba(20,18,58,.10)", display: "flex", alignItems: "center", justifyContent: "flex-start", paddingLeft: 34, gap: 20,
    }}>
      {zieh >= 0.5 && (
        <>
          <Icon name="hakenKreis" farbe={r02.violett} style={{ transform: `scale(${feder(f, t + 8, 10, 200, 0.6)})` }} />
          <div style={{ fontFamily: ARCHIVO, fontWeight: 800, fontSize: 52, color: r02.tinte, whiteSpace: "nowrap", opacity: textE, letterSpacing: `${(1 - textE) * 0.2}em` }}>{text}</div>
        </>
      )}
    </div>
  );
};
const PlusPillen: React.FC<{ f: number; ohne?: (j: number) => boolean }> = ({ f, ohne = () => false }) => {
  const wird = fortschritt(f, PLUS, 8, kurve.heavy);
  const puls = 1 + 0.6 * Math.sin(Math.PI * p(f, T.schnitt + 1, 6)) * (1 - wird);
  const by = mix(960, KNOPF_Y, wird);
  const d = mix(46, 130, wird);
  let druck = 1;
  KLICKS.forEach((c) => {
    const tc = f - c;
    if (tc >= 0 && tc < 2) druck = mix(1, 0.95, (tc + 1) / 2);
    else if (tc >= 2 && tc < 16) druck = 0.95 + 0.05 * feder(f, c + 2, 9, 260, 0.6);
  });
  return (
    <>
      {KLICKS.map((c, j) => {
        if (f < c || ohne(j)) return null;
        const raus = fortschritt(f, c, 9, kurve.land);
        const hoch = KLICKS.slice(j + 1).reduce((sum, m) => sum + fortschritt(f, m, 8, kurve.heavy), 0);
        return <KapselR02 key={j} text={PILLEN[j]} cy={mix(by, PILLE_0, raus) - PILLE_ABSTAND * hoch} s={mix(0.4, 1, raus)} zieh={fortschritt(f, c + 3, 10, kurve.land)} f={f} t={c + 3} />;
      })}
      <div style={{
        position: "absolute", left: 540 - d / 2, top: by - d / 2, width: d, height: d, borderRadius: d / 2, transform: `scale(${puls * druck})`,
        background: `linear-gradient(180deg, #8A62F2, ${r02.violett})`, boxShadow: `0 ${20 * wird}px ${40 * wird}px rgba(60,30,160,.35), inset 0 3px 0 rgba(255,255,255,${0.35 * wird})`,
      }}>
        {/* Plus wächst aus der Mitte */}
        <div style={{ position: "absolute", left: d / 2 - 22 * wird, top: d / 2 - 4 * wird, width: 44 * wird, height: 8 * wird, borderRadius: 4, background: "#fff" }} />
        <div style={{ position: "absolute", left: d / 2 - 4 * wird, top: d / 2 - 22 * wird, width: 8 * wird, height: 44 * wird, borderRadius: 4, background: "#fff" }} />
      </div>
    </>
  );
};

// v2 Prompt 6: ZUSAMMEN → ANFRAGEN: 3 weiche Lichtlinien wischen diagonal (0,5 s), nehmen «ZUSAMMEN.» und die
// Checkliste mit, dahinter steht «ANFRAGEN.» mit dem Handy; die Pillen fliegen als Punkte ins Display.
const WISCH = T.bringen - 2, WISCH_D = 15;
const NRM = { x: Math.sin((35 * Math.PI) / 180), y: Math.cos((35 * Math.PI) / 180) }; // Wischrichtung (nach rechts unten)
const LANG = { x: NRM.y, y: -NRM.x }; // Richtung der Linien (diagonal «/»)
const WISCH_KURVE = Easing.bezier(0.42, 0.08, 0.58, 0.92); // gleichmässig, damit die Linien die ganze 0,5 s sichtbar sind
const wischE = (f: number) => fortschritt(f, WISCH, WISCH_D, WISCH_KURVE);
const wischD = (f: number) => mix(-120, 2560, wischE(f)); // Lage der vordersten Linie (Abstand entlang NRM)
const MITNAHME = 140; // alte Szene wird ein Stück mitgezogen
const halbebene = (D: number, vor: boolean) => {
  const q = (a: number, b: number) => `${(NRM.x * D + LANG.x * a + NRM.x * b).toFixed(1)}px ${(NRM.y * D + LANG.y * a + NRM.y * b).toFixed(1)}px`;
  const v = vor ? 6000 : -6000;
  return `polygon(${q(-6000, 0)}, ${q(6000, 0)}, ${q(6000, v)}, ${q(-6000, v)})`;
};
// wann die Linie eine Pille erreicht (Pillen stehen dann still: Mitte x 540, Abstand PILLE_ABSTAND)
const PILLE_Y = (j: number) => PILLE_0 - PILLE_ABSTAND * (KLICKS.length - 1 - j);
const PILLE_WEG = KLICKS.map((_, j) => {
  for (let f = WISCH; f < WISCH + WISCH_D + 20; f++) {
    const d = NRM.x * 540 + NRM.y * PILLE_Y(j) + MITNAHME * wischE(f);
    if (wischD(f) >= d - 420) return f; // werden zu Punkten, kurz bevor die Linie sie erreicht
  }
  return WISCH + WISCH_D;
});
const PUNKT_ZIEL = { x: 499, y: 916 }; // «Probetraining buchen» im Handy
const PUNKT_FLUG = 10;
const Lichtwisch: React.FC<{ f: number }> = ({ f }) => {
  if (f < WISCH || f > WISCH + WISCH_D) return null;
  const D = wischD(f);
  const linien = [
    { off: 0, dicke: 90, farbe: "rgba(243,239,255,.95)" },
    { off: -170, dicke: 140, farbe: "rgba(138,98,242,.8)" },
    { off: -330, dicke: 60, farbe: "rgba(196,176,255,.9)" },
  ];
  const winkel = (Math.atan2(LANG.y, LANG.x) * 180) / Math.PI;
  return (
    <>
      {linien.map((l, i) => {
        const cx = NRM.x * (D + l.off), cy = NRM.y * (D + l.off);
        return <div key={i} style={{ position: "absolute", left: cx - 2200, top: cy - l.dicke / 2, width: 4400, height: l.dicke, transform: `rotate(${winkel}deg)`, filter: "blur(7px)",
          background: `linear-gradient(180deg, rgba(255,255,255,0), ${l.farbe} 35%, ${l.farbe} 65%, rgba(255,255,255,0))` }} />;
      })}
    </>
  );
};
// Pille → Punkt → fliegt im Bogen ins Display und versinkt dort
const PillenPunkte: React.FC<{ f: number }> = ({ f }) => (
  <>
    {PILLE_WEG.map((s0, j) => {
      if (f < s0 || f >= s0 + 4 + PUNKT_FLUG + 3) return null;
      const start = { x: 540 + NRM.x * MITNAHME * wischE(s0), y: PILLE_Y(j) + NRM.y * MITNAHME * wischE(s0) };
      const klein = fortschritt(f, s0, 4, kurve.heavy);
      const flug = fortschritt(f, s0 + 4, PUNKT_FLUG, kurve.heavy);
      const ziel = { x: PUNKT_ZIEL.x + (j - 1.5) * 14, y: PUNKT_ZIEL.y };
      const k = { x: (start.x + ziel.x) / 2 + 260 - j * 40, y: Math.min(start.y, ziel.y) - 120 };
      const bz = (a: number, b: number, c: number) => (1 - flug) * (1 - flug) * a + 2 * (1 - flug) * flug * b + flug * flug * c;
      const x = bz(start.x, k.x, ziel.x), y = bz(start.y, k.y, ziel.y);
      const w = mix(640, 30, klein), h = mix(110, 30, klein);
      const sinkt = 1 - p(f, s0 + 4 + PUNKT_FLUG, 3);
      const weiss = 1 - klein;
      return (
        <div key={j} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: h / 2, transform: `scale(${sinkt})`, overflow: "hidden",
          background: `rgb(${mix(255, 108, klein)},${mix(255, 62, klein)},${mix(255, 228, klein)})`, border: `2px solid ${mischFarbe(r02.linie, r02.violett, klein)}`, boxSizing: "border-box",
          boxShadow: `0 0 ${24 * klein}px ${6 * klein}px rgba(169,139,255,.7), 0 14px 28px rgba(20,18,58,${0.1 * weiss})`,
          display: "flex", alignItems: "center", justifyContent: "flex-start", paddingLeft: 34 * (1 - klein), gap: 20 }}>
          {/* Inhalt bleibt drin und wird beim Zusammenziehen abgeschnitten */}
          {klein < 0.9 && (
            <>
              <Icon name="hakenKreis" farbe={r02.violett} />
              <div style={{ flexShrink: 0, fontFamily: ARCHIVO, fontWeight: 800, fontSize: 52, color: r02.tinte, whiteSpace: "nowrap" }}>{PILLEN[j]}</div>
            </>
          )}
        </div>
      );
    })}
  </>
);

// v2 Fix 3: kein Crossfade Handy → Solleva. Der lila Knopf im Handy-Screen wächst zum «Folge für mehr»-Knopf,
// das Handy fällt drumherum weg (11 Frames, schneller als der Einstieg), «Solleva» steigt darüber aus einer Maske.
const ENDE = T.folge - 4, ENDE_D = 18;
const PILLE_HANDY = { x: 389.3, y: 893.3, w: 260, h: 46.4 }; // «Probetraining buchen» im Handy (Bildschirm-Koordinaten)
const END_KNOPF = { x: 270, y: 1000, w: 540, h: 130 }; // Endkarte zentriert (Wunsch Gianluca)
const EndKnopf: React.FC<{ f: number; druck: number; gefolgt: boolean }> = ({ f, druck, gefolgt }) => {
  const m = fortschritt(f, ENDE, ENDE_D, kurve.heavy);
  const roll = fortschritt(f, ENDE + 3, 12, kurve.heavy); // Beschriftung rollt: alt raus nach oben, neu von unten
  const w = mix(PILLE_HANDY.w, END_KNOPF.w, m), h = mix(PILLE_HANDY.h, END_KNOPF.h, m);
  const fs = mix(20, 54, m);
  const label = (text: string, y: number, farbe: string) => (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...zeile(fs, farbe), fontWeight: 800, whiteSpace: "nowrap", transform: `translateY(${y}%)` }}>{text}</div>
  );
  return (
    <div style={{
      position: "absolute", left: mix(PILLE_HANDY.x, END_KNOPF.x, m), top: mix(PILLE_HANDY.y, END_KNOPF.y, m), width: w, height: h, borderRadius: h / 2,
      boxSizing: "border-box", overflow: "hidden", transform: `scale(${1 - 0.06 * druck})`,
      background: gefolgt ? "#fff" : `linear-gradient(180deg, ${m > 0.02 ? "#8A62F2" : r02.violett}, ${r02.violett})`, border: `${4 * m}px solid ${r02.violett}`,
      boxShadow: `0 ${16 * m}px ${32 * m}px rgba(20,18,58,${0.16 * m})`,
    }}>
      {gefolgt ? label("Folge ich ✓", 0, r02.violett) : (
        <>
          {roll < 1 && label("Probetraining buchen", -100 * roll, "#fff")}
          {roll > 0 && label("Folge für mehr", 100 * (1 - roll), "#fff")}
        </>
      )}
    </div>
  );
};
// steigt aus einer Maske (kein Einblenden)
const Maske: React.FC<{ f: number; t: number; top: number; h: number; children: React.ReactNode }> = ({ f, t, top, h, children }) => {
  if (f < t) return null;
  const e = fortschritt(f, t, 14, kurve.land);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, height: h, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - e) * 105}%)` }}>{children}</div>
    </div>
  );
};

const WeissTeil: React.FC<{ f: number }> = ({ f }) => {
  if (f < T.schnitt) return null;
  const raus = (d: number) => fortschritt(f, ENDE + d, 11, kurve.raus); // Handy, Kopf und Chips fallen weg
  const D = wischD(f);
  const mit = MITNAHME * wischE(f);
  const ankunft = PILLE_WEG.map((s0) => s0 + 4 + PUNKT_FLUG);
  const tippen = ankunft.reduce((m, a) => m + Math.max(0, 1 - Math.abs(f - a - 1) / 3), 0); // Handy-Knopf reagiert auf jeden Punkt
  const k = f - T.klick;
  const druck = k >= 0 && k < 4 ? k / 4 : k >= 4 && k < 12 ? 1 - (k - 4) / 8 : 0;
  const gefolgt = k >= 4;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: hgParallaxe(f), transformOrigin: "540px 960px" }}>
        <Welt ton="weiss" />
        {/* langsamer Lichtschleier, damit das Weiss lebt */}
        <AbsoluteFill style={{ background: `radial-gradient(50% 30% at ${30 + 40 * (0.5 + 0.5 * Math.sin(f / 40))}% 20%, rgba(226,226,232,.55), transparent 70%)` }} />
        <Atmosphaere f={f} s={STIMMUNGEN.weiss} />
        <LichtSweep f={f} start={T.schnitt} farbe="200,184,255" />
      </AbsoluteFill>
      <>
        {/* alte Szene: vor der Lichtlinie, wird mitgezogen */}
        {f < WISCH + WISCH_D && (
          <AbsoluteFill style={{ clipPath: f >= WISCH ? halbebene(D, true) : undefined }}>
            <AbsoluteFill style={{ transform: `translate(${NRM.x * mit}px, ${NRM.y * mit}px)` }}>
              <Block f={f} von={T.erst} bis={99999}>
                <div style={zeile(50)}><Wort f={f} t={T.erst} style={{}}>Erst</Wort><Wort f={f} t={T.alle} style={{}}>alle</Wort><Wort f={f} t={T.vier2} style={{}}>vier</Wort></div>
                <Stempel f={f} t={T.zusammen} style={{ ...wortHell(118, 8), marginTop: 8 }}>Zusammen.</Stempel>
              </Block>
              <PlusPillen f={f} ohne={(j) => f >= PILLE_WEG[j]} />
            </AbsoluteFill>
          </AbsoluteFill>
        )}
        {/* neue Szene: hinter der Lichtlinie */}
        {f >= WISCH && (
        <AbsoluteFill style={{ clipPath: f < WISCH + WISCH_D ? halbebene(D, false) : undefined }}>
        {raus(0) < 1 && (
        <AbsoluteFill style={{ transform: `translateY(${-760 * raus(0)}px)` }}>
        <Block f={f} von={WISCH} bis={99999}>
          <div style={zeile(50)}><Wort f={f} t={WISCH - 4} style={{}}>bringen</Wort></div>
          <div style={{ ...wortHell(116, 9), marginTop: 8 }}>Anfragen.</div>
        </Block>
        </AbsoluteFill>
        )}
        {raus(1) < 1 && <Kontaktschatten cx={540} y={640 + 380 * 2.05 + 14} w={470} op={1 - klemm(raus(1) * 4)} />}
        {raus(1) < 1 && (
          <div style={{ position: "absolute", left: 540 - 190, top: 640, transform: `translateY(${1500 * raus(1)}px) rotate(${8 * raus(1)}deg)`, transformOrigin: "50% 100%" }}>
            <Handy w={380}>
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${r02.tinte} 0 44%, #F6F5FC 44%)` }}>
                <div style={{ position: "absolute", left: 26, top: 40, ...zeile(24, "#fff"), fontWeight: 900 }}>DEIN GYM<span style={{ color: "#B9A2FF" }}>.</span></div>
                <div style={{ position: "absolute", left: 26, top: 110, ...zeile(40, "#fff"), fontWeight: 900, lineHeight: 1.05 }}>Krafttraining<br />in Olten.</div>
                {f < ENDE && <div style={{ position: "absolute", left: 26, top: 240, width: PILLE_HANDY.w, height: PILLE_HANDY.h, borderRadius: PILLE_HANDY.h / 2, background: r02.violett, display: "flex", alignItems: "center", justifyContent: "center", ...zeile(20, "#fff"), fontWeight: 800, whiteSpace: "nowrap", transform: `scale(${1 + 0.08 * Math.min(1, tippen)})`, boxShadow: `0 0 ${30 * Math.min(1, tippen)}px rgba(169,139,255,.9)` }}>Probetraining buchen</div>}
                <div style={{ position: "absolute", left: 26, right: 26, top: 356, height: 226, borderRadius: 18, overflow: "hidden", background: "#2E1708" }}>
                  <Img src={staticFile("assets/r02/foto/trainerin-a.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 35%" }} />
                </div>
                {HANDY_ZEILEN.map((z, j) => <div key={z} style={{ position: "absolute", left: 26, top: 604 + j * 32, ...zeile(21, j ? "rgba(20,18,58,.6)" : r02.tinte), fontWeight: j ? 500 : 700, whiteSpace: "nowrap" }}>{z}</div>)}
              </div>
            </Handy>
          </div>
        )}
        {[{ x: 90, y: 760, d: -6, t: ankunft[3] + 2 }, { x: 640, y: 960, d: 5, t: ankunft[3] + 7 }, { x: 120, y: 1190, d: -3, t: ankunft[3] + 12 }].map((c, j) => {
          const e = feder(f, c.t, 11, 170, 0.7);
          const weg = raus(j + 1);
          return f >= c.t && weg < 1 ? <div key={j} style={{ position: "absolute", left: 0, top: 0, transform: `translate(0, ${(1 - e) * -40 + 1700 * weg}px) rotate(${c.d * 2 * weg}deg) scale(${e})`, transformOrigin: `${c.x + 150}px ${c.y + 30}px`, opacity: klemm(e * 2) }}><Chip text="+ Neue Anfrage" x={c.x} y={c.y} dreh={c.d} /></div> : null;
        })}
        </AbsoluteFill>
        )}
        <PillenPunkte f={f} />
        <Lichtwisch f={f} />
      </>
      {/* Endkarte: Knopf wächst aus dem Handy, «Solleva» steigt darüber auf */}
      {f >= ENDE && (
        <>
          {/* Logo (Signet + Wortmarke) steigt aus der Maske über dem Knopf auf */}
          <Maske f={f} t={ENDE + 9} top={680} h={300}><Img src={staticFile("assets/brand/solleva-logo-fuer-hell.png")} style={{ width: 620, height: "auto", display: "block" }} /></Maske>
          <EndKnopf f={f} druck={druck} gefolgt={gefolgt} />
          {/* Finger-Tipp auf den Knopf */}
          {k > -8 && k < 20 && (
            <div style={{ position: "absolute", left: END_KNOPF.x + 350, top: 1040, width: 90, height: 90, borderRadius: 45, background: "rgba(20,18,58,.18)", transform: `scale(${1 - 0.25 * druck})`, opacity: klemm((k + 8) / 5) * (1 - p(k, 8, 8)) }} />
          )}
          <Maske f={f} t={ENDE + 16} top={1170} h={60}><div style={{ ...mono(30, "rgba(20,18,58,.55)") }}>@solleva.ch</div></Maske>
        </>
      )}
    </AbsoluteFill>
  );
};

// ======================================================================
// Gesamt-Kamera (v2 Prompt 7): nie ganz still. Dauer-Drift 1–3 px, Push-in 100 → 103 % pro Szene
// (in den Übergängen sanft zurück), bei den grossen Übergängen (2 Riss, 4 Spotlight, 5 Weiss)
// eine kurze Fahrt mit 3D-Neigung (max. 4°). Nur glatte Kurven, kein Wackeln.
// ======================================================================
const UEBERGAENGE: { a: number; b: number }[] = [
  { a: KONV, b: LANDUNG }, // 1 Fächer → Marke
  { a: LINIE_ZU, b: REISS + REISS_D }, // 2 Riss Marke → Struktur
  { a: SAUG, b: TAUSCH }, // 3 Struktur → Knopf
  { a: T.und, b: SPOT + SPOT_D }, // 4 Lichtpunkt → Spotlight
  { a: SCHWARZ, b: T.schnitt + 22 }, // 5 Fällt → Weiss
  { a: WISCH, b: WISCH + WISCH_D }, // 6 Lichtlinien-Wisch
  { a: ENDE, b: ENDE + ENDE_D }, // 7 Endkarte
];
const PUSH = 0.03;
const pushIn = (f: number) => {
  let szeneStart = 0;
  for (const u of UEBERGAENGE) {
    if (f < u.a) return 1 + PUSH * p(f, szeneStart, u.a - szeneStart); // gleichmässig langsam hinein
    if (f < u.b) return 1 + PUSH * (1 - inOut(p(f, u.a, u.b - u.a))); // im Übergang weich zurück
    szeneStart = u.b;
  }
  return 1 + PUSH * p(f, szeneStart, R02_DAUER - szeneStart);
};
const glocke = (f: number, a: number, b: number) => (1 - Math.cos(2 * Math.PI * p(f, a, b - a))) / 2; // 0 → 1 → 0, Anfang/Ende ohne Ruck
const fahrt = (f: number) => {
  // Riss: Linie öffnet sich vertikal → Kamera neigt sich leicht nach hinten und fährt hinein
  const riss = glocke(f, LINIE_ZU, REISS + REISS_D + 6);
  // Spotlight: Punkt schiesst hoch → Kamera neigt sich nach oben und folgt
  const spot = glocke(f, T.und - 2, SPOT + SPOT_D + 6);
  // Weiss: Kamera kommt nach dem Schnitt geneigt an und setzt sich (Land-Kurve)
  const weiss = f >= T.schnitt ? 1 - fortschritt(f, T.schnitt, 24, kurve.land) : 0;
  const rx = 3.2 * riss - 3.5 * spot + 4 * weiss;
  const ry = 1.2 * riss + 1.5 * spot - 2 * weiss;
  const ty = -18 * riss + 34 * spot + 46 * weiss;
  const deck = 1 + 0.06 * Math.max(Math.abs(rx), Math.abs(ry)) / 4; // Ränder bleiben bei der Neigung bedeckt
  return { rx, ry, ty, deck };
};
const gesamtTeile = (f: number) => {
  const dx = 1.5 * Math.sin(f / 47) + 0.8 * Math.sin(f / 83 + 1.3);
  const dy = 1.3 * Math.sin(f / 61 + 0.7) + 0.8 * Math.sin(f / 101 + 2.1);
  const k = fahrt(f);
  return { dx, dy: dy + k.ty, rx: k.rx, ry: k.ry, s: 1.006 * pushIn(f) * k.deck };
};
const gesamtKamera = (f: number) => {
  const g = gesamtTeile(f);
  return `perspective(2000px) translate(${g.dx.toFixed(2)}px, ${g.dy.toFixed(2)}px) rotateX(${g.rx.toFixed(3)}deg) rotateY(${g.ry.toFixed(3)}deg) scale(${g.s.toFixed(4)})`;
};
// Parallaxe: der Hintergrund bewegt sich ca. 40 % so stark wie der Vordergrund.
// Die Gesamt-Kamera bewegt alles mit → 60 % davon heben wir im Hintergrund wieder auf;
// von der Fluss-Kamera (Vordergrund) nimmt er 40 % mit. Überlänge 10 %, damit nie ein Rand sichtbar wird.
const PARALLAXE = 0.4, UEBERLAENGE = 1.1;
const hgParallaxe = (f: number, kam?: { s: number; cx: number; cy: number; rot?: number }) => {
  const g = gesamtTeile(f);
  let tx = -(1 - PARALLAXE) * g.dx, ty = -(1 - PARALLAXE) * g.dy, sc = Math.pow(g.s, -(1 - PARALLAXE)), rot = 0;
  if (kam) {
    tx += PARALLAXE * (540 - kam.cx) * kam.s;
    ty += PARALLAXE * (960 - kam.cy) * kam.s;
    sc *= 1 + PARALLAXE * (kam.s - 1);
    rot = PARALLAXE * (kam.rot ?? 0);
  }
  return `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) rotate(${rot.toFixed(3)}deg) scale(${(UEBERLAENGE * sc).toFixed(4)})`;
};

const KORN = 0.25; // Overlay-Rauschen: Abweichung pro Pixel meist < 3 % (gemessen: p95 ≈ 6–8 von 255)
// ======================================================================
// Reel
// ======================================================================
export const R02Reel: React.FC<{ stimme?: boolean; effekte?: boolean; korn?: number }> = ({ stimme = true, effekte = true, korn = KORN }) => {
  const f = useCurrentFrame();
  const kam = KAMERA.bei(f);
  const dunkleWelt = p(f, SPOT, 26);

  // alle Karten mit Pose sammeln und nach Tiefe zeichnen
  const karten: { key: string; ps: Pose; el: React.ReactNode }[] = [];
  if (f < FLUG) {
    // nach dem Zusammenziehen liegen die Extras deckungsgleich unter Karte 0 → nicht mehr gezeichnet
    PLATZ.forEach((id, platz) => {
      if (typeof id !== "string") return;
      const ps = extraPose(platz, f);
      karten.push({ key: id, ps, el: <KartenRahmen ps={ps} grund={EXTRA_ART[id].background as string} f={f} dunkleWelt={0}><ExtraInhalt id={id} /></KartenRahmen> });
    });
  }
  [0, 1, 2, 3].forEach((i) => {
    const ps = schichtKartePose(i, f);
    if (ps.cy > 3200 || ps.cy < -3000) return;
    karten.push({ key: `s${i}`, ps, el: <KartenRahmen ps={ps} glas={i === 3} grund={KartenGrund[ARTEN[i]]} f={f} dunkleWelt={dunkleWelt}><SchichtInhalt i={i} f={f} /></KartenRahmen> });
  });
  // Zeichenreihenfolge: im Rad nach Winkel (mittlere liegt oben); ab dem Zusammenziehen Karte 0 zuoberst;
  // im Stapel vorne zuletzt; flach liegend nach Höhe
  const schichtZ = (k: string) => (k.startsWith("s") ? -Number(k.slice(1)) : -200);
  const rang = (k: { key: string; ps: Pose }) => {
    if (f >= T.liegt - 14) return k.ps.z;
    return f < FLUG ? RAD_Z[k.key] : schichtZ(k.key);
  };
  karten.sort((a, b) => rang(a) - rang(b));

  return (
    <AbsoluteFill style={{ background: r02.studio }}>
      <Schriften />
      <SchriftenR04 />
      <AbsoluteFill style={{ transform: gesamtKamera(f), transformOrigin: "540px 960px" }}>
      {f < T.schnitt && (
        <AbsoluteFill style={{ transform: ruck(f) }}>
          <Welten f={f} kam={kam} />
          <AbsoluteFill style={{ transform: kameraCss(kam), transformOrigin: "0 0" }}>
            {stapelStil(f) !== null && <AbsoluteFill style={stapelStil(f)!}>
            {/* Bodenschatten des Stapels */}
            {/* Kontaktschatten des Stapels: Kern + breiter Hof (Deckkraft 10–20 %) */}
            <Kontaktschatten cx={540} y={1508} w={900} op={p(f, LANDUNG - 8, 12) * (1 - inOut(p(f, T.und, 12)))} />
            {/* Kontaktschatten unter dem Glas-Fundament (setzt mit dem Glas auf, gleitet mit ihm raus) */}
            {f >= GLAS_FALL && f < T.fehlt + 26 && <Kontaktschatten cx={schichtKartePose(3, f).cx} y={GLAS_SCHATTEN_Y} w={760} op={heavy(p(f, GLAS_FALL, 15))} />}
            <AbsoluteFill style={{ perspective: 2600 }}>
              {karten.map((k) => <React.Fragment key={k.key}>{k.el}</React.Fragment>)}
            </AbsoluteFill>
            </AbsoluteFill>}
            <Lichtlinie f={f} />
            <Lichtpunkt f={f} />
            <GlasHeld f={f} />
          </AbsoluteFill>
          <KopfDunkel f={f} />
          <Faellt f={f} />
        </AbsoluteFill>
      )}
      {f >= SCHWARZ && f < T.schnitt && <AbsoluteFill style={{ background: "#07060F" }} />}
      <WeissTeil f={f} />
      </AbsoluteFill>
      {/* Filmkorn ca. 2–3 %, Vignette: Ränder max. 8 % dunkler, kein Flackern */}
      <Filmlook vignette={0.08} korn={korn} flackern={false} />
      {stimme && <Audio src={staticFile("assets/r02/stimme/take-d-pause.mp3")} />}
      {effekte && (
        <Sequence layout="none">
          {/* Sound-Design v4 (14.12.2026): Karten klingen wie Karten, Glas wie Glas, jedes Geräusch höchstens 2×.
              Pegel: Spitzenpegel der Datei gemessen, vol so gewählt, dass der Effekt etwa dort liegt, wo der alte lag. */}
          {/* Rad: Karten gleiten übereinander, rasten auf «vier» ein */}
          <Effekt nr="swish-03" bei={8} vor={2} vol={0.22} />
          <Effekt nr="papier-06" bei={4} ab={0} vol={1} />
          <Effekt nr="karte-03" bei={T.vier} vol={0.36} />
          <Effekt nr="papier-01" bei={T.dreh + 14} vol={0.47} />
          {/* Rad fächert sich zu einer Karte zusammen, Karte flippt, Stapel setzt auf */}
          <Effekt nr="karte-01" bei={KONV + 12} vol={1} />
          <Effekt nr="karte-02" bei={MARKE_AN} vor={1} vol={0.68} />
          <Effekt nr="karte-04" bei={LANDUNG} vol={0.58} />
          {/* Marke: Farbkarten drehen und fächern auf, Aa-Karten gleiten rein, Foto landet */}
          <Effekt nr="papier-03" bei={T.farben} vol={0.4} />
          <Effekt nr="karte-03" bei={T.farben + 12} vol={0.29} />
          <Effekt nr="papier-04" bei={T.schriften + 6} vol={0.3} />
          <Effekt nr="papier-02" bei={T.echte + 12} vol={0.3} />
          {/* Lichtlinie zieht zusammen, Riss (Signatur) */}
          <Effekt nr="neu-soft-close-air-movem" bei={LINIE - 2} vol={0.37} />
          <Effekt nr="neu-paper-tearing-quickl-3" bei={REISS} vol={0.14} />
          <Effekt nr="neu-double-swoosh-two-f-3" bei={REISS + 3} vol={0.26} />
          {/* Struktur: Stoppuhr tickt bis 5, Kacheln sortieren sich, saugen sich zusammen, werden zum Knopf */}
          <Effekt nr="uhr-01" bei={T.fuenf} ab={0.1} max={1.5} vol={0.36} />
          <Effekt nr="papier-06" bei={T.fuenf + 4} ab={0} vol={0.9} />
          <Effekt nr="whoosh-04" bei={SAUG + 9} vol={0.12} />
          <Effekt nr="ui-04" bei={KMORPH + KMORPH_D - 1} vol={0.25} />
          {/* Knopf: Tipp, Knopf streckt sich zum Handy, Termin angefragt */}
          <Effekt nr="klick-01" bei={T.anrufen} vol={0.2} />
          <Effekt nr="neu-soft-wind-swoosh-lo-3" bei={MORPH + 6} vor={1} vol={0.32} />
          <Effekt nr="pop-06" bei={TOAST + 3} vol={0.11} />
          {/* Lichtpunkt → Spotlight, Glas fällt ins Licht und setzt auf */}
          {/* v6: ein tiefer Luftsog statt zwei Whooshes, Spotlight = echter Zugschalter (nur der zweite Klack) */}
          <Effekt nr="whoosh-06" bei={PUNKT} vol={0.09} />
          <Effekt nr="schalter-01" bei={SPOT} ab={0.38} max={0.8} vol={0.33} />
          <Effekt nr="glas-05" bei={GLAS_FALL + 15} vol={0.25} />
          {/* Ebenen steigen aus dem Glas, Ladezeit-Karte dreht, Zähler läuft auf 53 % */}
          {/* v6: jede Ebene «ploppt» beim Ankommen hörbar, Tonhöhe steigt mit jeder Ebene */}
          <Effekt nr="pop-02" bei={T.schnell + 7} vol={0.16} />
          <Effekt nr="pop-02" bei={T.schnell + 15} vol={0.16} ton={1.12} />
          <Effekt nr="pop-02" bei={T.schnell + 21} vol={0.17} ton={1.26} />
          <Effekt nr="neu-soft-wind-swoosh-lo-4" bei={T.laedt + 4} vor={1} vol={0.15} />
          <Effekt nr="ratsche-19" bei={T.mehr - 2} ab={0} max={1} vol={0.39} />
          {/* Glas gleitet raus, Sturz */}
          <Effekt nr="glas-06" bei={T.fehlt + 16} vol={0.46} />
          <Effekt nr="papier-05" bei={T.faellt + 6} vol={0.5} />
          <Effekt nr="neu-soft-cinematic-boom-1" bei={AUFPRALL} vol={0.34} />
          {/* Weiss: Punkt, Plus-Knopf schiebt Pillen raus, Wisch, Punkte landen im Handy, Endkarte */}
          <Effekt nr="pop-06" bei={T.schnitt + 1} vol={0.08} />
          <Effekt nr="klick-02" bei={KLICKS[0]} vol={0.16} />
          <Effekt nr="swish-01" bei={KLICKS[1] + 2} vol={0.14} />
          <Effekt nr="ui-03" bei={KLICKS[3] + 3} vol={0.12} />
          <Effekt nr="whoosh-02" bei={WISCH + 7} vor={2} vol={0.26} />
          <Effekt nr="ui-04" bei={PILLE_WEG[3] + 4 + PUNKT_FLUG} vol={0.2} />
          <Effekt nr="swish-02" bei={ENDE + 2} vol={0.08} />
          <Effekt nr="klick-02" bei={T.klick} vol={0.25} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

/** Prüfhilfe (Design-Durchgang): Welt-x → Bildschirm-x (Kamera K06 + Gesamt-Kamera, Neigung vernachlässigt) */
export const r02BildX = (f: number, x: number) => {
  const k = KAMERA.bei(f);
  const s = 1.006 * pushIn(f) * fahrt(f).deck;
  return 540 + (540 + (x - k.cx) * k.s - 540) * s;
};
/** Prüfhilfe: Fluss-Kamera + Gesamt-Skalierung (für Messungen mit esbuild) */
export const r02Kamera = (f: number) => ({ ...KAMERA.bei(f), gesamt: 1.006 * pushIn(f) * fahrt(f).deck, ty: fahrt(f).ty });
