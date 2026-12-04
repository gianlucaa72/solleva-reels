// M01 Kartenflug v2: Fahrt in eine fast durchsichtige Glaskarte (Zoom-Through), nach Ref. 10 A.
// Feedback Gianluca 03.12.2026 zu v1: Kamera hackte am Anfang und zoomte dann «bam» → jetzt EINE Bewegung
// über den ganzen Clip (Minimum-Jerk auf verzogener Zeit, im Log-Massstab), kein Halt, kein Knick.
// Planet zurückhaltend, Glas fast unsichtbar, Inhalt = Diagramm (Klicks: Konkurrenz vs. Du), neutral statt violett.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Schriften } from "../components/Basis";
import { Filmlook } from "../kamera/welt";
import { ARCHIVO } from "../reels/r05/Look";
import { SchriftenR04 } from "../reels/r04/Look";

export const M01_DAUER = 84;

const W = 1080;
const H = 1920;
// Palette «Visitenkarte»: Nachtblau #070A24 + tiefes Violett #3B1E8C (aus dem Logo), kein Lavendel
const farbe = { ink: "#05071a", nacht: "#0b0d2e", text: "#f2f1f8", grau: "#a5a3bf", licht: "232,230,250", tief: "59,30,140" };
const KARTE = { x: 192, y: 690, w: 705, h: 560 };
const KX = KARTE.x + KARTE.w / 2;
const KY = KARTE.y + KARTE.h / 2;
const S_END = 1.75;
const FOKUS_END = { x: 521, y: 985 }; // alle vier Balken bleiben im Bild, «Du» ist die Pointe

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const minJerk = (u: number) => u * u * u * (10 - 15 * u + 6 * u * u);
const glatt = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Eine Fahrt von Frame 0 bis FAHRT_ENDE. Zeit wird verzogen (t^A), damit die Fahrt lange sanft anläuft
// und die höchste Geschwindigkeit spät liegt (bei ~72 % = Durchflug), danach weich ausläuft.
export const FAHRT_ENDE = 66;
const A = 2.1;
// Grundbewegung (15 %): von Frame 0 an schon in Fahrt (kein Stillstand), läuft mit sin-Auslauf weich aus
const GRUND = 0.15;
export const fahrt = (f: number) => {
  const t = Math.min(1, Math.max(0, f / FAHRT_ENDE));
  return GRUND * Math.sin((t * Math.PI) / 2) + (1 - GRUND) * minJerk(Math.pow(t, A));
};
// Zeitpunkt der grössten Geschwindigkeit (für Unschärfe, Label, Glas)
const SPITZE = FAHRT_ENDE * Math.pow(0.5, 1 / A);

const BALKEN = [
  { name: "Konkurrenz", wert: 0.92, hell: true },
  { name: "Konkurrenz", wert: 0.71, hell: true },
  { name: "Konkurrenz", wert: 0.55, hell: true },
  { name: "Du", wert: 0.04, hell: false },
];

// Diagramm in der Karte. wachsen 0..1: Balken wachsen beim Hineinfahren
const Diagramm: React.FC<{ wachsen: number; f: number }> = ({ wachsen, f }) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: ARCHIVO }}>
    <div style={{ position: "absolute", left: 40, top: 34, fontWeight: 700, fontSize: 34, color: farbe.text, letterSpacing: "0.01em" }}>Klicks auf Google</div>
    <div style={{ position: "absolute", right: 40, top: 40, display: "flex", gap: 8 }}>
      <div style={{ width: 70, height: 20, borderRadius: 10, background: `rgba(${farbe.licht},.55)` }} />
      <div style={{ width: 26, height: 20, borderRadius: 10, background: `rgba(${farbe.licht},.25)` }} />
    </div>
    {[0, 1, 2, 3].map((i) => (
      <div key={i} style={{ position: "absolute", left: 40, right: 40, top: 130 + i * 85, height: 1, background: `rgba(${farbe.licht},.10)` }} />
    ))}
    {BALKEN.map((b, i) => {
      const verz = i * 0.08;
      const p = glatt(verz, verz + 0.7, wachsen);
      const hoehe = b.wert * 330 * (0.35 + 0.65 * p); // Diagramm von Anfang an lesbar, wächst beim Hineinfahren
      const x = 70 + i * 150;
      return (
        <div key={i}>
          <div style={{ position: "absolute", left: x, top: 430 - hoehe, width: 64, height: hoehe, borderRadius: "10px 10px 2px 2px", background: b.hell ? `linear-gradient(180deg, rgba(${farbe.licht},.85), rgba(${farbe.licht},.25))` : "rgba(255,190,120,.95)", boxShadow: b.hell ? `0 0 24px rgba(${farbe.licht},.25)` : "0 0 18px rgba(255,170,90,.6)" }} />
          <div style={{ position: "absolute", left: x - 30, width: 124, top: 448, textAlign: "center", fontSize: 19, fontWeight: 600, color: b.hell ? farbe.grau : "rgba(255,200,140,1)" }}>{b.name}</div>
        </div>
      );
    })}
    <div style={{ position: "absolute", left: 40, top: 500, fontSize: 18, color: farbe.grau, fontFamily: "JetBrains Mono", opacity: 0.8 }}>Seite 1 · {Math.round(91 + 3 * Math.sin(f / 25))} % aller Klicks</div>
  </div>
);

/** Zurückhaltender Horizont: dunkle Kugel, nur ein weicher, schwacher Lichtrand */
const Horizont: React.FC<{ drift: number }> = ({ drift }) => {
  const r = 1150;
  const cx = 1250 + drift;
  const cy = 2150;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(60% 34% at 70% 88%, rgba(${farbe.tief},.55), transparent 72%)` }} />
      <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: `radial-gradient(circle at 25% 20%, #2a1a6a, #100b36 30%, ${farbe.ink} 55%)`, boxShadow: `-2px -4px 10px rgba(${farbe.licht},.35), -20px -30px 90px rgba(${farbe.tief},.7), -60px -90px 260px rgba(${farbe.tief},.5)` }} />
    </AbsoluteFill>
  );
};

export const M01Kartenflug: React.FC = () => {
  const f = useCurrentFrame();
  const p = fahrt(f);

  // Kamera im Log-Massstab: gleiche Wahrnehmung der Zoom-Geschwindigkeit über die ganze Fahrt
  const s = Math.exp(Math.log(S_END) * p);
  const fx = mix(KX, FOKUS_END.x, p);
  const fy = mix(KY, FOKUS_END.y, p);
  const welt = (sc: number, x: number, y: number) => `translate(${W / 2}px, ${H / 2}px) scale(${sc}) translate(${-x}px, ${-y}px)`;
  const sHg = Math.exp(Math.log(S_END) * p * 0.25); // Hintergrund: Parallax

  // Geschwindigkeit (für Bewegungsunschärfe) direkt aus der Kurve
  const v = (fahrt(f + 0.5) - fahrt(f - 0.5)) / (fahrt(SPITZE + 0.5) - fahrt(SPITZE - 0.5)); // 0..1
  const unschaerfe = (Math.max(0, v - 0.55) / 0.45) * 7; // nur ein Hauch an der Spitze
  const glas = 1 - 0.85 * glatt(SPITZE - 4, SPITZE + 5, f);
  const wachsen = glatt(SPITZE - 6, FAHRT_ENDE + 6, f);
  const labelP = glatt(SPITZE - 2, SPITZE + 6, f);
  const drift = Math.sin(f / 45) * 14;

  return (
    <AbsoluteFill style={{ background: farbe.ink, overflow: "hidden" }}>
      <Schriften />
      <SchriftenR04 />
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="m01-vblur" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation={`${unschaerfe * 0.15} ${unschaerfe}`} />
        </filter>
      </svg>

      <AbsoluteFill style={{ filter: unschaerfe > 0.3 ? "url(#m01-vblur)" : undefined }}>
        <AbsoluteFill style={{ transform: welt(sHg, mix(KX, FOKUS_END.x, p * 0.25), mix(KY, FOKUS_END.y, p * 0.25)), transformOrigin: "0 0" }}>
          <AbsoluteFill style={{ background: `linear-gradient(180deg, ${farbe.nacht}, ${farbe.ink} 60%)` }} />
          <AbsoluteFill style={{ background: `radial-gradient(50% 28% at ${35 + drift / 10}% 15%, rgba(${farbe.tief},.45), transparent 70%)` }} />
          <Horizont drift={drift} />
        </AbsoluteFill>
        <AbsoluteFill style={{ transform: welt(s, fx, fy), transformOrigin: "0 0" }}>
          <div style={{ position: "absolute", left: KARTE.x, top: KARTE.y, width: KARTE.w, height: KARTE.h }}>
            {/* Glas: praktisch durchsichtig, feine helle Kante, oben links etwas Glanz */}
            <div style={{ position: "absolute", inset: 0, borderRadius: 30, opacity: glas, background: `linear-gradient(155deg, rgba(${farbe.licht},.07), rgba(${farbe.licht},.015) 40%, rgba(${farbe.licht},.03))`, border: `1px solid rgba(${farbe.licht},.28)`, boxShadow: `inset 1px 1px 0 rgba(255,255,255,.35), inset -1px -1px 0 rgba(${farbe.licht},.08)`, backdropFilter: "blur(3px)" }} />
            <Diagramm wachsen={wachsen} f={f} />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Ruhiges Kontext-Label (Bildschirm-Ebene): Wechsel mit kurzem Blur an der Fahrt-Spitze */}
      <div style={{ position: "absolute", top: 330, left: 60, width: 960, textAlign: "center", fontFamily: ARCHIVO, fontWeight: 600, fontStretch: "118%", fontSize: 40, letterSpacing: "0.2em", textTransform: "uppercase", color: farbe.text }}>
        <div style={{ position: "absolute", width: "100%", opacity: 1 - labelP, filter: `blur(${labelP * 12}px)` }}>Gerade sucht jemand</div>
        <div style={{ position: "absolute", width: "100%", opacity: labelP, filter: `blur(${(1 - labelP) * 12}px)` }}>Und findet: Konkurrenz</div>
      </div>
      <Filmlook />
    </AbsoluteFill>
  );
};
