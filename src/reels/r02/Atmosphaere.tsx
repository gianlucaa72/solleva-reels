// Reel 2 «Vier Schichten»: lebendige Hintergründe (Wunsch Gianluca, 14.12.2026).
// Liegt in jeder Welt HINTER dem Inhalt und wird mit ihr zusammen geschnitten (Riss, Kreis, Spotlight),
// es liegen also nie zwei Szenen halbtransparent übereinander.
// Regel: der Hintergrund lenkt nie vom Text ab. Bemerkt man die Bewegung bewusst, ist sie zu stark → halbieren.
import React from "react";
import { AbsoluteFill } from "remotion";

const TAU = Math.PI * 2;
const klemm = (x: number) => Math.min(1, Math.max(0, x));

// ---------- 1. Lichtflecken ----------
// Sehr grosse, weiche Farbflächen (Blur 220 px), Deckkraft 8–15 %, driften auf Sinus-Bahnen (eine Bewegung 8–15 s).
type Fleck = { farbe: string; op: number; x: number; y: number; d: number; ax: number; ay: number; px: number; py: number; phase: number };
// ---------- 2. Lichteinfall ----------
// Ein weicher Schein vom Rand (oben ODER unten), keine Kanten, pulsiert ± 5 % über 4 s.
type Einfall = { von: "oben" | "unten"; farbe: string; op: number };
// ---------- 4. Feines Raster (nur helle Szenen) ----------
// Linien 1 px, Deckkraft 8 %, zum Rand weich ausgeblendet; die Lichtflecken wandern darüber.
export type Stimmung = { flecken: Fleck[]; einfall: Einfall; raster?: boolean };
const RASTER = 54; // Zellgrösse in px
const FeinRaster: React.FC = () => (
  <AbsoluteFill style={{
    backgroundImage: "linear-gradient(rgba(20,18,58,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(20,18,58,.08) 1px, transparent 1px)",
    backgroundSize: `${RASTER}px ${RASTER}px`, backgroundPosition: `${540 % RASTER}px ${960 % RASTER}px`,
    maskImage: "radial-gradient(68% 52% at 50% 48%, #000 30%, rgba(0,0,0,.5) 60%, transparent 100%)",
    WebkitMaskImage: "radial-gradient(68% 52% at 50% 48%, #000 30%, rgba(0,0,0,.5) 60%, transparent 100%)",
  }} />
);

const S = 30; // Frames pro Sekunde
export const STIMMUNGEN = {
  // Rad + Marke: hell, fast weisse Flecken, Licht von oben
  rad: {
    flecken: [
      { farbe: "#FFFFFF", op: 0.15, x: 260, y: 520, d: 1100, ax: 170, ay: 120, px: 13 * S, py: 11 * S, phase: 0 },
      { farbe: "#ECE6FF", op: 0.12, x: 850, y: 1350, d: 1200, ax: 150, ay: 160, px: 15 * S, py: 12 * S, phase: 2.1 },
      { farbe: "#F6F2FF", op: 0.1, x: 620, y: 1750, d: 1000, ax: 190, ay: 90, px: 10 * S, py: 14 * S, phase: 4.2 },
    ],
    einfall: { von: "oben", farbe: "236,230,255", op: 0.5 },
    raster: true,
  },
  // Struktur (Raster): hell, Licht von oben (wie das Oberlicht im Studio)
  struktur: {
    flecken: [
      { farbe: "#ECE6FF", op: 0.13, x: 820, y: 560, d: 1150, ax: 160, ay: 130, px: 12 * S, py: 14 * S, phase: 1.3 },
      { farbe: "#FFFFFF", op: 0.15, x: 240, y: 1300, d: 1200, ax: 180, ay: 140, px: 14 * S, py: 10 * S, phase: 3.0 },
    ],
    einfall: { von: "oben", farbe: "236,230,255", op: 0.45 },
  },
  // Knopf (dunkel): Lila + Lavendel, Licht von unten
  knopf: {
    flecken: [
      { farbe: "#6C3FD4", op: 0.12, x: 300, y: 700, d: 1150, ax: 150, ay: 120, px: 11 * S, py: 13 * S, phase: 0.6 },
      { farbe: "#A98BFF", op: 0.08, x: 820, y: 1450, d: 1100, ax: 140, ay: 150, px: 14 * S, py: 9 * S, phase: 2.6 },
    ],
    einfall: { von: "unten", farbe: "108,63,212", op: 0.3 },
  },
  // Fundament (Lila-Bühne): Lavendel + Lila, Licht von unten (Bühne)
  glas: {
    flecken: [
      { farbe: "#A98BFF", op: 0.1, x: 250, y: 560, d: 1200, ax: 170, ay: 130, px: 13 * S, py: 15 * S, phase: 0.2 },
      { farbe: "#6C3FD4", op: 0.15, x: 860, y: 1100, d: 1250, ax: 150, ay: 170, px: 15 * S, py: 11 * S, phase: 2.4 },
      { farbe: "#ECE6FF", op: 0.08, x: 420, y: 1700, d: 1000, ax: 200, ay: 90, px: 9 * S, py: 12 * S, phase: 4.5 },
    ],
    einfall: { von: "unten", farbe: "169,139,255", op: 0.22 },
  },
  // Weiss + Endkarte: fast weisse und lavendelfarbene Flecken, Licht von oben
  weiss: {
    flecken: [
      { farbe: "#ECE6FF", op: 0.15, x: 820, y: 420, d: 1150, ax: 160, ay: 120, px: 14 * S, py: 12 * S, phase: 1.0 },
      { farbe: "#F3EFFF", op: 0.12, x: 220, y: 1250, d: 1200, ax: 170, ay: 150, px: 12 * S, py: 15 * S, phase: 3.4 },
      { farbe: "#E4DBFF", op: 0.08, x: 760, y: 1750, d: 1000, ax: 180, ay: 100, px: 10 * S, py: 13 * S, phase: 5.1 },
    ],
    einfall: { von: "oben", farbe: "228,219,255", op: 0.4 },
    raster: true,
  },
} satisfies Record<string, Stimmung>;

export const Atmosphaere: React.FC<{ f: number; s: Stimmung }> = ({ f, s }) => {
  const puls = 1 + 0.05 * Math.sin((TAU * f) / (4 * S)); // ± 5 % über 4 s
  const e = s.einfall;
  const y = e.von === "oben" ? "-8%" : "108%";
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {s.raster && <FeinRaster />}
      {/* Lichteinfall: elliptischer Schein, läuft ohne Kante aus */}
      <AbsoluteFill style={{
        opacity: e.op * puls,
        background: `radial-gradient(95% 42% at 50% ${y}, rgba(${e.farbe},1) 0%, rgba(${e.farbe},.55) 35%, rgba(${e.farbe},.18) 65%, rgba(${e.farbe},0) 100%)`,
      }} />
      {/* Lichtflecken */}
      {s.flecken.map((k, i) => {
        const cx = k.x + k.ax * Math.sin((TAU * f) / k.px + k.phase);
        const cy = k.y + k.ay * Math.sin((TAU * f) / k.py + k.phase * 1.7);
        return (
          <div key={i} style={{
            position: "absolute", left: cx - k.d / 2, top: cy - k.d / 2, width: k.d, height: k.d, borderRadius: "50%",
            background: k.farbe, opacity: k.op, filter: "blur(220px)",
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 6. Licht-Sweep bei den grossen Szenenwechseln ----------
// Ein breites, sehr weiches Lichtband zieht einmal diagonal durch (1,2 s, Deckkraft max. 10 %).
export const SWEEP_D = 36;
export const LichtSweep: React.FC<{ f: number; start: number; farbe: string }> = ({ f, start, farbe }) => {
  const t = (f - start) / SWEEP_D;
  if (t <= 0 || t >= 1) return null;
  const weich = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // sanft an, sanft aus
  const pos = -40 + 180 * weich; // Bandmitte in % der Diagonale
  const op = 0.1 * Math.sin(Math.PI * klemm(t));
  return (
    <AbsoluteFill style={{
      opacity: op,
      background: `linear-gradient(115deg, rgba(${farbe},0) ${pos - 38}%, rgba(${farbe},.55) ${pos - 16}%, rgba(${farbe},1) ${pos}%, rgba(${farbe},.55) ${pos + 16}%, rgba(${farbe},0) ${pos + 38}%)`,
    }} />
  );
};

// ---------- 4. Kontaktschatten ----------
// Weicher, breiter Schatten (Deckkraft 10–20 %): Kern + breiter Hof, damit Objekte auf einer Fläche stehen.
export const Kontaktschatten: React.FC<{ cx: number; y: number; w: number; op?: number; style?: React.CSSProperties }> = ({ cx, y, w, op = 1, style }) => (
  <div style={{ position: "absolute", left: 0, top: 0, opacity: op, pointerEvents: "none", ...style }}>
    <div style={{ position: "absolute", left: cx - w * 0.62, top: y - w * 0.11, width: w * 1.24, height: w * 0.22, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(30,28,50,.10), rgba(30,28,50,0))", filter: "blur(18px)" }} />
    <div style={{ position: "absolute", left: cx - w * 0.46, top: y - w * 0.035, width: w * 0.92, height: w * 0.07, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(30,28,50,.18), rgba(30,28,50,0))", filter: "blur(8px)" }} />
  </div>
);
