// K06b «Fluss über Schnitte» (K06-Prinzip für Reels mit getrennten Welten pro Szene, z. B. Reel 04).
//
// K06 (`flussKamera.ts`) fährt durch EINE Welt. Hier hat jede Szene ihre eigene Welt, die Kamera soll
// aber trotzdem eine einzige Bewegung sein, die über die Schnitte hinweg weiterfliesst.
//
// Prinzip
// 1. Eine globale Bahn über das ganze Reel mit 4 Kanälen: log-Zoom, x, y, Drehung.
//    Wegpunkte geben jeweils die ÄNDERUNG gegenüber dem vorigen Wegpunkt an (z = Faktor).
// 2. Zwischen zwei Wegpunkten Minimum-Jerk (Tempo und Beschleunigung 0 an den Enden),
//    darüber ein langsamer Drift (Push), danach Gauss-Glättung der ganzen Bahn → Fluss statt Stop-and-go.
// 3. Jede Szene liest die Bahn RELATIV zu ihrem Startframe: dort steht sie auf Zoom 1 (bzw. `zoomVon`),
//    x = y = Drehung = 0. Weil die globale Bahn glatt ist, läuft Tempo/Beschleunigung über den Schnitt weiter
//    (der Push aus Szene A geht in Szene B ungebrochen weiter). Kein Stoss auf Wörter, kein Stillstand.
// 4. Messbar: `kurve()` liefert pro Frame Tempo und Ruck, `deckt()` prüft, ob der Hintergrund das Bild füllt.

export type FlussWeg = { f: number; z?: number; x?: number; y?: number; r?: number; notiz?: string };
type Kanaele = { L: number; X: number; Y: number; R: number };

const minJerk = (t: number) => {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (10 + x * (-15 + 6 * x));
};
const SUB = 4;

export type SzenenKamera = { zoom: number; x: number; y: number; dreh: number; z: number; r: number; blur: number; css: string };

export const schnittFluss = (wege: FlussWeg[], o: { von: number; bis: number; glaettung?: number; drift?: number }) => {
  const sigma = o.glaettung ?? 6;
  const drift = o.drift ?? 0.012; // log-Zoom pro Sekunde (≈ 1,2 %/s)
  const ws = [...wege].sort((a, b) => a.f - b.f);
  // absolute Werte an den Wegpunkten (kumuliert)
  const abs: (Kanaele & { f: number })[] = [];
  let s: Kanaele = { L: 0, X: 0, Y: 0, R: 0 };
  for (const w of ws) {
    s = { L: s.L + Math.log(w.z ?? 1), X: s.X + (w.x ?? 0), Y: s.Y + (w.y ?? 0), R: s.R + (w.r ?? 0) };
    abs.push({ f: w.f, ...s });
  }
  // Wegpunkte, die nur eine Fahrt BEENDEN, brauchen einen Start: jede Fahrt beginnt am vorigen Wegpunkt.
  const roh = (f: number): Kanaele => {
    if (!abs.length) return { L: 0, X: 0, Y: 0, R: 0 };
    if (f <= abs[0].f) return abs[0];
    let i = 0;
    while (i < abs.length - 1 && f > abs[i + 1].f) i++;
    if (i >= abs.length - 1) return abs[abs.length - 1];
    const a = abs[i], b = abs[i + 1];
    const e = minJerk((f - a.f) / (b.f - a.f));
    return { L: a.L + (b.L - a.L) * e, X: a.X + (b.X - a.X) * e, Y: a.Y + (b.Y - a.Y) * e, R: a.R + (b.R - a.R) * e };
  };
  const rand = Math.ceil(sigma * 4);
  const f0 = o.von - rand;
  const n = (o.bis - o.von + 2 * rand) * SUB + 1;
  const ch = [new Float64Array(n), new Float64Array(n), new Float64Array(n), new Float64Array(n)];
  for (let j = 0; j < n; j++) {
    const f = f0 + j / SUB;
    const v = roh(f);
    ch[0][j] = v.L + (drift / 30) * (f - o.von);
    ch[1][j] = v.X;
    ch[2][j] = v.Y;
    ch[3][j] = v.R;
  }
  const r = Math.ceil(sigma * 3 * SUB);
  const g = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-0.5 * ((i - r) / (sigma * SUB)) ** 2));
  const gs = g.reduce((a, b) => a + b, 0);
  const G = ch.map((src) => {
    const out = new Float64Array(n);
    for (let j = 0; j < n; j++) {
      let acc = 0;
      for (let i = -r; i <= r; i++) acc += src[Math.max(0, Math.min(n - 1, j + i))] * g[i + r];
      out[j] = acc / gs;
    }
    return out;
  });
  const bahn = (f: number): Kanaele => {
    const x = (f - f0) * SUB;
    const j = Math.max(0, Math.min(n - 2, Math.floor(x)));
    const t = Math.max(0, Math.min(1, x - j));
    const v = G.map((a) => a[j] + (a[j + 1] - a[j]) * t);
    return { L: v[0], X: v[1], Y: v[2], R: v[3] };
  };

  /** Kamera einer Szene, die bei `start` beginnt: relativ zur globalen Bahn. */
  const szene = (f: number, start: number, so: { zoomVon?: number; maxBlur?: number } = {}): SzenenKamera => {
    const b0 = bahn(start);
    const lok = (t: number) => {
      const b = bahn(t);
      return { zoom: Math.exp(b.L - b0.L) * (so.zoomVon ?? 1), x: b.X - b0.X, y: b.Y - b0.Y, dreh: b.R - b0.R };
    };
    const c = lok(f), a = lok(f - 0.5), e = lok(f + 0.5);
    const tempo = Math.abs(Math.log(e.zoom / a.zoom)) * 220 + Math.hypot(e.x - a.x, e.y - a.y) * 0.1 + Math.abs(e.dreh - a.dreh) * 1.5;
    const blur = tempo < 0.5 ? 0 : Math.min(so.maxBlur ?? 5, tempo);
    return { ...c, z: c.zoom, r: c.dreh, blur, css: `translate(${c.x}px, ${c.y}px) scale(${c.zoom}) rotate(${c.dreh}deg)` };
  };

  /** Pro Frame: Zoom-Tempo (%/s), Verschiebung (px/s), Drehung (°/s) und Ruck (Änderung des Zoom-Tempos pro Frame). */
  const kurve = () => {
    const out: { f: number; zoomProzentProS: number; pxProS: number; gradProS: number; zoomBeschl: number }[] = [];
    let vor = 0;
    for (let f = o.von; f < o.bis; f++) {
      const a = bahn(f - 0.5), b = bahn(f + 0.5);
      const z = (Math.exp((b.L - a.L) * 30) - 1) * 100;
      out.push({ f, zoomProzentProS: z, pxProS: Math.hypot(b.X - a.X, b.Y - a.Y) * 30, gradProS: (b.R - a.R) * 30, zoomBeschl: f === o.von ? 0 : z - vor });
      vor = z;
    }
    return out;
  };
  return { bahn, szene, kurve, wege: ws };
};

/**
 * Füllt der Hintergrund das Bild? CSS-Transform «translate(x,y) scale(s) rotate(r)» um den Ursprung O,
 * Hintergrund als Rechteck [x0,x1]×[y0,y1] in Ebenen-Koordinaten. Gibt den kleinsten Rand in px zurück (< 0 = Lücke).
 */
export const randReserve = (kam: { zoom: number; x: number; y: number; dreh: number }, o: { ox: number; oy: number }, welt: { x0: number; x1: number; y0: number; y1: number }) => {
  const th = (kam.dreh * Math.PI) / 180;
  let min = Infinity;
  for (const [X, Y] of [[0, 0], [1080, 0], [0, 1920], [1080, 1920]]) {
    // P = O + T + s·R·(W − O)  →  W = O + R⁻¹·(P − O − T)/s
    const px = (X - o.ox - kam.x) / kam.zoom, py = (Y - o.oy - kam.y) / kam.zoom;
    const wx = o.ox + px * Math.cos(-th) - py * Math.sin(-th);
    const wy = o.oy + px * Math.sin(-th) + py * Math.cos(-th);
    min = Math.min(min, wx - welt.x0, welt.x1 - wx, wy - welt.y0, welt.y1 - wy);
  }
  return min;
};
