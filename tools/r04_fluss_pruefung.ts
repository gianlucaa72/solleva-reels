// Reel 04, Kamera K06b: Tempo, Ruck und Rand-Reserve pro Szene messen (ohne Hinsehen).
// Aufruf: npm run r04:fluss
import { FLUSS, SZENEN_START, fluss } from "../src/reels/r04/kamera";
import { REEL04_DAUER } from "../src/reels/r04/timeline";
import { randReserve } from "../src/lib/schnittFluss";

const st = Object.entries(SZENEN_START).sort((a, b) => a[1] - b[1]);
// Hintergrund pro Szene: Welt-Breite und Transform-Ursprung (siehe Reel04.tsx / Stiltest.tsx / V7.tsx)
const welt = (b: number) => ({ x0: (1080 - b) / 2, x1: (1080 + b) / 2, y0: 960 - (b * 2752) / 1536 / 2, y1: 960 + (b * 2752) / 1536 / 2 });
const info: Record<string, { b: number; ox: number; oy: number; zoomVon?: number; maxBlur?: number }> = {
  hook: { b: 1100, ox: 540, oy: 768 }, s2: { b: 1100, ox: 540, oy: 768 }, s3: { b: 1100, ox: 540, oy: 768 },
  s4: { b: 1080, ox: 548, oy: 945, maxBlur: 8 }, s5: { b: 1100, ox: 540, oy: 768 }, s6: { b: 1100, ox: 540, oy: 768 },
  s7: { b: 1100, ox: 540, oy: 768 }, s8: { b: 1500, ox: 540, oy: 768 }, s9: { b: 1100, ox: 540, oy: 768, zoomVon: 1.08 },
};
console.log("Szene  Frames     Zoom min–max   Rand min (px)  Drehung max");
for (let i = 0; i < st.length; i++) {
  const [name, von] = st[i];
  const bis = i + 1 < st.length ? st[i + 1][1] : REEL04_DAUER;
  const o = info[name];
  let zmin = 9, zmax = 0, rand = Infinity, rf = 0, dmax = 0;
  for (let f = von; f < bis; f++) {
    const k = fluss(f, von, o);
    zmin = Math.min(zmin, k.zoom); zmax = Math.max(zmax, k.zoom); dmax = Math.max(dmax, Math.abs(k.dreh));
    const r = randReserve(k, { ox: o.ox, oy: o.oy }, welt(o.b));
    if (r < rand) { rand = r; rf = f; }
  }
  console.log(`${name.padEnd(6)} ${String(von).padStart(3)}–${String(bis).padEnd(4)}  ${zmin.toFixed(3)}–${zmax.toFixed(3)}    ${rand.toFixed(1).padStart(6)} (f${rf})   ${dmax.toFixed(2)}°${rand < 0 ? "   ← LÜCKE" : ""}`);
}
const kv = FLUSS.kurve();
const stopps = kv.filter((v, i) => i > 0 && Math.abs(v.zoomProzentProS) < 0.3 && v.pxProS < 1 && Math.abs(v.gradProS) < 0.05).length;
const maxZ = Math.max(...kv.map((v) => Math.abs(v.zoomProzentProS)));
const maxRuck = Math.max(...kv.map((v) => Math.abs(v.zoomBeschl)));
console.log(`\nZoom-Tempo max ${maxZ.toFixed(1)} %/s, Zoom-Ruck max ${maxRuck.toFixed(2)} %/s pro Frame, Stillstand-Frames ${stopps}`);
for (const s of st.slice(1)) {
  const v = kv.find((x) => x.f === s[1]);
  console.log(`Schnitt ${s[0].padEnd(3)} (f${s[1]}): Zoom-Tempo ${v?.zoomProzentProS.toFixed(1)} %/s`);
}
