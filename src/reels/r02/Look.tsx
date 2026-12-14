// Reel 2 «Vier Schichten»: Look-Bausteine (helles Karten-Studio nach Ref. 13 A/B, Objekte im Fokus).
import React from "react";
import { AbsoluteFill } from "remotion";
import { farben } from "../../brand/solleva";
import { ARCHIVO } from "../r05/Look";

export const W = 1080;
export const H = 1920;

export const r02 = {
  studio: "#E3E4E6",
  studioHell: "#EEEFF1",
  boden: "#B8BABE",
  schatten: "rgba(40,42,60,.28)",
  violett: farben.violett,
  violettTief: "#4B25B0",
  papier: farben.papier,
  tinte: farben.tinte,
  grau: farben.grau,
  gold: farben.gold,
  gruen: "#3FBF7F", // Ladebalken «schnell»
  graphit: "#1D1C24", // neutrale dunkle Fläche (Design-Durchgang: Lila nur noch für Aktives)
  hellgrau: "#EDEDF0",
  linie: "#DCDCE2",
  buehne: "#2A1B5C", // Lila-Bühne: fast flach (Rand #241653, ΔL* 2,7)
  buehneRand: "#241653",
  rot: "#E5484D", // Ladebalken «zu langsam»
};

// ---------- Welt: Studio Hellgrau mit Boden-Verlauf und wanderndem Oberlicht ----------
export const Studio: React.FC<{ licht?: number; dunkel?: number }> = ({ licht = 0.5, dunkel = 0 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${r02.studioHell} 0%, ${r02.studio} 58%, ${r02.boden} 100%)` }}>
    <AbsoluteFill style={{ background: `radial-gradient(60% 34% at ${30 + licht * 40}% 22%, rgba(255,255,255,.75), transparent 70%)` }} />
    <AbsoluteFill style={{ background: "radial-gradient(90% 30% at 50% 108%, rgba(60,62,80,.22), transparent 70%)" }} />
    {dunkel > 0 && <AbsoluteFill style={{ background: `rgba(30,32,44,${dunkel})` }} />}
  </AbsoluteFill>
);

// ---------- Weltwechsel: Farbe und Bewegung pro Abschnitt (Wunsch Gianluca nach Storyboard v1) ----------
export type Ton = "hell" | "lavendel" | "raster" | "baender" | "nacht" | "weiss" | "violett" | "graphit" | "bernstein";
export const SATTE_TOENE: Ton[] = ["violett", "graphit", "bernstein"];

/** Satter Farb-Studio (Ersatz für «nacht»): Verlauf, Spot von oben, Lichtpfütze am Boden, Bodenkante mit Reflex */
const SATT: Record<string, { oben: string; mitte: string; unten: string; spot: string; kante: string }> = {
  violett: { oben: "#9A74F6", mitte: "#5B33CC", unten: "#22105E", spot: "255,245,255", kante: "214,200,255" },
  graphit: { oben: "#5A5862", mitte: "#2C2B31", unten: "#111014", spot: "255,236,214", kante: "255,226,190" },
  bernstein: { oben: "#E2A452", mitte: "#9A5A1E", unten: "#2E1708", spot: "255,240,210", kante: "255,214,150" },
};
export const SattesStudio: React.FC<{ ton: string; licht?: number }> = ({ ton, licht = 0.5 }) => {
  if (ton === "violett") {
    // Design-Durchgang: ruhiges, fast flaches Dunkel-Lila, kein Spot, kein Glow (Helligkeitsunterschied ΔL* < 3 %).
    // Der Verlauf wandert ganz langsam, damit der Hintergrund lebt.
    return <AbsoluteFill style={{ background: `radial-gradient(130% 90% at ${40 + licht * 20}% 35%, ${r02.buehne} 0%, ${r02.buehneRand} 100%)` }} />;
  }
  const c = SATT[ton];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 75% at 50% 18%, ${c.oben} 0%, ${c.mitte} 48%, ${c.unten} 100%)` }}>
      {/* Spot von oben, wandert leicht */}
      <div style={{ position: "absolute", left: 140 + licht * 120, top: -200, width: 680, height: 1750, clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)", background: `linear-gradient(180deg, rgba(${c.spot},.38), rgba(${c.spot},.06) 85%, transparent)`, filter: "blur(30px)" }} />
      {/* Boden: dunklere Fläche ab der Kante, Lichtpfütze */}
      <div style={{ position: "absolute", left: 0, top: 1420, width: W, height: H - 1420, background: "linear-gradient(180deg, rgba(0,0,0,.18), rgba(0,0,0,.45))" }} />
      <div style={{ position: "absolute", left: 0, top: 1418, width: W, height: 2, background: `linear-gradient(90deg, transparent, rgba(${c.kante},.55), transparent)` }} />
      <div style={{ position: "absolute", left: 190 + licht * 80, top: 1380, width: 700, height: 200, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(${c.spot},.32), transparent)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(85% 70% at 50% 45%, transparent 55%, rgba(0,0,0,.35) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Farbbänder wie in Ref. C («Focus»): weiche Schleifen wischen durchs Bild */
export const Baender: React.FC<{ phase?: number; staerke?: number }> = ({ phase = 0, staerke = 1 }) => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: staerke }}>
    <defs><filter id="bandWeich"><feGaussianBlur stdDeviation="14" /></filter></defs>
    <g filter="url(#bandWeich)" fill="none" strokeLinecap="round">
      <path d={`M -200 ${520 + phase * 60} C 260 ${260 - phase * 40}, 620 ${900 + phase * 30}, 1300 ${380 + phase * 50}`} stroke={farben.lavendelAkzent} strokeWidth={60} opacity={0.75} />
      <path d={`M -200 ${1500 - phase * 40} C 300 ${1150 + phase * 30}, 700 ${1750 - phase * 50}, 1300 ${1250 + phase * 20}`} stroke={farben.violett} strokeWidth={46} opacity={0.55} />
      <path d={`M 1300 ${760 + phase * 30} C 900 ${560 - phase * 20}, 420 ${1180 + phase * 40}, -200 ${980 - phase * 30}`} stroke={farben.gold} strokeWidth={30} opacity={0.5} />
    </g>
  </svg>
);

export const Welt: React.FC<{ ton: Ton; licht?: number; phase?: number }> = ({ ton, licht = 0.5, phase = 0 }) => {
  if (ton === "nacht") {
    return (
      // Design-Durchgang: neutrales Dunkel, ohne lila Bodenlinie und Schein; nur ein leiser, wandernder Lichtfleck
      <AbsoluteFill style={{ background: `radial-gradient(90% 60% at ${40 + licht * 20}% 38%, #22212B 0%, #15141B 100%)` }} />
    );
  }
  if (ton === "violett" || ton === "graphit" || ton === "bernstein") return <SattesStudio ton={ton} licht={licht} />;
  if (ton === "weiss") return <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 45%, #FFFFFF 0%, #F1F1F4 70%, #E2E3E7 100%)" }} />;
  return (
    <AbsoluteFill>
      <Studio licht={licht} />
      {ton === "lavendel" && <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 35%, rgba(250,250,252,.85), rgba(250,250,252,.2) 70%, transparent)` }} />}
      {ton === "raster" && (
        <AbsoluteFill style={{
          backgroundImage: "linear-gradient(rgba(20,18,58,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(20,18,58,.07) 2px, transparent 2px)",
          backgroundSize: "60px 60px", backgroundPosition: `${phase * 30}px ${phase * 60}px`,
          maskImage: "radial-gradient(75% 60% at 50% 45%, #000 40%, transparent 100%)",
        }} />
      )}
      {ton === "baender" && <Baender phase={phase} />}
    </AbsoluteFill>
  );
};

/** Punkt → Kapsel-Knopf mit Text (Ref. C «Your focus is stolen»): stufe 0 Punkt, 1 Kapsel */
export const Kapsel: React.FC<{ text: string; y: number; stufe: number; haken?: boolean }> = ({ text, y, stufe, haken }) => {
  const w = 120 + stufe * 640;
  return (
    <div style={{
      position: "absolute", left: (W - w) / 2, top: y, width: w, height: 120, borderRadius: 60,
      background: stufe < 1 ? farben.violett : "#fff", border: stufe < 1 ? "none" : `3px solid ${farben.violett}`,
      boxShadow: "0 24px 40px rgba(40,30,90,.18), 0 0 0 10px rgba(169,139,255,.15)",
      display: "flex", alignItems: "center", justifyContent: "center", gap: 22, overflow: "hidden",
    }}>
      {stufe < 1 ? <div style={{ color: "#fff", fontSize: 70, fontWeight: 300, lineHeight: 1 }}>+</div> : (
        <>
          {haken && <div style={{ width: 54, height: 54, borderRadius: 27, background: farben.violett, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 900 }}>✓</div>}
          <div style={{ fontFamily: ARCHIVO, fontWeight: 800, fontSize: 52, color: farben.tinte, whiteSpace: "nowrap" }}>{text}</div>
        </>
      )}
    </div>
  );
};

// ---------- Schrift ----------
/** Schlüsselwort auf hellem Grund / Papier: Tinte mit violetter Prägung */
// Design-Durchgang (Ref. 15): Titel flach, ohne Prägung/Schatten, Laufweite −1,5 %. «tiefe» bleibt nur als Signatur.
export const TITEL_LAUFWEITE = "-0.015em";
export const wortHell = (size: number, _tiefe = 6): React.CSSProperties => ({
  fontFamily: ARCHIVO, fontWeight: 900, fontStretch: "112%", fontSize: size, lineHeight: 0.95,
  textTransform: "uppercase", letterSpacing: TITEL_LAUFWEITE, color: r02.tinte,
});
/** Schlüsselwort auf Violett / Tinte: Weiss mit tiefer Prägung */
export const wortDunkel = (size: number, _tiefe = 6): React.CSSProperties => ({
  fontFamily: ARCHIVO, fontWeight: 900, fontStretch: "112%", fontSize: size, lineHeight: 0.95,
  textTransform: "uppercase", letterSpacing: TITEL_LAUFWEITE, color: "#fff",
});
/** ruhige Zeile (gesprochener Satzteil) */
export const zeile = (size: number, farbe: string = r02.tinte): React.CSSProperties => ({
  fontFamily: ARCHIVO, fontWeight: 700, fontStretch: "100%", fontSize: size, lineHeight: 1.12, color: farbe,
});
/** Mono-Label: mind. 28 px auf 1080 px Breite (Design-Durchgang) */
export const mono = (size: number, farbe: string = r02.tinte): React.CSSProperties => ({
  fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: Math.max(28, size), color: farbe, letterSpacing: "0.02em",
});

// ---------- Karte ----------
export type KartenArt = "violett" | "papier" | "tinte" | "glas";
const kartenGrund: Record<KartenArt, React.CSSProperties> = {
  violett: { background: `linear-gradient(160deg, #7B50E6 0%, ${r02.violett} 45%, ${r02.violettTief} 100%)` },
  papier: { background: `linear-gradient(160deg, #FFFFFF 0%, ${r02.papier} 60%, #E9E7F4 100%)` },
  tinte: { background: `linear-gradient(160deg, #24204F 0%, ${r02.tinte} 55%, #0B0A24 100%)` },
  glas: {
    background: "linear-gradient(135deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,.10) 38%, rgba(255,255,255,.04) 60%, rgba(255,255,255,.30) 100%)",
    border: "2px solid rgba(255,255,255,.85)",
    backdropFilter: "blur(5px) saturate(1.2)",
  },
};

export const Karte: React.FC<{
  art: KartenArt; w: number; h: number; x?: number; y?: number; transform?: string; radius?: number;
  children?: React.ReactNode; style?: React.CSSProperties; schatten?: boolean;
}> = ({ art, w, h, x = 0, y = 0, transform, radius = 34, children, style, schatten = true }) => (
  <div style={{
    position: "absolute", left: x, top: y, width: w, height: h, borderRadius: radius, overflow: "hidden",
    transform, transformStyle: "preserve-3d",
    boxShadow: schatten ? (art === "glas"
      ? "0 30px 60px rgba(40,42,60,.14), inset 0 0 0 1px rgba(255,255,255,.4), inset 0 2px 0 rgba(255,255,255,.9)"
      : "0 40px 70px rgba(40,42,60,.30), 0 8px 18px rgba(40,42,60,.18), inset 0 2px 0 rgba(255,255,255,.25)") : undefined,
    ...kartenGrund[art], ...style,
  }}>
    {art === "glas" && <GlasGlanz />}
    {children}
  </div>
);

/** Lichtkante und Brechung auf Glas (wandernder Glanzstreifen) */
export const GlasGlanz: React.FC<{ pos?: number }> = ({ pos = 0.3 }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent ${pos * 100 - 12}%, rgba(255,255,255,.55) ${pos * 100}%, transparent ${pos * 100 + 10}%)` }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(160,200,255,.10), rgba(255,180,230,.08))", mixBlendMode: "screen" }} />
  </>
);

// ---------- Gym-Seite (Inhalt der Karten) ----------
export const LogoKachel: React.FC<{ s?: number; dunkel?: boolean }> = ({ s = 1, dunkel }) => (
  <div style={{
    width: 300 * s, height: 300 * s, borderRadius: 44 * s, background: dunkel ? r02.tinte : "#fff",
    display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 52 * s,
    boxShadow: "0 30px 50px rgba(20,10,60,.35), inset 0 2px 0 rgba(255,255,255,.6)",
  }}>
    <div style={{ ...wortHell(78 * s, 0), color: dunkel ? "#fff" : r02.tinte, textShadow: "none", lineHeight: 1 }}>DEIN<br />GYM<span style={{ color: r02.violett }}>.</span></div>
  </div>
);

/** vereinfachte Website «Dein Gym» (Hero, Kacheln, Bewertung) */
export const GymSeite: React.FC<{ w: number; h: number; dunkel?: boolean }> = ({ w, h, dunkel }) => {
  const t = dunkel ? "rgba(246,245,252,.85)" : r02.tinte;
  const leise = dunkel ? "rgba(246,245,252,.25)" : "rgba(20,18,58,.14)";
  return (
    <div style={{ position: "absolute", inset: 0, padding: w * 0.05 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: h * 0.07 }}>
        <div style={{ ...zeile(w * 0.035, t), fontWeight: 900 }}>DEIN GYM<span style={{ color: r02.violett }}>.</span></div>
        <div style={{ display: "flex", gap: w * 0.02 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: w * 0.06, height: h * 0.012, borderRadius: 6, background: leise }} />)}</div>
      </div>
      <div style={{ height: h * 0.36, borderRadius: w * 0.025, background: "linear-gradient(120deg, #3b2a1e, #6b4a2c 40%, #1d1712)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(40% 50% at 70% 40%, rgba(255,190,110,.45), transparent)" }} />
        <div style={{ position: "absolute", left: w * 0.05, bottom: h * 0.08, ...zeile(w * 0.055, "#fff"), fontWeight: 900 }}>Krafttraining in Olten.</div>
        <div style={{ position: "absolute", left: w * 0.05, bottom: h * 0.025, width: w * 0.3, height: h * 0.04, borderRadius: 40, background: r02.violett }} />
      </div>
      <div style={{ display: "flex", gap: w * 0.03, marginTop: h * 0.03 }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: h * 0.14, borderRadius: w * 0.02, background: leise }} />)}
      </div>
      <div style={{ display: "flex", gap: w * 0.03, marginTop: h * 0.03, alignItems: "center" }}>
        <div style={{ width: w * 0.28, height: h * 0.2, borderRadius: w * 0.02, background: "linear-gradient(160deg,#7a6a5c,#3a302a)" }} />
        <div style={{ flex: 1 }}>
          {[0.9, 0.7, 0.5].map((b, i) => <div key={i} style={{ width: `${b * 100}%`, height: h * 0.018, borderRadius: 8, background: leise, marginBottom: h * 0.02 }} />)}
          <Sterne farbe={r02.violett} />
        </div>
      </div>
    </div>
  );
};

// ---------- Info-Objekte ----------
export const Stoppuhr: React.FC<{ d: number; sek: number; anteil: number }> = ({ d, sek, anteil }) => {
  const r = d * 0.38;
  const u = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: d, height: d * 1.12 }}>
      <div style={{ position: "absolute", left: d * 0.43, top: 0, width: d * 0.14, height: d * 0.09, borderRadius: 10, background: r02.tinte }} />
      <div style={{ position: "absolute", left: 0, top: d * 0.1, width: d, height: d, borderRadius: "50%", background: "linear-gradient(160deg,#fff,#E6E4F0)", boxShadow: "0 40px 70px rgba(40,42,60,.30), inset 0 -10px 24px rgba(20,18,58,.08)" }}>
        <svg width={d} height={d} style={{ position: "absolute", inset: 0 }}>
          <circle cx={d / 2} cy={d / 2} r={r} stroke="rgba(20,18,58,.10)" strokeWidth={d * 0.06} fill="none" />
          <circle cx={d / 2} cy={d / 2} r={r} stroke={r02.tinte} strokeWidth={d * 0.06} fill="none" strokeLinecap="round"
            strokeDasharray={`${u * anteil} ${u}`} transform={`rotate(-90 ${d / 2} ${d / 2})`} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...mono(d * 0.2), fontWeight: 700 }}>0:0{sek}</div>
      </div>
    </div>
  );
};

export const Knopf3D: React.FC<{ w: number; text: string; druck?: number }> = ({ w, text, druck = 0 }) => (
  <div style={{ position: "relative", width: w, height: w * 0.24 }}>
    <div style={{ position: "absolute", left: 0, top: w * 0.03, width: w, height: w * 0.22, borderRadius: w, background: "#2E1680" }} />
    <div style={{
      position: "absolute", left: 0, top: druck * w * 0.025, width: w, height: w * 0.21, borderRadius: w,
      background: `linear-gradient(180deg, #8A62F2, ${r02.violett})`, display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "inset 0 3px 0 rgba(255,255,255,.35), 0 30px 50px rgba(40,20,120,.35)", ...zeile(w * 0.065, "#fff"), fontWeight: 800,
    }}>{text}</div>
  </div>
);

export const Handy: React.FC<{ w: number; children?: React.ReactNode; transform?: string }> = ({ w, children, transform }) => (
  <div style={{ position: "relative", width: w, height: w * 2.05, borderRadius: w * 0.16, background: "#0B0A1E", padding: w * 0.035, transform, boxShadow: "0 50px 80px rgba(30,30,60,.35), inset 0 0 0 2px rgba(255,255,255,.12)" }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.13, overflow: "hidden", background: "#fff" }}>
      {children}
    </div>
  </div>
);

export const Chip: React.FC<{ text: string; x: number; y: number; dreh?: number }> = ({ text, x, y, dreh = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${dreh}deg)`, padding: "16px 26px", borderRadius: 22, background: "#fff", boxShadow: "0 20px 40px rgba(40,42,60,.25)", ...zeile(32), fontWeight: 800, whiteSpace: "nowrap" }}>{text}</div>
);

/** Kreis-Diagramm (Option A Ladezeit): Anteil füllt sich */
export const KreisDiagramm: React.FC<{ d: number; anteil: number; farbe?: string; text: string }> = ({ d, anteil, farbe = r02.rot, text }) => {
  const r = d * 0.4;
  const u = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: d, height: d }}>
      <svg width={d} height={d} style={{ position: "absolute", inset: 0 }}>
        <circle cx={d / 2} cy={d / 2} r={r} stroke="rgba(255,255,255,.55)" strokeWidth={d * 0.12} fill="none" />
        <circle cx={d / 2} cy={d / 2} r={r} stroke={farbe} strokeWidth={d * 0.12} fill="none" strokeDasharray={`${u * anteil} ${u}`} transform={`rotate(-90 ${d / 2} ${d / 2})`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...wortHell(d * 0.24, 4) }}>{text}</div>
    </div>
  );
};

/** Kurven-Diagramm (Option B Ladezeit): Absprung-Risiko steigt mit der Ladezeit */
export const KurvenDiagramm: React.FC<{ w: number; h: number; punkte: { s: number; p: number; label: string }[] }> = ({ w, h, punkte }) => {
  const sx = (s: number) => 70 + ((s - 1) / 9) * (w - 120);
  const sy = (p: number) => h - 70 - (p / 130) * (h - 130);
  const alle = [{ s: 1, p: 0, label: "" }, ...punkte];
  const d = alle.map((q, i) => `${i ? "L" : "M"} ${sx(q.s)} ${sy(q.p)}`).join(" ");
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <line x1={70} y1={h - 70} x2={w - 40} y2={h - 70} stroke="rgba(20,18,58,.35)" strokeWidth={3} />
      <line x1={70} y1={h - 70} x2={70} y2={30} stroke="rgba(20,18,58,.35)" strokeWidth={3} />
      <path d={`${d} L ${sx(10)} ${h - 70} L 70 ${h - 70} Z`} fill="rgba(229,72,77,.14)" />
      <path d={d} stroke={r02.rot} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {punkte.map((q) => (
        <g key={q.s}>
          <circle cx={sx(q.s)} cy={sy(q.p)} r={13} fill="#fff" stroke={r02.rot} strokeWidth={6} />
          <text x={sx(q.s)} y={sy(q.p) - 30} textAnchor="middle" style={{ fontFamily: ARCHIVO, fontWeight: 900, fontSize: 40, fill: r02.tinte }}>{q.label}</text>
          <text x={sx(q.s)} y={h - 30} textAnchor="middle" style={{ fontFamily: "JetBrains Mono", fontSize: 28, fill: r02.tinte }}>{q.s} s</text>
        </g>
      ))}
      <text x={sx(1)} y={h - 30} textAnchor="middle" style={{ fontFamily: "JetBrains Mono", fontSize: 28, fill: r02.tinte }}>1 s</text>
    </svg>
  );
};

/** Platzhalter für Higgsfield-Bilder (neutral, mit Prompt-Kurzform) */
export const Platzhalter: React.FC<{ w: number; h: number; text: string; style?: React.CSSProperties }> = ({ w, h, text, style }) => (
  <div style={{ width: w, height: h, borderRadius: 26, background: "repeating-linear-gradient(135deg, #CFCBDD 0 18px, #C4C0D4 18px 36px)", border: "3px dashed #FFD24A", display: "flex", alignItems: "flex-end", padding: 18, ...style }}>
    <div style={{ ...mono(22), background: "rgba(255,255,255,.85)", padding: "6px 10px", borderRadius: 6 }}>{text}</div>
  </div>
);

/** gestrichelte Bewegungsbahn (Storyboard) */
export const Bahn: React.FC<{ d: string; farbe?: string }> = ({ d, farbe = "rgba(20,18,58,.45)" }) => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
    <path d={d} stroke={farbe} strokeWidth={4} strokeDasharray="2 16" strokeLinecap="round" fill="none" />
  </svg>
);

// ---------- Linien-Icons (Design-Durchgang, ersetzen Emojis und gelbe Sterne) ----------
// Alle im 24er-Raster mit 1,5 Strich, eine Farbe, alle gleich gross (ICON px).
export const ICON = 36;
export type IconName = "pin" | "schloss" | "stern" | "haken" | "hakenKreis";
const ICON_PFADE: Record<IconName, React.ReactNode> = {
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>,
  schloss: <><rect x="5" y="10.5" width="14" height="10" rx="2.2" /><path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" /><path d="M12 14.6v2.2" /></>,
  stern: <path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.5l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />,
  haken: <path d="M5 12.5l4.4 4.3L19 7.4" />,
  hakenKreis: <><circle cx="12" cy="12" r="9" /><path d="M7.8 12.3l2.9 2.9 5.6-5.7" /></>,
};
export const Icon: React.FC<{ name: IconName; farbe?: string; gefuellt?: boolean; style?: React.CSSProperties }> = ({ name, farbe = r02.tinte, gefuellt, style }) => (
  <svg width={ICON} height={ICON} viewBox="0 0 24 24" fill={gefuellt ? farbe : "none"} stroke={farbe} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, display: "block", ...style }}>
    {ICON_PFADE[name]}
  </svg>
);
/** Bewertung: fünf Sterne (Weiss auf Dunkel, Lila auf Hell), gleiche Grösse wie alle Icons */
export const Sterne: React.FC<{ farbe: string; anzahl?: number }> = ({ farbe, anzahl = 5 }) => (
  <div style={{ display: "flex", gap: 2, flexShrink: 0 }}>{Array.from({ length: anzahl }, (_, i) => <Icon key={i} name="stern" farbe={farbe} gefuellt />)}</div>
);
