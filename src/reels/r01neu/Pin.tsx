// Reel 01 neu «Der graue Pin»: Hauptfigur in gross + Farben/Schrift dieser Story.
// Palette wie Visitenkarte: Nachtblau + tiefes Violett, kein Lavendel; Gold nur für Bewertungssterne.
import React from "react";
import { ARCHIVO, praegung } from "../r05/Look";

export const pin = {
  nacht: "#070A24",
  nacht2: "#0b0d28",
  violett: "#3B1E8C",
  violettHell: "#5a3bc4",
  hell: "#F6F5FC",
  grau: "#a5a3bf",
  gold: "#F2C46D",
} as const;

/**
 * Der Pin als Figur. zustand: 0 = grau/gestrichelt («Du», unsichtbar), 1 = voll leuchtend.
 * h = Höhe in px; Spitze liegt bei (0,0) des Elternelements, gedreht um die Spitze.
 */
export const GrosserPin: React.FC<{ h: number; licht?: number; drehung?: number; liegend?: boolean; label?: string; aufHell?: boolean; style?: React.CSSProperties }> = ({
  h,
  aufHell,
  licht = 0,
  drehung = 0,
  label,
  style,
}) => {
  const w = (h * 40) / 54;
  const id = `gp-${Math.round(h)}-${Math.round(licht * 100)}`;
  const grauA = 1 - licht;
  return (
    <div style={{ position: "absolute", left: -w / 2, top: -h, width: w, height: h, transformOrigin: "50% 100%", transform: `rotate(${drehung}deg)`, ...style }}>
      {licht > 0 && (
        <div style={{ position: "absolute", left: -w * 1.2, top: -h * 0.75, width: w * 3.4, height: w * 3.4, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(246,245,252,${0.55 * licht}), rgba(90,59,196,${0.35 * licht}) 45%, transparent)`, mixBlendMode: "screen" }} />
      )}
      <svg width={w} height={h} viewBox="0 0 40 54" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor={aufHell && licht < 0.5 ? "rgba(214,212,228,.95)" : `rgba(255,255,255,${0.15 + 0.85 * licht})`} />
            <stop offset="1" stopColor={`rgba(${Math.round(120 + 81 * licht)},${Math.round(118 + 77 * licht)},${Math.round(150 + 89 * licht)},${0.45 + 0.55 * licht})`} />
          </linearGradient>
        </defs>
        <path
          d="M20 53 C20 53 3 32 3 20 A17 17 0 1 1 37 20 C37 32 20 53 20 53 Z"
          fill={`url(#${id})`}
          stroke={aufHell && licht < 0.5 ? "rgba(7,10,36,.42)" : `rgba(${licht > 0.5 ? "255,255,255" : "200,198,225"},${0.55 + 0.4 * licht})`}
          strokeWidth={0.9}
          strokeDasharray={grauA > 0.5 ? "3 2.4" : undefined}
        />
        <circle cx="20" cy="20" r="6.5" fill={licht > 0.5 ? pin.violett : "rgba(5,7,26,.6)"} />
        {licht > 0.3 && <path d="M10 12 A12 12 0 0 1 22 7" stroke={`rgba(255,255,255,${licht})`} strokeWidth="1.6" fill="none" strokeLinecap="round" />}
      </svg>
      {label && (
        <div style={{ position: "absolute", left: w * 1.1, top: h * 0.08, padding: `${h * 0.03}px ${h * 0.07}px`, borderRadius: h * 0.08, border: `${Math.max(1, h / 90)}px dashed rgba(200,198,225,.5)`, fontFamily: ARCHIVO, fontWeight: 600, fontSize: h * 0.13, color: pin.grau, whiteSpace: "nowrap", transform: `rotate(${-drehung}deg)` }}>
          {label}
        </div>
      )}
    </div>
  );
};

/** Bodenschatten des Pins; hoehe = Abstand Pin–Boden in px (grösser = blasser, kleiner) */
export const PinSchatten: React.FC<{ breite: number; hoehe?: number }> = ({ breite, hoehe = 0 }) => {
  const k = 1 / (1 + hoehe / 250);
  return <div style={{ position: "absolute", left: (-breite * k) / 2, top: -breite * 0.09, width: breite * k, height: breite * 0.18, borderRadius: "50%", background: `rgba(0,0,0,${0.6 * k})`, filter: `blur(${4 + hoehe / 25}px)` }} />;
};

// ---------- Schrift (Archivo 900 breit, Prägung in tiefem Violett) ----------
export const kopf = (size: number, tiefe = 7, auf: "dunkel" | "hell" = "dunkel"): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 900,
  fontStretch: "112%",
  fontSize: size,
  lineHeight: 0.95,
  textTransform: "uppercase",
  color: auf === "dunkel" ? pin.hell : pin.nacht,
  textShadow: auf === "dunkel" ? [...praegung(tiefe, "#5a3bc4", "#1a0d45"), `0 ${tiefe + 12}px 30px rgba(4,5,12,.8)`].join(",") : "none",
});
export const zeile = (size: number, auf: "dunkel" | "hell" = "dunkel"): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 600,
  fontStretch: "112%",
  fontSize: size,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: auf === "dunkel" ? "rgba(246,245,252,.88)" : "rgba(7,10,36,.8)",
});
export const kontur = (size: number, farbeStrich = "rgba(246,245,252,.55)"): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 900,
  fontStretch: "112%",
  fontSize: size,
  lineHeight: 0.95,
  textTransform: "uppercase",
  color: "transparent",
  WebkitTextStroke: `2px ${farbeStrich}`,
});
