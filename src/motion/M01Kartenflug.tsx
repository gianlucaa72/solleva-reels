// M01 Kartenflug v3: Fahrt in eine fast durchsichtige Glaskarte mit Karte + Pins (Option 1), nach Ref. 10 A.
// Kamera = GEMESSENE Bahn des Originals (src/motion/m01Messung.ts, SIFT-Tracking 1,10–3,47 s):
// Karte kommt mit Tempo ins Bild und bremst («ich bin da»), Zoom wird stetig schneller (Spitze Frame 27),
// danach sehr langes, sanftes Ausrollen; nie Stillstand. Fokus Mitte, Rand blass (Vignette + Unschärfe).
// Palette Visitenkarte: Nachtblau #070A24 + tiefes Violett #3B1E8C.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Schriften } from "../components/Basis";
import { Filmlook } from "../kamera/welt";
import { ARCHIVO } from "../reels/r05/Look";
import { SchriftenR04 } from "../reels/r04/Look";
import { MESSUNG } from "./m01Messung";

export const M01_DAUER = 90;

const W = 1080;
const H = 1920;
const farbe = { ink: "#05071a", text: "#f2f1f8", grau: "#a5a3bf", licht: "232,230,250", tief: "59,30,140", hell: "150,120,255" };
// Karte in Welt-Koordinaten = Lage im ersten Frame des Originals
const KARTE = { cx: 558, cy: 995, w: 756, h: 568 };
const K0 = { x: KARTE.cx - KARTE.w / 2, y: KARTE.cy - KARTE.h / 2 };

const glatt = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerpArr = (arr: number[], f: number) => {
  const n = arr.length - 1;
  const i = Math.min(n - 1, Math.max(0, Math.floor(f)));
  const t = Math.min(1, Math.max(0, f - i));
  return arr[i] + (arr[i + 1] - arr[i]) * t;
};
// Gemessene Kamera; nach dem Messende läuft der Zoom mit dem gemessenen Resttempo (0,02/s) weiter
const MESS_ENDE = 66;
const kamera = (f: number) => {
  const g = Math.min(f, MESS_ENDE);
  const rest = Math.max(0, f - MESS_ENDE);
  return { x: lerpArr(MESSUNG.x, g), y: lerpArr(MESSUNG.y, g), s: lerpArr(MESSUNG.s, g) * Math.exp((0.02 * rest) / 30) };
};
const SPITZE = 27; // Frame mit dem höchsten Zoom-Tempo (Messung)

// ---------- Inhalt der Glaskarte: Stadtplan mit Pins ----------
const zufall = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};
// Stadtplan nach Ref. «Navigation» (Pinterest, 04.12.): dichtes graues Raster, zwei Stadtteile mit
// verschieden gedrehtem Raster, dunkles Flussband, Blöcke dunkel. Fläche = 3-fache Karte (-w..2w, -h..2h).
const FLUSS = "M 1520 200 C 1100 330, 900 260, 790 260 C 600 300, 520 250, 380 300 S 120 330, -20 290 S -500 240, -760 330";
type Strasse = { d: string; w: number; o: number };
const raster = (seed: number, winkel: number, cx: number, cy: number): Strasse[] => {
  const r = zufall(seed);
  const out: Strasse[] = [];
  const L = 1700;
  for (const dir of [0, 1]) {
    const a = winkel + (dir ? Math.PI / 2 : 0);
    const ux = Math.cos(a), uy = Math.sin(a); // Richtung der Strasse
    const nx = -uy, ny = ux; // Versatz quer dazu
    let off = -L;
    let k = 0;
    while (off < L) {
      const haupt = k % 4 === 0;
      const ox = cx + nx * off, oy = cy + ny * off;
      if (haupt) {
        out.push({ d: `M ${ox - ux * L} ${oy - uy * L} L ${ox + ux * L} ${oy + uy * L}`, w: 6, o: 0.34 });
      } else {
        // Nebenstrassen mit Lücken → unregelmässige Blöcke
        let t = -L + r() * 200;
        while (t < L) {
          const len = 90 + r() * 320;
          if (r() > 0.22) out.push({ d: `M ${ox + ux * t} ${oy + uy * t} L ${ox + ux * (t + len)} ${oy + uy * (t + len)}`, w: 2.2 + r() * 1.2, o: 0.15 + r() * 0.1 });
          t += len + 40 + r() * 120;
        }
      }
      off += 28 + r() * 20;
      k++;
    }
  }
  return out;
};
const NORD = raster(11, -0.1, 380, 0);
const SUED = raster(23, 0.22, 380, 600);
const ALLEEN: Strasse[] = [
  { d: "M -760 -300 C -200 -150, 300 -60, 640 90 S 1200 140, 1520 60", w: 9, o: 0.42 },
  { d: "M 60 1140 C 120 800, 260 600, 330 300 S 420 -200, 300 -570", w: 8, o: 0.4 },
];

// Konkurrenz-Pins (leuchten nacheinander auf), Lage in Karten-Koordinaten; der letzte liegt im Ziel der Fahrt
const PINS = [
  { x: 140, y: 222, bei: 4, stern: "4,7" },
  { x: 610, y: 150, bei: 8, stern: "4,9" },
  { x: 420, y: 250, bei: 11, stern: "4,8" },
  { x: 180, y: 330, bei: 14, stern: "4,6" },
  { x: 600, y: 330, bei: 17, stern: "4,9" },
  { x: 300, y: 405, bei: 20, stern: "5,0" },
];
const DU = { x: 395, y: 520 };

const GOLD = "#F2C46D"; // Marke: Gold nur für Bewertungssterne
const FALL = 9; // Frames vom Loslassen bis zur Landung inkl. kleinem Nachfedern

/** Bildschirm-Position der Spitze des «Du»-Pins und Kamera-Skala bei Frame «bild» (für Ebenen, die das Reel darüberlegt) */
export const m01Du = (bild: number) => {
  const k = kamera(bild);
  return { x: k.x + k.s * (K0.x + DU.x - KARTE.cx), y: k.y + k.s * (K0.y + DU.y - KARTE.cy), s: k.s };
};

/** Pin fällt mit Schwerkraft, landet, federt einmal leicht nach; Schatten + Ring am Boden (Physik-Moment) */
const Pin: React.FC<{ t: number; f: number; grau?: boolean; stern?: string; nr?: number }> = ({ t, f, grau, stern, nr = 0 }) => {
  if (t < 0) return null;
  const p = Math.min(1, t / FALL);
  // Fall (Parabel) bis 60 %, danach ein kleiner Hüpfer (8 px)
  const hoehe = p < 0.6 ? 70 * (1 - Math.pow(p / 0.6, 2)) : 8 * Math.sin((Math.PI * (p - 0.6)) / 0.4);
  const gelandet = Math.max(0, t - FALL * 0.6);
  const ring = gelandet > 0 && gelandet < 14 ? gelandet / 14 : 0;
  const atmen = 0.85 + 0.15 * Math.sin(f / 18 + nr); // Glow lebt nach dem Landen weiter
  const da = glatt(0, 3, t);
  const kopf = grau ? "rgba(165,163,191,.5)" : "url(#pin-verlauf)";
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: da }}>
      {/* Bodenschatten: klein und hell in der Luft, satt bei Landung */}
      <div style={{ position: "absolute", left: -14 + hoehe * 0.06, top: -5, width: 28 - hoehe * 0.12, height: 10, borderRadius: "50%", background: `rgba(0,0,0,${0.55 - hoehe * 0.005})`, filter: "blur(3px)" }} />
      {ring > 0 && !grau && (
        <div style={{ position: "absolute", left: -10 - 40 * ring, top: -4 - 14 * ring, width: 20 + 80 * ring, height: 8 + 28 * ring, borderRadius: "50%", border: `1.5px solid rgba(${farbe.licht},${0.55 * (1 - ring)})` }} />
      )}
      <div style={{ position: "absolute", left: -20, top: -54 - hoehe, width: 40, height: 54 }}>
        {!grau && <div style={{ position: "absolute", left: -36, top: -30, width: 112, height: 112, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(${farbe.hell},${0.42 * atmen}), transparent)` }} />}
        <svg width="40" height="54" viewBox="0 0 40 54" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id="pin-verlauf" x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#c9c3ef" />
            </linearGradient>
          </defs>
          <path d="M20 53 C20 53 3 32 3 20 A17 17 0 1 1 37 20 C37 32 20 53 20 53 Z" fill={kopf} stroke={grau ? "rgba(200,198,225,.55)" : "rgba(255,255,255,.9)"} strokeWidth={grau ? 1.5 : 1} strokeDasharray={grau ? "4 3" : undefined} />
          <circle cx="20" cy="20" r="6.5" fill={grau ? "rgba(5,7,26,.55)" : `rgb(${farbe.tief})`} />
          {!grau && <path d="M10 12 A12 12 0 0 1 22 7" stroke="rgba(255,255,255,.9)" strokeWidth="2" fill="none" strokeLinecap="round" />}
        </svg>
        {stern && (
          <div style={{ position: "absolute", left: 46, top: 6, padding: "4px 10px 4px 8px", borderRadius: 12, background: "rgba(10,12,34,.62)", border: `1px solid rgba(${farbe.licht},.22)`, boxShadow: "0 6px 18px rgba(0,0,0,.35)", fontFamily: ARCHIVO, fontWeight: 600, fontSize: 16, color: farbe.text, whiteSpace: "nowrap", opacity: glatt(FALL * 0.6, FALL + 3, t), transform: `translateX(${(1 - glatt(FALL * 0.6, FALL + 3, t)) * -8}px)` }}>
            <span style={{ color: GOLD }}>★</span> {stern}
          </div>
        )}
        {grau && (
          <div style={{ position: "absolute", left: 46, top: 6, padding: "4px 10px", borderRadius: 12, border: "1px dashed rgba(200,198,225,.45)", fontFamily: ARCHIVO, fontWeight: 600, fontSize: 16, color: farbe.grau, whiteSpace: "nowrap" }}>Du</div>
        )}
      </div>
    </div>
  );
};

// Plan reicht über die Karte hinaus (3-fache Fläche): nach dem Durchflug gibt es keine harte Kante
const Stadtplan: React.FC<{ f: number; duLicht?: boolean; pinsAb?: number; pinsTakt?: number; ohneDu?: boolean }> = ({ f, duLicht, pinsAb = 0, pinsTakt = 1, ohneDu }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: KARTE.w, height: KARTE.h }}>
    <svg width={KARTE.w * 3} height={KARTE.h * 3} viewBox={`${-KARTE.w} ${-KARTE.h} ${KARTE.w * 3} ${KARTE.h * 3}`} style={{ position: "absolute", left: -KARTE.w, top: -KARTE.h }}>
      <defs>
        <clipPath id="m01-nord"><path d={`${FLUSS} L -760 -570 L 1520 -570 Z`} /></clipPath>
        <clipPath id="m01-sued"><path d={`${FLUSS} L -760 1140 L 1520 1140 Z`} /></clipPath>
      </defs>
      {/* Blöcke (Grundfläche) */}
      <rect x={-KARTE.w} y={-KARTE.h} width={KARTE.w * 3} height={KARTE.h * 3} fill="#16161b" />
      <g clipPath="url(#m01-nord)">
        {NORD.map((l, i) => <path key={i} d={l.d} stroke={`rgba(150,150,162,${l.o})`} strokeWidth={l.w} fill="none" />)}
      </g>
      <g clipPath="url(#m01-sued)">
        {SUED.map((l, i) => <path key={i} d={l.d} stroke={`rgba(150,150,162,${l.o})`} strokeWidth={l.w} fill="none" />)}
      </g>
      {ALLEEN.map((l, i) => <path key={i} d={l.d} stroke={`rgba(165,165,178,${l.o})`} strokeWidth={l.w} fill="none" strokeLinecap="round" />)}
      {/* Fluss: dunkles Band mit feinen Ufern */}
      <path d={FLUSS} stroke="rgba(150,150,162,.35)" strokeWidth={62} fill="none" strokeLinecap="round" />
      <path d={FLUSS} stroke="#0c0c10" strokeWidth={58} fill="none" strokeLinecap="round" />
    </svg>
    {!ohneDu && (
      <div style={{ position: "absolute", left: DU.x, top: DU.y }}>
        <Pin t={99} f={f} grau={!duLicht} />
      </div>
    )}
    {PINS.map((p, i) => (
      <div key={i} style={{ position: "absolute", left: p.x, top: p.y }}>
        <Pin t={f - p.bei * pinsTakt - pinsAb} f={f} stern={p.stern} nr={i} />
      </div>
    ))}
  </div>
);

/** pinsTakt: Abstand der Pins strecken (1 = gemessen); pinsAb: Pins fallen so viele Frames später (negativ = schon gelandet); labelAb: Frame des Label-Wechsels; ohneDu: «Du»-Pin weglassen (Reel legt eigenen darüber)
 *  bild: feste Frame-Nummer (Storyboard/Wiederverwendung), ohneLabel: Kontext-Label aus, duLicht: «Du»-Pin leuchtet (Ende der Story) */
export const M01Kartenflug: React.FC<{ bild?: number; ohneLabel?: boolean; duLicht?: boolean; pinsAb?: number; pinsTakt?: number; labelAb?: number; ohneDu?: boolean }> = ({ bild, ohneLabel, duLicht, pinsAb = 0, pinsTakt = 1, labelAb, ohneDu }) => {
  const aktuell = useCurrentFrame();
  const f = bild ?? aktuell;
  const k = kamera(f);
  const welt = (x: number, y: number, s: number) => `translate(${x}px, ${y}px) scale(${s}) translate(${-KARTE.cx}px, ${-KARTE.cy}px)`;
  // Hintergrund: Parallax (bewegt sich nur zu einem Teil mit)
  const sHg = Math.pow(k.s, 0.18);
  const xHg = KARTE.cx + (k.x - KARTE.cx) * 0.25;
  const yHg = KARTE.cy + (k.y - KARTE.cy) * 0.25;

  // Zoom-Tempo aus der Kurve → Bewegungsunschärfe nur an der Spitze
  const v = Math.log(kamera(f + 0.5).s / kamera(f - 0.5).s) * 30; // ln/s
  const unschaerfe = Math.max(0, v - 1.1) * 4.5;
  const glas = 1 - glatt(SPITZE - 3, SPITZE + 4, f);
  const schliere = glatt(SPITZE - 3, SPITZE, f) * (1 - glatt(SPITZE, SPITZE + 4, f));
  const labelP = labelAb === undefined ? glatt(SPITZE - 3, SPITZE + 5, f) : glatt(labelAb - 3, labelAb + 5, f);

  return (
    <AbsoluteFill style={{ background: farbe.ink, overflow: "hidden" }}>
      <Schriften />
      <SchriftenR04 />
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="m01-vblur" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation={`${unschaerfe * 0.2} ${unschaerfe}`} />
        </filter>
      </svg>

      {/* Hintergrund neutral (Wunsch Gianluca 04.12.), leicht unscharf = Fokus liegt auf der Karte */}
      <AbsoluteFill style={{ transform: welt(xHg, yHg, sHg), transformOrigin: "0 0", filter: "blur(3px)" }}>
        {/* Neutral: Nachtblau-Verlauf + weiches, wanderndes Licht hinter der Karte + feines Korn */}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0b0d28 0%, #070923 45%, #04051a 100%)" }} />
        <AbsoluteFill style={{ background: `radial-gradient(38% 22% at ${50 + Math.sin(f / 50) * 6}% ${52 + Math.cos(f / 60) * 3}%, rgba(${farbe.tief},.42), transparent 72%)` }} />
        <AbsoluteFill style={{ background: `radial-gradient(30% 18% at ${30 + Math.cos(f / 70) * 5}% 20%, rgba(${farbe.licht},.05), transparent 70%)` }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 0.08, mixBlendMode: "screen" }}>
          <filter id="m01-korn"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={3} /></filter>
          <rect width={W} height={H} filter="url(#m01-korn)" />
        </svg>
      </AbsoluteFill>

      {/* Karte (Glas + Stadtplan) */}
      <AbsoluteFill style={{ filter: unschaerfe > 0.3 ? "url(#m01-vblur)" : undefined }}>
        <AbsoluteFill style={{ transform: welt(k.x, k.y, k.s), transformOrigin: "0 0" }}>
          <div style={{ position: "absolute", left: K0.x, top: K0.y, width: KARTE.w, height: KARTE.h }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 30, opacity: glas, background: `linear-gradient(155deg, rgba(${farbe.licht},.08), rgba(${farbe.licht},.02) 40%, rgba(${farbe.tief},.12))`, border: `1px solid rgba(${farbe.licht},.32)`, boxShadow: `inset 1px 1px 0 rgba(255,255,255,.4), 0 30px 80px rgba(0,0,0,.45)`, backdropFilter: glas > 0.5 ? "blur(4px)" : undefined }} />
            {/* im Glas: Plan an der Karte beschnitten */}
            <div style={{ position: "absolute", inset: 0, borderRadius: 30, overflow: "hidden", opacity: glas }}>
              <Stadtplan f={f} duLicht={duLicht} pinsAb={pinsAb} pinsTakt={pinsTakt} ohneDu={ohneDu} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,.06), transparent 35%, rgba(8,8,12,.45) 100%)" }} />
            </div>
            {/* nach dem Durchflug: derselbe Plan ohne Rand, weich ausgeblendet */}
            {glas < 0.999 && (
              <div style={{ position: "absolute", left: -KARTE.w, top: -KARTE.h, width: KARTE.w * 3, height: KARTE.h * 3, opacity: 1 - glas, WebkitMaskImage: "radial-gradient(ellipse 34% 40% at 46% 50%, black 55%, transparent 100%)" }}>
                <div style={{ position: "absolute", left: KARTE.w, top: KARTE.h }}>
                  <Stadtplan f={f} duLicht={duLicht} pinsAb={pinsAb} pinsTakt={pinsTakt} ohneDu={ohneDu} />
                </div>
              </div>
            )}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Lichtschliere am Durchflug */}
      {schliere > 0.01 && (
        <div style={{ position: "absolute", left: -100, top: 260 + 300 * (1 - schliere), width: W + 200, height: 16 + 40 * schliere, background: `linear-gradient(90deg, transparent, rgba(${farbe.licht},${0.6 * schliere}) 35%, rgba(255,255,255,${0.75 * schliere}) 55%, rgba(${farbe.hell},${0.5 * schliere}) 80%, transparent)`, filter: "blur(12px)", mixBlendMode: "screen" }} />
      )}

      {/* Fokus Mitte, Rand blass */}
      <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 50%, transparent 45%, rgba(5,7,26,.55) 85%, rgba(5,7,26,.8))", pointerEvents: "none" }} />

      {/* Ruhiges Kontext-Label */}
      {!ohneLabel && <div style={{ position: "absolute", top: 330, left: 60, width: 960, textAlign: "center", fontFamily: ARCHIVO, fontWeight: 600, fontStretch: "118%", fontSize: 40, letterSpacing: "0.2em", textTransform: "uppercase", color: farbe.text, textShadow: "0 3px 16px rgba(4,5,12,.9)" }}>
        <div style={{ position: "absolute", width: "100%", opacity: 1 - labelP, filter: `blur(${labelP * 12}px)` }}>Gerade sucht jemand</div>
        <div style={{ position: "absolute", width: "100%", opacity: labelP, filter: `blur(${(1 - labelP) * 12}px)` }}>Und findet: Konkurrenz</div>
      </div>}
      <Filmlook />
    </AbsoluteFill>
  );
};
