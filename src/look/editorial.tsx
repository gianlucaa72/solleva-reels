// Look-System «Solleva Editorial»: festes Setup für alle Reels, pro Reel wechselt nur die Look-Karte (Farben).
// Ebenen von hinten nach vorne: Fläche → Details → grosses Wort → Foto (mit eigenem Schatten) → Etikett → Untertitel → Filmlook.
// Material (Papier, Rauch-Wechsel, Freisteller) erzeugt tools/look_material.py.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { kurve, tw } from "../lib/bewegung";

// ---------- Look-Karte ----------
export type LookKarte = { papier: string; papier2: string; tinte: string; akzent: string; schwarz: string; hell: string };
export const LOOKS = {
  kalenderrot: { papier: "#E9E4D9", papier2: "#CFC8BA", tinte: "#1B1917", akzent: "#CF2E1C", schwarz: "#141210", hell: "#F6F2E9" },
} satisfies Record<string, LookKarte>;
const Ctx = React.createContext<LookKarte>(LOOKS.kalenderrot);
export const useLook = () => React.useContext(Ctx);

// ---------- Farb-Pipeline: jedes Foto wird auf Tinte → Papier gezogen (Duoton mit weicher S-Kurve) ----------
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const STUFEN = [0, 0.13, 0.33, 0.56, 0.78, 0.94, 1]; // Tonkurve: Tiefen offen, Lichter nicht ausgefressen
const Filter: React.FC<{ look: LookKarte }> = ({ look }) => {
  const t = rgb(look.tinte), h = rgb("#FBF8F1");
  const tab = (i: number) => STUFEN.map((s) => (t[i] * 0.75 + (h[i] - t[i] * 0.75) * s).toFixed(4)).join(" ");
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <filter id="look-foto" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix type="matrix" values=".33 .55 .12 0 0 .33 .55 .12 0 0 .33 .55 .12 0 0 0 0 0 1 0" />
        <feComponentTransfer><feFuncR type="table" tableValues={tab(0)} /><feFuncG type="table" tableValues={tab(1)} /><feFuncB type="table" tableValues={tab(2)} /></feComponentTransfer>
      </filter>
    </svg>
  );
};
export const Look: React.FC<{ look?: LookKarte; children: React.ReactNode }> = ({ look = LOOKS.kalenderrot, children }) => (
  <Ctx.Provider value={look}><Filter look={look} />{children}</Ctx.Provider>
);

/** Licht im ganzen Reel von oben links: enger Kontaktschatten + weicher Schlagschatten nach unten rechts. h = Höhe über der Fläche. */
export const schatten = (h = 1) => `drop-shadow(${2 + 1.5 * h}px ${3 + 2 * h}px ${2 + 1.5 * h}px rgba(20,12,8,.40)) drop-shadow(${17 * h}px ${27 * h}px ${22 * h}px rgba(20,12,8,.28))`;

/** Freisteller. `farbig` nur für das eine Akzent-Objekt (behält seine Farbe). */
export const Foto: React.FC<{ src: string; x: number; y: number; b: number; hoehe?: number; farbig?: boolean; style?: React.CSSProperties }> = ({ src, x, y, b, hoehe = 1, farbig, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: b, filter: schatten(hoehe), ...style }}>
    <Img src={staticFile(src)} style={{ width: "100%", display: "block", filter: farbig ? "saturate(1.12) contrast(1.05)" : "url(#look-foto)" }} />
  </div>
);

// ---------- Flächen ----------
/** Papier (oder ein anderer Grundton mit Papier-Relief). Licht wandert langsam. */
export const Flaeche: React.FC<{ f: number; farbe?: string; licht?: number }> = ({ f, farbe, licht = 0.34 }) => {
  const l = useLook();
  const x = 22 + 9 * Math.sin(f / 70), y = 10 + 5 * Math.cos(f / 85);
  return (
    <div style={{ position: "absolute", left: -120, top: -120, width: 1320, height: 2160, background: farbe ?? l.papier }}>
      <Img src={staticFile("assets/look/papier.jpg")} style={{ position: "absolute", width: 1320, height: 2160, mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(95% 62% at ${x}% ${y}%, rgba(255,250,240,${licht}), rgba(255,250,240,0) 65%), radial-gradient(110% 80% at 88% 100%, rgba(30,18,10,.20), rgba(30,18,10,0) 62%)` }} />
    </div>
  );
};

// ---------- Schrift ----------
export const ARCHIVO_BREIT: React.CSSProperties = { fontFamily: "Archivo Variable, ArchivoE", fontWeight: 900, letterSpacing: "-0.025em", lineHeight: 0.84, whiteSpace: "nowrap" };
export const Wort: React.FC<{ x?: number; y: number; g: number; b?: number; f?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ x = 95, y, g, b = 112, f, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: `${b}%`, fontSize: g, color: f ?? useLook().tinte, ...style }}>{children}</div>
);
/** Untertitelzeile: ganzer Satz klein, jedes Wort erscheint auf der Stimme. `\n` = Umbruch. */
export const Untertitel: React.FC<{ f: number; worte: [string, number][]; farbe?: string; y?: number }> = ({ f, worte, farbe, y = 1452 }) => (
  <div style={{ position: "absolute", left: 95, width: 805, top: y, textAlign: "center", fontFamily: "BarlowE", fontWeight: 700, fontSize: 40, lineHeight: 1.16, color: farbe ?? useLook().tinte }}>
    {worte.map(([w, ab], i) => {
      const e = tw(f, ab - 2, 4, 0, 1, kurve.fade);
      return <React.Fragment key={i}><span style={{ opacity: e }}>{w.replace("\n", "")}</span>{w.endsWith("\n") ? <br /> : " "}</React.Fragment>;
    })}
  </div>
);

// ---------- Poster-Details ----------
export const Details: React.FC<{ nr: string; links: string; rechts?: string; f?: string }> = ({ nr, links, rechts = "SOLLEVA\n2026/27", f }) => {
  const c = f ?? useLook().tinte;
  const mono: React.CSSProperties = { position: "absolute", top: 172, fontFamily: "MonoE", fontSize: 18, lineHeight: 1.4, letterSpacing: ".04em", color: c, whiteSpace: "pre" };
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <path d="M60 236H1020M60 1600H1020" stroke={c} strokeWidth={2} opacity={0.55} />
        {[[60, 180], [1020, 180], [60, 1656], [1020, 1656]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x - 14} ${y}H${x + 14}M${x} ${y - 14}V${y + 14}`} stroke={c} strokeWidth={2} />)}
        <circle cx={540} cy={196} r={25} fill="none" stroke={c} strokeWidth={2} />
      </svg>
      <div style={{ ...mono, left: 490, width: 100, top: 183, textAlign: "center", fontSize: 20 }}>{nr}</div>
      <div style={{ ...mono, left: 90 }}>{links}</div>
      <div style={{ ...mono, right: 90, textAlign: "right" }}>{rechts}</div>
    </AbsoluteFill>
  );
};

/** Papier-Etikett, klatscht auf (von gross nach klein, 4 Frames). */
export const Etikett: React.FC<{ f: number; ab: number; x: number; y: number; g?: number; r?: number; children: React.ReactNode }> = ({ f, ab, x, y, g = 44, r = -9, children }) => {
  const l = useLook();
  if (f < ab - 4) return null;
  const e = tw(f, ab - 4, 4, 0, 1, kurve.raus), h = 1 - e;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${r + 9 * h}deg) scale(${1 + 0.7 * h})`, opacity: Math.min(1, e * 3), background: l.hell, color: l.tinte, ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "112%", fontSize: g, lineHeight: 1, padding: `${g * 0.28}px ${g * 0.44}px`, boxShadow: `${2 + 14 * h}px ${3 + 20 * h}px ${3 + 16 * h}px rgba(20,12,8,.38), ${8 + 20 * h}px ${13 + 30 * h}px ${16 + 20 * h}px rgba(20,12,8,.22)` }}>{children}</div>
  );
};

// ---------- Rauch-Wechsel (echtes Footage, 38 Frames; ab Bild 13 deckt er das ganze Bild) ----------
export const RAUCH = { bilder: 38, deckt: 15 };
/** Szenenwechsel auf Frame `schnitt`: davor muss die alte, danach die neue Szene liegen. */
export const RauchWechsel: React.FC<{ f: number; schnitt: number }> = ({ f, schnitt }) => {
  const i = Math.round(f - schnitt + RAUCH.deckt);
  if (i < 0 || i >= RAUCH.bilder) return null;
  return <Img src={staticFile(`assets/look/rauch-wechsel/r-${String(i).padStart(2, "0")}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
};
