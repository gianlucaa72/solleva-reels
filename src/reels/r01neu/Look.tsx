// Reel 01 neu «Wer steht im Licht?»: Look (dunkel, Schiefer, Glas, Marmor in Violett-/Pinklicht).
// Referenzen: docs/referenzen/ref09-r01neu.md (Look) und ref10-r01neu-kamera.md (Kamera).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ARCHIVO, praegung } from "../r05/Look";

export const farbe = {
  ink: "#05040d",
  nacht: "#0b0820",
  tief: "#231650",
  violett: "#6c3fd4",
  lila: "#a98bff",
  pink: "#e889ff",
  text: "#f3f1fb",
  grau: "#aaa6c9",
  gold: "#ffe27a",
} as const;

export const asset = (p: string) => staticFile(`assets/${p}`);

// ---------- Hintergründe (Platzhalter im Code, echte Texturen kommen von Higgsfield) ----------
/** Schiefer: Relief aus Rauschen + Streiflicht. Platzhalter für die Higgsfield-Textur «dunkler Schiefer». */
export const Schiefer: React.FC<{ id: string; hell?: number; tint?: string }> = ({ id, hell = 0.55, tint = farbe.violett }) => (
  <AbsoluteFill style={{ background: farbe.ink }}>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <filter id={`schiefer-${id}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.011" numOctaves="5" seed={7} result="n" />
        <feDiffuseLighting in="n" surfaceScale="7" lightingColor="#8b86a8" result="l">
          <feDistantLight azimuth="235" elevation="38" />
        </feDiffuseLighting>
        <feColorMatrix in="l" type="matrix" values={`${hell} 0 0 0 -0.18  0 ${hell} 0 0 -0.18  0 0 ${hell * 1.1} 0 -0.14  0 0 0 1 0`} />
      </filter>
      <rect width="100%" height="100%" filter={`url(#schiefer-${id})`} />
    </svg>
    <AbsoluteFill style={{ background: `radial-gradient(120% 70% at 50% 45%, transparent 0%, ${farbe.ink}cc 75%), linear-gradient(180deg, ${tint}22, transparent 40%, ${tint}18)`, mixBlendMode: "normal" }} />
  </AbsoluteFill>
);

/** Leuchtender Planetenrand (Ref. 10 A) */
export const Planetenrand: React.FC<{ y?: number; r?: number; staerke?: number }> = ({ y = 1750, r = 1500, staerke = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 540 - r, top: y, width: r * 2, height: r * 2, borderRadius: "50%", background: farbe.ink, boxShadow: `0 -8px 30px rgba(233,220,255,${0.9 * staerke}), 0 -40px 120px rgba(169,139,255,${0.8 * staerke}), 0 -120px 260px rgba(108,63,212,${0.7 * staerke}), inset 0 30px 80px rgba(108,63,212,${0.5 * staerke})` }} />
  </AbsoluteFill>
);

/** Lichtkegel von oben (Ref. 09 Bild 4) */
export const Spot: React.FC<{ x?: number; breite?: number; boden?: number; staerke?: number; farbeLicht?: string }> = ({ x = 540, breite = 700, boden = 1450, staerke = 1, farbeLicht = "220,210,255" }) => (
  <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
    <div style={{ position: "absolute", left: x - breite / 2, top: -100, width: breite, height: boden + 100, clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)", background: `linear-gradient(180deg, rgba(${farbeLicht},${0.55 * staerke}), rgba(${farbeLicht},${0.12 * staerke}) 85%, transparent)`, filter: "blur(18px)" }} />
    <div style={{ position: "absolute", left: x - breite * 0.55, top: boden - 70, width: breite * 1.1, height: 140, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(${farbeLicht},${0.6 * staerke}), transparent)`, filter: "blur(10px)" }} />
  </AbsoluteFill>
);

/** Glas-Karte (Ref. 10 A) */
export const GlasKarte: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 34, background: "linear-gradient(150deg, rgba(255,255,255,.16), rgba(169,139,255,.07) 45%, rgba(108,63,212,.16))", border: "1.5px solid rgba(230,220,255,.45)", boxShadow: "0 30px 90px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.5), 0 0 60px rgba(108,63,212,.35)", backdropFilter: "blur(14px)", ...style }}>{children}</div>
);

/** Platzhalter-Hinweis für Higgsfield-Objekte (gelb, nur im Storyboard) */
export const Platzhalter: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <div style={{ position: "absolute", left: x, top: y, maxWidth: 520, background: "rgba(5,4,13,.78)", color: farbe.gold, border: `1.5px dashed ${farbe.gold}`, fontFamily: "JetBrains Mono", fontSize: 21, lineHeight: 1.3, padding: "6px 10px", borderRadius: 6 }}>{text}</div>
);

export const Freigestellt: React.FC<{ src: string; x: number; y: number; h: number; style?: React.CSSProperties }> = ({ src, x, y, h, style }) => (
  <Img src={asset(src)} style={{ position: "absolute", left: x, top: y, height: h, ...style }} />
);

// ---------- Typografie (Archivo 900 breit, violette Prägung; wie Reel 04/05) ----------
export const titel = (size: number, tiefe = 7): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 900,
  fontStretch: "112%",
  fontSize: size,
  lineHeight: 0.95,
  textTransform: "uppercase",
  color: farbe.text,
  textShadow: [...praegung(tiefe, "#7b62d6", "#1c1550"), `0 ${tiefe + 12}px 30px rgba(4,5,12,.8)`].join(","),
});
export const schluessel = (tiefe = 7): React.CSSProperties => ({
  color: farbe.lila,
  textShadow: [...praegung(tiefe, "#5a3bc4", "#1c1550"), `0 ${tiefe + 12}px 30px rgba(4,5,12,.8)`, "0 0 50px rgba(169,139,255,.4)"].join(","),
});
export const kontur = (size: number, farbeK = "rgba(220,210,255,.55)"): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 900,
  fontStretch: "112%",
  fontSize: size,
  lineHeight: 0.95,
  textTransform: "uppercase",
  color: "transparent",
  WebkitTextStroke: `2.5px ${farbeK}`,
});
/** Kleines Kontext-Label oben (Ref. 10 A: ruhiges Wort-Label, wechselt pro Phrase) */
export const label = (size = 40): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 600,
  fontStretch: "118%",
  fontSize: size,
  letterSpacing: "0.22em",
  textTransform: "uppercase",
  color: farbe.grau,
  textShadow: "0 3px 16px rgba(4,5,12,.9)",
});
