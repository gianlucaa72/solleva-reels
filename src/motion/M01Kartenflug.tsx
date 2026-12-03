// M01 Kartenflug: Fahrt in eine Glaskarte, die nächste Szene liegt darin (Zoom-Through).
// Nachgebaut nach Ref. 10 A (blauer Clip, 1,4–2,6 s), gemessen mit reanimate:
// docs/referenzen/ref10-messung-karte.md. Phasen (ab Frame VOR):
//   0–14  Anlauf: Karte wächst, beschleunigend (Kurve ~ t^1.7)
//  14–22  Durchflug: Kamera fährt in den Karteninhalt (×2), Rahmen löst sich, senkrechte Unschärfe, Lichtschliere
//  22–31  Landung: Inhalt setzt sich, ease-out, kein Nachschwingen (eine Ebene, kein Szenenschnitt)
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Schriften } from "../components/Basis";
import { Filmlook } from "../kamera/welt";
import { SchriftenR04 } from "../reels/r04/Look";
import { farbe, GlasKarte, label, schluessel, titel } from "../reels/r01neu/Look";

export const VOR = 24; // ruhiger Vorlauf vor dem gemessenen Ausschnitt
export const M01_DAUER = VOR + 60;

const W = 1080;
const H = 1920;
// Karte wie im Original: ~70 % Bildbreite, leicht quer, Mitte etwas rechts
const KARTE = { x: 192, y: 670, w: 705, h: 600 };
const KX = KARTE.x + KARTE.w / 2;
const KY = KARTE.y + KARTE.h / 2;
// Endbild nach dem Durchflug: Inhalt ×2, linker Rand angeschnitten (wie «Statistics» im Original)
const S_END = 2.2;
const FOKUS_END = { x: 465, y: 1079 };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeIn = (p: number) => Math.pow(p, 1.8); // gemessen: Kante 44→20 px, nach der Hälfte erst 29 % des Wegs
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Suchergebnisse im Karteninneren (eine Ebene, wird von der Kamera gross gefahren, kein Szenenschnitt)
const Ergebnisse: React.FC = () => {
  const k = 1.2;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 38 * k, top: 30 * k, fontFamily: "Barlow", fontWeight: 700, fontSize: 32 * k, color: farbe.text, whiteSpace: "nowrap" }}>
        <span style={{ color: farbe.lila }}>⌕</span>&nbsp; Schreiner in der Nähe
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 38 * k, top: (232 + i * 105) * k, width: (480 - (i % 2) * 70) * k }}>
          <div style={{ height: 14 * k, width: 190 * k, borderRadius: 7 * k, background: i < 2 ? farbe.lila : "rgba(220,210,255,.35)", opacity: 0.9 }} />
          <div style={{ marginTop: 14 * k, height: 10 * k, borderRadius: 5 * k, background: "rgba(220,210,255,.22)" }} />
          <div style={{ marginTop: 10 * k, height: 10 * k, width: "70%", borderRadius: 5 * k, background: "rgba(220,210,255,.16)" }} />
        </div>
      ))}
    </div>
  );
};

/** Grosser Planet unten rechts, Rand leuchtet nach oben links (Ref. 10 A) */
const Planet: React.FC<{ drift: number }> = ({ drift }) => {
  const r = 1050;
  const cx = 1380 + drift;
  const cy = 2050;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(55% 40% at 78% 82%, rgba(169,139,255,.55), rgba(108,63,212,.28) 45%, transparent 75%)` }} />
      <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: `radial-gradient(circle at 22% 18%, #fbefff 0%, #c9a6ff 4%, #8a62ee 10%, #4d27b0 20%, #20105a 34%, #0b0622 52%, ${farbe.ink} 70%)`, boxShadow: `-4px -8px 18px rgba(255,245,255,.95), -20px -30px 90px rgba(232,137,255,.6), -60px -80px 240px rgba(169,139,255,.55), -120px -160px 420px rgba(108,63,212,.5)` }} />
    </AbsoluteFill>
  );
};

export const M01Kartenflug: React.FC = () => {
  const f = useCurrentFrame();
  const g = f - VOR; // Zeit im gemessenen Ausschnitt

  // Kamera: eine durchgehende Fahrt (keine zweite Szene)
  const vor = interpolate(f, [0, VOR], [0, 1], clamp);
  const sVor = 1 + 0.04 * easeOut(vor); // Vorlauf 1.00 → 1.04
  const pA = easeIn(interpolate(g, [0, 14], [0, 1], clamp)); // Anlauf, gemessen 1 → 1.24
  const pD = easeInOut(interpolate(g, [14, 20], [0, 1], clamp)); // Durchflug (Ref.: ab Frame 20 scharf)
  const pL = easeOut(interpolate(g, [20, 29], [0, 1], clamp)); // Landung, kein Nachschwingen
  const sAnlauf = sVor * (1 + 0.24 * pA);
  const s = mix(sAnlauf, S_END, pD) * (1 + 0.04 * pL);
  const fx = mix(KX, FOKUS_END.x, pD);
  const fy = mix(KY, FOKUS_END.y, pD);
  const setzen = -75 * pA - 30 * pL; // Anlauf steigt leicht (Kartenoberkante 0,36 → 0,27 H) // Landung: Inhalt setzt sich leicht nach oben (Messung 75 → 67)
  const welt = (sc: number, fxx: number, fyy: number) => `translate(${W / 2}px, ${H / 2 + setzen}px) scale(${sc}) translate(${-fxx}px, ${-fyy}px)`;
  // Hintergrund mit weniger Tiefe (Parallax): wächst nur zu 30 % mit
  const sHg = 1 + (s - 1) * 0.3;

  const unschaerfe = g >= 14 && g <= 21 ? Math.sin(((g - 14) / 7) * Math.PI) * 20 : 0;
  const schliere = g >= 15 && g <= 21 ? Math.sin(((g - 15) / 6) * Math.PI) : 0;
  const glas = 1 - interpolate(g, [15, 19], [0, 1], clamp); // Kartenrahmen löst sich auf

  const labelWechsel = g >= 15;
  const labelBlur = g >= 13 && g <= 17 ? Math.sin(((g - 13) / 4) * Math.PI) * 10 : 0;
  const drift = Math.sin(f / 40) * 18;

  return (
    <AbsoluteFill style={{ background: farbe.ink, overflow: "hidden" }}>
      <Schriften />
      <SchriftenR04 />
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="m01-vblur" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation={`${unschaerfe * 0.12} ${unschaerfe}`} />
        </filter>
      </svg>

      <AbsoluteFill style={{ filter: unschaerfe > 0.5 ? "url(#m01-vblur)" : undefined }}>
        {/* Hintergrund-Ebene */}
        <AbsoluteFill style={{ transform: welt(sHg, mix(KX, FOKUS_END.x, pD * 0.3), mix(KY, FOKUS_END.y, pD * 0.3)), transformOrigin: "0 0" }}>
          <AbsoluteFill style={{ background: `linear-gradient(180deg, #120a35, ${farbe.ink} 55%)` }} />
          <AbsoluteFill style={{ background: `radial-gradient(40% 22% at ${30 + drift / 20}% 12%, rgba(108,63,212,.45), transparent 70%)` }} />
          <Planet drift={drift} />
        </AbsoluteFill>
        {/* Karten-Ebene */}
        <AbsoluteFill style={{ transform: welt(s, fx, fy), transformOrigin: "0 0" }}>
          <div style={{ position: "absolute", left: KARTE.x, top: KARTE.y, width: KARTE.w, height: KARTE.h }}>
            <GlasKarte x={0} y={0} w={KARTE.w} h={KARTE.h} style={{ opacity: glas, background: "linear-gradient(160deg, rgba(120,90,230,.38), rgba(40,22,110,.55) 55%, rgba(108,63,212,.42))", border: "2px solid rgba(215,195,255,.85)", boxShadow: "0 0 40px rgba(169,139,255,.55), inset 0 0 30px rgba(169,139,255,.35), 0 30px 90px rgba(0,0,0,.6)" }} />
            <Ergebnisse />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Lichtschliere am Durchflug (oben, wie im Original) */}
      {schliere > 0 && (
        <div style={{ position: "absolute", left: -100, top: interpolate(g, [15, 21], [640, 150], clamp), width: W + 200, height: 14 + 50 * schliere, background: `linear-gradient(90deg, transparent, rgba(220,200,255,${0.9 * schliere}) 30%, rgba(255,255,255,${schliere}) 55%, rgba(169,139,255,${0.7 * schliere}) 80%, transparent)`, filter: "blur(10px)", mixBlendMode: "screen" }} />
      )}

      {/* Kontext-Label oben (Bildschirm-Ebene) */}
      <div style={{ position: "absolute", top: 330, left: 95, width: 890, textAlign: "center", filter: `blur(${labelBlur}px)` }}>
        <span style={label(40)}>{labelWechsel ? "Und findet:" : "Gerade sucht jemand"}</span>
      </div>
      {g >= 20 && (
        <div style={{ position: "absolute", top: 395, left: 95, width: 890, textAlign: "center", opacity: interpolate(g, [20, 26], [0, 1], clamp), transform: `translateY(${interpolate(g, [20, 28], [24, 0], clamp)}px)` }}>
          <div style={{ ...titel(104), ...schluessel() }}>Konkurrenz.</div>
        </div>
      )}
      <Filmlook />
    </AbsoluteFill>
  );
};
