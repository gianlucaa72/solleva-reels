// Papier-Riss als Szenenwechsel (Baustein «Riss»): eine Papierseite reisst entlang einer Linie, die Hälften klappen weg.
// Phase A (reissen): die Risskante öffnet sich hinter der Risspitze. Phase B (klappen): zwei starre Hälften, 3D nach aussen.
import React from "react";
import { staticFile, Img } from "remotion";
import { kurve, tw } from "../lib/bewegung";

type Pt = { x: number; y: number; nx: number; ny: number; s: number };
const zufall = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
/** weiches 1D-Rauschen, −1..1 */
const rausch = (s: number, weite: number, seed: number) => { const x = s / weite + seed * 57.3, i = Math.floor(x), t = x - i, e = t * t * (3 - 2 * t); return (zufall(i) + (zufall(i + 1) - zufall(i)) * e) * 2 - 1; };

/** Linienzug → dicht abgetastete Punkte mit Normale (links der Laufrichtung) */
export const rissLinie = (roh: [number, number][], schritt = 3): Pt[] => {
  const p: Pt[] = []; let s = 0;
  for (let i = 0; i < roh.length - 1; i++) {
    const [ax, ay] = roh[i], [bx, by] = roh[i + 1], l = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(l / schritt));
    for (let k = 0; k < n; k++) p.push({ x: ax + ((bx - ax) * k) / n, y: ay + ((by - ay) * k) / n, nx: (by - ay) / l, ny: -(bx - ax) / l, s: s + (l * k) / n });
    s += l;
  }
  // Normalen glätten, damit die Kante an Knicken nicht überschlägt
  return p.map((q, i) => { let x = 0, y = 0; for (let j = -14; j <= 14; j++) { const r = p[Math.max(0, Math.min(p.length - 1, i + j))]; x += r.nx; y += r.ny; } const l = Math.hypot(x, y); return { ...q, nx: x / l, ny: y / l }; });
};

export const Riss: React.FC<{
  f: number; ab: number; reissen?: number; klappen?: number; linie: Pt[];
  seite: React.ReactNode; // die Papierseite (wird mehrfach gerendert)
  darunter: React.ReactNode;
}> = ({ f, ab, reissen = 11, klappen = 9, linie, seite, darunter }) => {
  const L = linie[linie.length - 1].s, t = f - ab;
  if (t < 0) return <>{seite}</>;
  if (t >= reissen + klappen) return <>{darunter}</>;
  const spitze = L * 1.06 * Math.pow(Math.min(1, t / reissen), 1.12), k = tw(t, reissen - 1, klappen + 1, 0, 1, (x) => Math.pow(x, 1.55));
  // Offene Weite an der Stelle s: 0 an der Spitze, wächst dahinter
  const auf = (s: number) => { const d = spitze - s; return d <= 0 ? 0 : 19 * Math.min(1, d / 260) + 13 * Math.min(1, d / L); };
  const zack = (s: number) => rausch(s, 46, 1) * 8 + rausch(s, 15, 2) * 4 + rausch(s, 5, 3) * 2.2;
  const da = (s: number) => Math.min(1, Math.max(0, spitze - s) / 90);
  // Kern = weisse Faserkante, Druck = bedruckte Fläche beginnt weiter innen. Links schmal, rechts breit (wie bei echtem Papier).
  const kern = (q: Pt, v: 1 | -1) => zack(q.s) + v * auf(q.s) * 0.5 + rausch(q.s, 4, v + 7) * 1.8 * da(q.s);
  const druck = (q: Pt, v: 1 | -1) => kern(q, v) + v * da(q.s) * (v > 0 ? 10 + 7 * (rausch(q.s, 34, 11) + 1) + rausch(q.s, 7, 5) * 2.5 : 17 + 11 * (rausch(q.s, 40, 12) + 1) + rausch(q.s, 8, 6) * 3);
  const offen = linie.filter((q) => q.s <= spitze + 6);
  const kante = (g: (q: Pt, v: 1 | -1) => number, v: 1 | -1, pts = linie) => pts.map((q) => { const o = g(q, v); return [q.x + q.nx * o, q.y + q.ny * o] as [number, number]; });
  const txt = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
  const R = 700, y0 = linie[0].y, xe = linie[linie.length - 1].x;
  const band = (v: 1 | -1, pts: Pt[]) => `M${txt(kante(kern, v, pts))}L${txt(kante(druck, v, pts).map(([x, y], i) => [x + pts[i].nx * v * 5, y + pts[i].ny * v * 5] as [number, number]).reverse())}Z`;
  const fasern = (v: 1 | -1) => Array.from({ length: 260 }, (_, i) => {
    const q = linie[Math.floor(zufall(i * 3.1 + v) * linie.length)]; if (q.s > spitze - 25) return null;
    const o = kern(q, v), l = -v * (3 + zufall(i + 40) * 12), sch = (zufall(i + 80) - 0.5) * 16, x = q.x + q.nx * (o + v * 4), y = q.y + q.ny * (o + v * 4);
    return <path key={i} d={`M${x} ${y}q${(q.nx * l) / 2 - q.ny * sch} ${(q.ny * l) / 2 + q.nx * sch} ${q.nx * (l - 4 * -v) - q.ny * sch * 0.6} ${q.ny * (l - 4 * -v) + q.nx * sch * 0.6}`} />;
  });
  const Kante: React.FC<{ v: 1 | -1; pts: Pt[] }> = ({ v, pts }) => pts.length < 3 ? null : (
    <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
      <defs><linearGradient id={`rk${v}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFDF8" /><stop offset="1" stopColor="#ECE6DA" /></linearGradient>
        <filter id={`rf${v}`} x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".16 .22" numOctaves={3} seed={5 + v} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" result="d" /><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves={2} seed={3} /><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .24 0 0 0 1.5 -.72" /><feComposite in2="d" operator="in" result="g" /><feMerge><feMergeNode in="d" /><feMergeNode in="g" /></feMerge></filter></defs>
      <path d={band(v, pts)} fill={`url(#rk${v})`} filter={`url(#rf${v})`} />
      <g fill="none" stroke="#FFFCF5" strokeWidth={1.5} strokeLinecap="round" opacity={0.92}>{fasern(v)}</g>
    </svg>
  );
  const wurf = (h: number) => `drop-shadow(${2 + 2 * h}px ${3 + 3 * h}px ${3 + 2 * h}px rgba(25,5,2,.5)) drop-shadow(${8 + 22 * h}px ${12 + 30 * h}px ${12 + 26 * h}px rgba(25,5,2,.34))`;
  if (t < reissen) {
    const loch = offen.length > 2 ? `M-${R} -${R}H${1080 + R}V${1920 + R}H-${R}ZM${txt(kante(druck, 1, offen))}L${txt(kante(druck, -1, offen).reverse())}Z` : "";
    return (
      <>
        {darunter}
        <div style={{ position: "absolute", inset: 0, filter: wurf(0) }}>
          <Kante v={1} pts={offen} /><Kante v={-1} pts={offen} />
          <div style={{ position: "absolute", inset: 0, clipPath: loch ? `path(evenodd, "${loch}")` : undefined }}>{seite}</div>
        </div>
      </>
    );
  }
  const A = `M${txt(kante(druck, 1))}L${xe} -${R}L-${R} -${R}L-${R} ${y0}Z`, B = `M${txt(kante(druck, -1))}L${xe} -${R}L${1080 + R} -${R}L${1080 + R} ${1920 + R}L-${R} ${1920 + R}L-${R} ${y0}Z`;
  const haelfte = (v: 1 | -1, pfad: string, css: string, origin: string, schatten: string) => (
    <div style={{ position: "absolute", inset: 0, transformOrigin: origin, transform: css, filter: wurf(0.2 + 1.3 * k) }}>
      <Kante v={v} pts={linie} />
      <div style={{ position: "absolute", inset: 0, clipPath: `path("${pfad}")` }}>{seite}<div style={{ position: "absolute", inset: -R, background: schatten, opacity: 0.55 * k }} /></div>
    </div>
  );
  return (
    <>
      {darunter}
      <div style={{ position: "absolute", inset: 0, background: "#1a0502", opacity: 0.22 * (1 - k) }} />
      {haelfte(-1, B, `perspective(3000px) translate(${260 * k + 900 * k * k * k}px, ${330 * k + 260 * k * k * k}px) rotate3d(.35, 1, 0, ${88 * k}deg)`, "118% 78%", "linear-gradient(100deg, rgba(20,12,8,.0), rgba(20,12,8,.9))")}
      {haelfte(1, A, `perspective(3000px) translate(${-240 * k}px, ${-90 * k}px) rotate3d(.12, 1, 0, ${-88 * k}deg)`, "-8% 40%", "linear-gradient(80deg, rgba(20,12,8,.9), rgba(20,12,8,.0))")}
    </>
  );
};
