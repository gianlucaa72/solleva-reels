// Silvester-Reel, Storyboard im Look-System «Solleva Editorial» (Kalenderrot).
// Jedes Frame = ein Schlüsselbild. Prop `palette` tauscht nur die Farben (Look-Karte).
// «Platzhalter» markiert, was später ein echtes/generiertes Foto wird.
import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";

export type Palette = { papier: string; papier2: string; tinte: string; akzent: string; schwarz: string };
export const PALETTEN: Record<string, Palette> = {
  kalenderrot: { papier: "#E9E4D9", papier2: "#CFC8BA", tinte: "#1B1917", akzent: "#CF2E1C", schwarz: "#141210" },
  violett: { papier: "#ECE9F0", papier2: "#D0CBD8", tinte: "#19162B", akzent: "#6C3FD4", schwarz: "#110F1D" },
  nachtblau: { papier: "#EDE6D8", papier2: "#CFC7B6", tinte: "#141C33", akzent: "#24479C", schwarz: "#0E1424" },
};
const Farbe = React.createContext<Palette>(PALETTEN.kalenderrot);
const F = () => React.useContext(Farbe);

if (typeof document !== "undefined") {
  const warte = delayRender("Schriften Silvester Editorial");
  Promise.all([
    new FontFace("ArchivoE", `url(${staticFile("fonts/archivo-latin-wdth-normal.woff2")})`, { weight: "100 900", stretch: "62% 125%" }),
    new FontFace("BarlowE", `url(${staticFile("fonts/barlow-latin-700-normal.woff2")})`, { weight: "700" }),
    new FontFace("MonoE", `url(${staticFile("fonts/jetbrains-mono-latin-500-normal.woff2")})`),
  ].map(async (s) => document.fonts.add(await s.load()))).then(() => continueRender(warte), () => continueRender(warte));
}

const O = (n: string) => staticFile(`assets/silvester/objekte/${n}.png`);
const S = (n: string) => staticFile(`assets/silvester/storyboard-editorial/${n}.png`);
const FOTO = "grayscale(1) sepia(.12) contrast(1.12) brightness(1.02)";
// Licht kommt im ganzen Reel von oben links: Kontaktschatten + weicher Schlagschatten.
const schatten = (h = 1) => `drop-shadow(${3 * h}px ${5 * h}px ${3 * h}px rgba(20,15,10,.42)) drop-shadow(${20 * h}px ${32 * h}px ${26 * h}px rgba(20,15,10,.30))`;

// ---------- Schrift ----------
const Wort: React.FC<{ x?: number; y: number; g: number; b?: number; f?: string; a?: "left" | "center" | "right"; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 0, y, g, b = 112, f, a = "center", children, style }) => {
  const p = F();
  return (
    <div style={{ position: "absolute", left: a === "left" ? x : a === "center" ? x : undefined, right: a === "right" ? x : undefined, width: a === "center" ? 1080 : undefined, top: y, textAlign: a, whiteSpace: "nowrap", fontFamily: "ArchivoE", fontWeight: 900, fontStretch: `${b}%`, fontSize: g, lineHeight: 0.84, letterSpacing: "-0.025em", color: f ?? p.tinte, ...style }}>{children}</div>
  );
};
const Zeile: React.FC<{ y?: number; f?: string; children: React.ReactNode }> = ({ y = 1452, f, children }) => (
  <div style={{ position: "absolute", left: 95, width: 805, top: y, textAlign: "center", fontFamily: "BarlowE", fontSize: 40, lineHeight: 1.15, color: f ?? F().tinte }}>{children}</div>
);
const Mono: React.FC<{ x: number; y: number; f?: string; g?: number; r?: boolean; children: React.ReactNode }> = ({ x, y, f, g = 18, r, children }) => (
  <div style={{ position: "absolute", left: r ? undefined : x, right: r ? x : undefined, top: y, textAlign: r ? "right" : "left", fontFamily: "MonoE", fontSize: g, lineHeight: 1.4, letterSpacing: ".04em", color: f ?? F().tinte, whiteSpace: "pre" }}>{children}</div>
);
const Platz: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: "MonoE", fontSize: 22, padding: "6px 12px", background: "#F4D35E", color: "#1b1917" }}>Platzhalter: {children}</div>
);

// ---------- Flächen ----------
const Papier: React.FC<{ farbe?: string; relief?: number; fein?: number }> = ({ farbe, relief = 1.4, fein = 0.045 }) => {
  const p = F();
  return (
    <AbsoluteFill style={{ background: farbe ?? p.papier }}>
      <svg width={1080} height={1920} style={{ position: "absolute", mixBlendMode: "multiply" }}>
        <filter id="papier" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={fein} numOctaves={5} seed={4} />
          <feDiffuseLighting lightingColor="#fff" surfaceScale={relief} diffuseConstant={1.12}><feDistantLight azimuth={225} elevation={62} /></feDiffuseLighting>
        </filter>
        <rect width={1080} height={1920} filter="url(#papier)" />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 25% 12%, rgba(255,255,255,${farbe && farbe !== "transparent" && farbe !== p.papier2 ? 0.1 : 0.35}), rgba(255,255,255,0) 55%), radial-gradient(120% 90% at 80% 100%, rgba(30,20,10,.20), rgba(30,20,10,0) 60%)` }} />
    </AbsoluteFill>
  );
};
const Material: React.FC<{ src: string; style?: React.CSSProperties; hell?: number }> = ({ src, style, hell = 1 }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: F().papier2 }}>
    <Img src={staticFile(src)} style={{ position: "absolute", width: 1080, height: 1920, objectFit: "cover", filter: `grayscale(1) sepia(.16) contrast(1.02) brightness(${hell})`, ...style }} />
  </AbsoluteFill>
);

// ---------- Poster-Details ----------
const Details: React.FC<{ nr: string; f?: string; titel?: string; rechts?: string }> = ({ nr, f, titel = "SILVESTER\nBLATT", rechts = "SOLLEVA\n2026/27" }) => {
  const c = f ?? F().tinte;
  const eck = (x: number, y: number) => <path key={`${x}${y}`} d={`M${x - 14} ${y}H${x + 14}M${x} ${y - 14}V${y + 14}`} stroke={c} strokeWidth={2} />;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <path d="M60 236H1020M60 1600H1020" stroke={c} strokeWidth={2} opacity={0.55} />
        {[[60, 180], [1020, 180], [60, 1656], [1020, 1656]].map(([x, y]) => eck(x, y))}
        <circle cx={540} cy={196} r={25} fill="none" stroke={c} strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: 490, width: 100, top: 183, textAlign: "center", fontFamily: "MonoE", fontSize: 20, color: c }}>{nr}</div>
      <Mono x={90} y={172} f={c}>{titel}</Mono>
      <Mono x={90} y={172} f={c} r>{rechts}</Mono>
    </AbsoluteFill>
  );
};
const Korn: React.FC = () => (
  <AbsoluteFill style={{ mixBlendMode: "overlay", opacity: 0.32 }}>
    <svg width={1080} height={1920}><filter id="korn"><feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={9} /><feColorMatrix type="saturate" values="0" /></filter><rect width={1080} height={1920} filter="url(#korn)" /></svg>
  </AbsoluteFill>
);

// ---------- Platzhalter-Figur «Du» (Silhouette, wird ein Foto) ----------
const Du: React.FC<{ x: number; y: number; h: number; hut?: boolean; gang?: boolean; f?: string }> = ({ x, y, h, hut, gang, f }) => {
  const c = f ?? F().tinte;
  return (
    <svg viewBox="0 0 200 620" style={{ position: "absolute", left: x, top: y, height: h, width: (h * 200) / 620, overflow: "visible", filter: schatten(h / 900) }}>
      <g fill={c}>
        <path d="M100 22c25 0 37 19 36 45-1 23-10 42-24 49v17c20 6 47 11 54 25 9 20 12 70 13 110 0 27-1 52-4 71-2 12-16 11-17 0l-7-88-3-50v112H52V201l-3 50-7 88c-1 11-15 12-17 0-3-19-4-44-4-71 1-40 4-90 13-110 7-14 34-19 54-25v-17c-14-7-23-26-24-49-1-26 11-45 36-45z" />
        {gang ? <path d="M54 300h92l-2 70 34 96-6 112 26 14v12h-58l4-122-48-92-34 104-52 96 14 18-10 10-40-40 60-110z" /> : <path d="M53 300h94l-5 160-6 128 16 14v10h-44l-6-250h-4l-6 250H48v-10l16-14-6-128z" />}
      </g>
      {hut ? <Hut x={62} y={-62} g={78} /> : null}
    </svg>
  );
};
const Hut: React.FC<{ x: number; y: number; g: number; dreh?: number }> = ({ x, y, g, dreh = 0 }) => {
  const p = F();
  return (
    <g transform={`translate(${x} ${y}) rotate(${dreh} ${g / 2} ${g / 2}) scale(${g / 100})`}>
      <clipPath id="hut"><path d="M50 4 94 122Q50 138 6 122z" /></clipPath>
      <g clipPath="url(#hut)">
        <rect width={100} height={140} fill={p.papier} />
        {[-10, 24, 58, 92, 126].map((v) => <path key={v} d={`M-10 ${v + 26}L110 ${v - 14}V${v + 4}L-10 ${v + 44}z`} fill={p.akzent} />)}
        <path d="M50 4 94 122Q74 131 58 132z" fill="rgba(20,10,5,.22)" />
      </g>
      <circle cx={50} cy={4} r={9} fill={p.papier} stroke="rgba(0,0,0,.25)" />
    </g>
  );
};

// ---------- Kalenderblatt (Leitmotiv: Feiertag rot, Werktag schwarz) ----------
const Blatt: React.FC<{ monat: string; tag: string; name: string; rot?: boolean; children?: React.ReactNode; klein?: string }> = ({ monat, tag, name, rot, children, klein }) => {
  const p = F(); const c = rot ? p.akzent : p.tinte;
  return (
    <div style={{ position: "absolute", left: 100, top: 300, width: 820, height: 1130, filter: schatten(0.8) }}>
      {[14, 7].map((v) => <div key={v} style={{ position: "absolute", inset: 0, transform: `translate(${v * 0.6}px,${v}px)`, background: p.papier2, borderBottom: "1px solid rgba(0,0,0,.25)" }} />)}
      <div style={{ position: "absolute", inset: 0, background: "#F6F2E9", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 54, background: p.tinte }} />
        {[180, 620].map((v) => <div key={v} style={{ position: "absolute", left: v, top: 16, width: 22, height: 22, borderRadius: 20, background: p.papier2, boxShadow: "inset 3px 3px 4px rgba(0,0,0,.6)" }} />)}
        <div style={{ position: "absolute", left: 40, right: 40, top: 80, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "112%", fontSize: 92, letterSpacing: "-.02em", color: p.tinte }}><span>{monat}</span><span style={{ fontSize: 40 }}>2027</span></div>
        <div style={{ position: "absolute", left: 40, right: 40, top: 200, height: 4, background: p.tinte }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 215, textAlign: "center", fontFamily: "ArchivoE", fontWeight: 900, fontStretch: tag.length > 1 ? "84%" : "118%", fontSize: tag.length > 1 ? 740 : 860, lineHeight: 0.86, letterSpacing: "-.06em", color: c }}>{tag}</div>
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 92, height: 4, background: p.tinte }} />
        <div style={{ position: "absolute", left: 40, bottom: 28, fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "112%", fontSize: 46, color: c }}>{name}</div>
        <div style={{ position: "absolute", right: 40, bottom: 34, fontFamily: "MonoE", fontSize: 18, textAlign: "right", whiteSpace: "pre", color: p.tinte }}>{klein}</div>
      </div>
      {children}
    </div>
  );
};

// Menschen von oben (Platzhalter für 8 freigestellte Fotos, im Code vervielfacht)
const Menge: React.FC = () => {
  const p = F(); const leute: React.ReactNode[] = []; let s = 5;
  const z = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const inEins = (x: number, y: number) => (x > 400 && x < 535 && y > 262 && y < 880) || (y > 330 && y < 440 && x > 285 && x < 420) || (y > 770 && y < 880 && x > 275 && x < 655);
  const orte: [number, number][] = [];
  for (let i = 0; i < 9000 && orte.length < 150; i++) {
    const x = 40 + z() * 740, y = 250 + z() * 720;
    const nah = inEins(x, y) ? 37 : 84;
    if (!inEins(x, y) && z() > 0.12) continue;
    if (orte.every(([a, b]) => Math.hypot(a - x, b - y) > nah)) orte.push([x, y]);
  }
  orte.forEach(([x, y], i) => {
    const t = ["#24211f", "#4b4640", "#77716a", "#a39c91", "#d9d3c6"][Math.floor(z() * 5)], w = z() * 360;
    leute.push(<g key={i} transform={`translate(${x} ${y})`}><ellipse cx={11} cy={15} rx={24} ry={17} fill="rgba(20,12,8,.34)" /><g transform={`rotate(${w})`}><rect x={-5} y={-24} width={10} height={15} rx={2} fill={p.papier} stroke="#111" strokeWidth={1.5} /><path d="M-19 2-7-16M19 2 7-16" stroke={t} strokeWidth={8} strokeLinecap="round" /><ellipse rx={22} ry={12} cy={2} fill={t} stroke="rgba(0,0,0,.35)" /><circle r={9.5} fill={["#2a2320", "#5a4b3d", "#8d7a62"][i % 3]} /></g></g>);
  });
  return <svg width={820} height={1130} style={{ position: "absolute", inset: 0 }}>{leute}</svg>;
};

const Etikett: React.FC<{ x: number; y: number; g?: number; r?: number; bg?: string; f?: string; children: React.ReactNode }> = ({ x, y, g = 54, r = -8, bg, f, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${r}deg)`, background: bg ?? "#F6F2E9", color: f ?? F().tinte, fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "112%", fontSize: g, lineHeight: 1, padding: `${g * 0.26}px ${g * 0.42}px`, whiteSpace: "nowrap", boxShadow: "2px 3px 3px rgba(20,12,8,.35), 10px 16px 18px rgba(20,12,8,.25)" }}>{children}</div>
);
const Rauch: React.FC<{ n?: string; style?: React.CSSProperties }> = ({ n = "rauch-a", style }) => <Img src={S(n)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...style }} />;

// ---------- Szenen ----------
const S1: React.FC = () => (<><Papier farbe={F().papier2} /><Details nr="1" /><Blatt monat="JANUAR" tag="1" rot name="FREITAG" klein={"NEUJAHR\nWOCHE 53"}><Menge /></Blatt><Rauch style={{ transform: "translateY(1150px) scale(1.15)", opacity: 0.95 }} /><Rauch n="rauch-b" style={{ transform: "translateY(-1420px)", opacity: 0.85 }} /><Zeile>Am ersten Januar googeln plötzlich <br />viel mehr Menschen</Zeile></>);

const Suchzeile: React.FC<{ y: number; t: React.ReactNode; gross?: boolean; hell?: number }> = ({ y, t, gross, hell = 1 }) => {
  const p = F();
  return <div style={{ position: "absolute", left: 95, width: 805, top: y, height: gross ? 150 : 92, borderRadius: gross ? 75 : 0, border: gross ? `5px solid ${p.tinte}` : "none", borderBottom: gross ? undefined : `2px solid ${p.papier2}`, background: gross ? "#FBF8F1" : "none", display: "flex", alignItems: "center", gap: 28, padding: "0 38px", boxSizing: "border-box", opacity: hell, fontFamily: "BarlowE", fontSize: gross ? 72 : 44, color: p.tinte, filter: gross ? schatten(0.45) : undefined }}><svg width={gross ? 54 : 32} viewBox="0 0 40 40"><circle cx={16} cy={16} r={12} fill="none" stroke={p.tinte} strokeWidth={5} /><path d="M25 25 37 37" stroke={p.tinte} strokeWidth={5} /></svg>{t}</div>;
};
const S2: React.FC = () => {
  const p = F();
  return (<><Papier /><Details nr="2" titel={"SUCHE\n1. JANUAR"} />
    <Wort x={95} a="left" y={345} g={132}>DASSELBE</Wort><Wort x={95} a="left" y={470} g={208} b={118}>WORT.</Wort>
    <Suchzeile y={730} gross t={<><span>Diät</span><span style={{ width: 5, height: 80, background: p.akzent, marginLeft: -20 }} /></>} />
    <Suchzeile y={905} t="diät ab morgen" /><Suchzeile y={1000} t="diät ab montag" hell={0.8} /><Suchzeile y={1095} t="diät ohne sport" hell={0.6} /><Suchzeile y={1190} t="diät mit fondue" hell={0.42} />
    <svg width={1080} height={1920} style={{ position: "absolute" }}><circle cx={800} cy={805} r={46} fill={p.akzent} opacity={0.9} /><circle cx={800} cy={805} r={82} fill="none" stroke={p.akzent} strokeWidth={5} opacity={0.5} /></svg>
    <Zeile>dasselbe Wort.</Zeile></>);
};
const S3: React.FC = () => (<><Papier /><Details nr="2" titel={"BLATT 1\nGEWICHT"} />
  {[[125, 232, 300], [100, 232, 488], [80, 232, 676], [62, 232, 864]].map(([b, g, y], i) => <Wort key={i} x={-40} y={y} g={g} b={b} f={i === 3 ? F().akzent : undefined} style={{ opacity: [0.16, 0.34, 0.6, 1][i], WebkitTextStroke: undefined }}>DIÄT.</Wort>)}
  <Img src={O("waage")} style={{ position: "absolute", left: 190, top: 850, width: 590, filter: `${FOTO} ${schatten(0.9)}` }} />
  <Platz x={95} y={1385}>alte Zeigerwaage</Platz><Zeile>Diät.</Zeile></>);

const S4: React.FC = () => {
  const p = F();
  return (<><Papier /><svg width={1080} height={1920} style={{ position: "absolute" }}>
    {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M${i * 40} 0V1920`} stroke={p.akzent} strokeWidth={i % 5 ? 1 : 2.5} opacity={0.2} />)}
    {Array.from({ length: 49 }, (_, i) => <path key={i} d={`M0 ${i * 40}H1080`} stroke={p.akzent} strokeWidth={i % 5 ? 1 : 2.5} opacity={0.2} />)}
    <path d="M60 1290C130 1275 170 1300 240 1284 300 1272 330 1296 372 1280L420 860C450 900 480 960 540 990" fill="none" stroke={p.akzent} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M396 1310V830" stroke={p.tinte} strokeWidth={3} strokeDasharray="8 9" /></svg>
    <Details nr="3" titel={"SCHEMA, KEINE\nMESSWERTE"} rechts={"DAI, MILKMAN & RIIS\nMANAGEMENT SCIENCE 60(10)"} />
    <Wort x={95} a="left" y={333} g={178}>FRESH-</Wort><Wort x={95} a="left" y={500} g={178}>START-</Wort><Wort x={95} a="left" y={667} g={178}>EFFEKT</Wort>
    <Mono x={415} y={1318} g={26}>1. JAN.</Mono>
    <Img src={O("forscher-doku")} style={{ position: "absolute", left: 400, top: 432, width: 760, filter: `${FOTO} ${schatten(1)}` }} />
    <div style={{ position: "absolute", left: 95, top: 1005, transform: "rotate(-9deg)", border: `7px solid ${p.akzent}`, color: p.akzent, fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "100%", fontSize: 58, padding: "10px 20px", opacity: 0.9, mixBlendMode: "multiply" }}>STUDIE 2014</div>
    <Zeile>Forschende nennen das <br />den Fresh-Start-Effekt.</Zeile></>);
};

const Konfetti: React.FC<{ n: number; seed: number; y0?: number }> = ({ n, seed, y0 = 260 }) => {
  const p = F(); let s = seed; const z = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return <svg width={1080} height={1920} style={{ position: "absolute", filter: "drop-shadow(3px 5px 2px rgba(20,8,5,.4))" }}>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={z() * 1080} cy={y0 + z() * (1900 - y0)} rx={13} ry={7 + z() * 6} fill={z() > 0.3 ? "#F6F2E9" : p.tinte} transform={`rotate(${z() * 60} 540 960)`} />)}</svg>;
};
const S5: React.FC = () => {
  const p = F(); const w = "#F6F2E9";
  return (<><Papier farbe={p.akzent} relief={1.1} /><Konfetti n={46} seed={31} /><Details nr="4" f={w} titel={"NEUES JAHR\nGLEICHE GRÖSSE"} />
    <Wort x={95} a="left" y={330} g={150} f={w}>NEUES</Wort>
    <div style={{ position: "absolute", left: 345, top: 590, fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "66%", fontSize: 585, lineHeight: 0.84, letterSpacing: "-.05em", color: w, transform: "scaleY(1.38)", transformOrigin: "top" }}>CH</div>
    <Du x={92} y={550} h={800} hut /><Etikett x={150} y={770} g={44} r={-10}>NEU</Etikett>
    <Platz x={95} y={1372}>Person (Foto) = das I</Platz>
    <Zeile f={w}>Ein neues Jahr fühlt sich an <br />wie ein neues Ich.</Zeile></>);
};
const Klapp: React.FC<{ z: string; u?: string; f: string }> = ({ z, u, f }) => {
  const p = F(); const halb = (t: string, oben: boolean, st?: React.CSSProperties, c = f) => <div style={{ position: "absolute", left: 0, right: 0, height: 118, top: oben ? 0 : 122, overflow: "hidden", background: "#F2EDE2", borderRadius: oben ? "10px 10px 0 0" : "0 0 10px 10px", ...st }}><div style={{ position: "absolute", left: 0, right: 0, top: oben ? 0 : -122, height: 240, textAlign: "center", fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "88%", fontSize: 236, lineHeight: "240px", letterSpacing: "-.04em", color: c }}>{t}</div></div>;
  return <div style={{ position: "relative", width: 176, height: 240, perspective: 700 }}>{halb(z, true)}{halb(u ?? z, false, undefined, u ? p.tinte : f)}{u ? halb(u, true, { transform: "rotateX(-52deg)", transformOrigin: "bottom", boxShadow: "0 8px 20px rgba(0,0,0,.5)" }, p.tinte) : null}</div>;
};
const S6: React.FC = () => {
  const p = F(); const w = "#F2EDE2";
  return (<><AbsoluteFill style={{ background: p.schwarz }} /><Details nr="5" f="#8d877d" titel={"KEIN\nBILD"} />
    <Wort x={95} a="left" y={515} g={122} f={w} b={108}>DAS DATUM</Wort>
    <div style={{ position: "absolute", left: 100, top: 690, display: "flex", gap: 14, alignItems: "flex-end" }}><Klapp z="0" f={p.akzent} u="3" /><Klapp z="1" f={p.akzent} /><div style={{ width: 30, height: 30, background: w }} /><Klapp z="0" u="1" f={p.akzent} /><Klapp z="1" u="2" f={p.akzent} /></div>
    <Wort x={95} a="left" y={985} g={100} f={w} b={108}>ÄNDERT SICH.</Wort><Zeile f={w}>Das Datum ändert sich.</Zeile></>);
};
const S7: React.FC = () => (<><AbsoluteFill style={{ background: F().schwarz }} /><Wort x={-40} y={760} g={330} b={112} f="#F2EDE2">DU</Wort><Wort x={-40} y={1040} g={212} b={112} f="#F2EDE2">NICHT.</Wort></>);

const S8: React.FC = () => {
  const p = F(); const w = 9.5, cx = 460, cy = -520, L = 1600;
  const bogen = (g: number) => { const a = (g * Math.PI) / 180; return [cx + L * Math.sin(a), cy + L * Math.cos(a)]; };
  return (<><Material src="assets/texturen/sichtbeton.jpg" hell={1.62} /><AbsoluteFill style={{ background: "radial-gradient(110% 70% at 25% 10%, rgba(255,255,255,.22), rgba(255,255,255,0) 60%), radial-gradient(120% 80% at 85% 100%, rgba(20,15,10,.32), rgba(20,15,10,0) 60%)" }} /><Details nr="6" titel={"SCHWUNG,\nDER (SUBST.)"} />
    <Wort x={95} a="left" y={330} g={140} b={104} f={p.tinte} style={{ opacity: 0.9 }}>SCHWUNG</Wort>
    <Wort x={95} a="left" y={1195} g={215} f={p.akzent} style={{ transform: "rotate(5deg)", transformOrigin: "left" }}>WEG.</Wort>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {[12, 9, 6.5, 4, 2].map((g, i) => { const [a, b] = bogen(-g), [c, d] = bogen(g); return <path key={g} d={`M${a} ${b + i * 17}A${L} ${L} 0 0 0 ${c} ${d + i * 17}`} fill="none" stroke={p.tinte} strokeWidth={2.5} opacity={0.75 - i * 0.12} strokeDasharray={i ? "7 9" : undefined} />; })}</svg>
    <div style={{ position: "absolute", left: cx - 180, top: cy, width: 360, height: L, transformOrigin: "50% 0", transform: `rotate(${-w}deg)`, filter: schatten(1) }}>
      {[20, 332].map((x) => <svg key={x} width={20} height={L} style={{ position: "absolute", left: x }}>{Array.from({ length: Math.ceil(L / 26) }, (_, i) => <ellipse key={i} cx={10} cy={i * 26} rx={i % 2 ? 3 : 7} ry={16} fill="none" stroke="#3a3733" strokeWidth={4.5} />)}</svg>)}
      <div style={{ position: "absolute", left: -10, top: L - 14, width: 380, height: 52, overflow: "hidden", borderRadius: 4 }}><Img src={staticFile("assets/r04/higgsfield/welt-filmset-b.png")} style={{ position: "absolute", width: 1200, left: -340, top: -900, filter: "grayscale(1) contrast(1.1)" }} /></div>
      <svg width={360} height={200} style={{ position: "absolute", left: 0, top: L - 206, overflow: "visible" }}><Hut x={105} y={5} g={150} /></svg>
    </div>
    <Platz x={95} y={490}>Schaukel + Hut</Platz><Zeile>Und nach ein paar Wochen <br />ist der Schwung weg.</Zeile></>);
};

const Fahne: React.FC<{ x: number; y: number }> = ({ x, y }) => { const p = F(); return <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: schatten(0.4) }} width={150} height={170}><path d="M6 170V0" stroke={p.tinte} strokeWidth={7} /><path d="M8 4C50-12 80 22 138 6V78C80 94 50 60 8 78z" fill={p.akzent} /><text x={30} y={58} fontFamily="ArchivoE" fontWeight={900} fontSize={44} fill="#F6F2E9">1.1.</text></svg>; };
const S9: React.FC = () => (<><Papier /><Details nr="7" titel={"TAFEL VII\nALPEN"} /><Wort x={-40} y={320} g={150}>KEIN</Wort><Wort x={-40} y={460} g={196} b={106}>GIPFEL.</Wort>
  <Fahne x={554} y={552} /><Img src={S("berg-platzhalter")} style={{ position: "absolute", left: 0, top: 640, width: 1080, filter: schatten(1) }} /><AbsoluteFill style={{ top: 1428, background: F().papier, opacity: 0.94 }} />
  <Platz x={95} y={1360}>Matterhorn (Archivfoto)</Platz><Zeile>Echte Veränderung ist kein Gipfel.</Zeile></>);
const S10: React.FC = () => {
  const n = 6, b = 160, stufe = 118;
  return (<><Papier /><Details nr="7" titel={"TAFEL VII\nZERLEGT"} /><Wort x={95} a="left" y={330} g={150}>SIE IST</Wort><Wort x={95} a="left" y={470} g={150}>EINE</Wort><Wort x={95} a="left" y={625} g={200} b={82} f={F().akzent}>TREPPE.</Wort>
    {Array.from({ length: n }, (_, i) => { const top = 1330 - i * stufe; return <div key={i} style={{ position: "absolute", left: 60 + i * b, top, width: b - 5, height: 1440 - top, filter: schatten(0.55) }}><div style={{ position: "absolute", inset: 0, overflow: "hidden", borderTop: "7px solid #F6F2E9" }}><Img src={staticFile("assets/silvester/storyboard-editorial/fels-platzhalter.jpg")} style={{ position: "absolute", width: 1080, left: -60 - i * b, top: [-60, -190, -20, -240, -90, -160][i] }} /></div></div>; })}
    <Du x={412} y={818} h={278} gang /><Fahne x={905} y={572} /><Platz x={95} y={960}>Du, Seitenansicht</Platz><Zeile>Sie ist eine Treppe.</Zeile></>);
};
const S11: React.FC = () => (<><Material src="assets/r04/higgsfield/welt-terrazzo-b.png" hell={1.08} style={{ transform: "scale(1.25)" }} /><AbsoluteFill style={{ background: F().papier, opacity: 0.25 }} /><Details nr="8" titel={"JEDEN TAG\n1 VON 3"} /><Wort x={95} a="left" y={345} g={180}>KLEINE</Wort><Wort x={95} a="left" y={505} g={134} b={106}>SCHRITTE.</Wort>
  <Img src={O("laufschuhe")} style={{ position: "absolute", left: 95, top: 600, width: 850, transform: "rotate(-6deg)", filter: `${FOTO} ${schatten(1.1)}` }} /><Zeile>Kleine Schritte.</Zeile></>);
const S12: React.FC = () => (<><Material src="assets/r04/higgsfield/welt-filmset-a.png" hell={0.5} style={{ transform: "scale(2.3) translate(-20px,60px)" }} /><Details nr="8" f="#F6F2E9" titel={"JEDEN TAG\n2 VON 3"} /><Wort x={95} a="left" y={345} g={204} f="#F6F2E9">JEDEN</Wort><Wort x={95} a="left" y={530} g={290} f="#F6F2E9">TAG.</Wort>
  <Img src={O("wecker-kaffee-v2")} style={{ position: "absolute", left: 110, top: 655, width: 800, filter: `${FOTO} ${schatten(1.1)}` }} /><Zeile f="#F6F2E9">Jeden Tag.</Zeile></>);
const S13: React.FC = () => (<><Papier farbe={F().papier2} /><Details nr="8" titel={"JEDEN TAG\n3 VON 3"} /><Blatt monat="FEBRUAR" tag="23" name="DIENSTAG" klein={"KEIN FEIERTAG\nWOCHE 8"}><svg width={820} height={1130} style={{ position: "absolute", overflow: "visible", mixBlendMode: "multiply" }}><path d="M150 640C200 690 250 790 292 900 360 690 520 430 800 250" fill="none" stroke={F().akzent} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" opacity={0.93} /></svg></Blatt><Zeile>Auch an einem ganz normalen Dienstag.</Zeile></>);

const Streifen: React.FC<{ x: number; y: number; r: number; children: React.ReactNode; g: number }> = ({ x, y, r, children, g }) => <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${r}deg)`, transformOrigin: "left center", background: "#F9F6EE", padding: "26px 34px 30px", filter: schatten(0.6), clipPath: undefined, fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "108%", fontSize: g, lineHeight: 0.84, letterSpacing: "-.025em", color: F().tinte, whiteSpace: "nowrap" }}>{children}</div>;
const Band: React.FC<{ x: number; y: number; r: number; w?: number }> = ({ x, y, r, w = 190 }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: 62, background: F().akzent, opacity: 0.93, transform: `rotate(${r}deg)`, boxShadow: "2px 3px 4px rgba(20,12,8,.35)", clipPath: "polygon(0 0,2% 12%,0 25%,2% 38%,0 50%,2% 62%,0 75%,2% 88%,0 100%,100% 100%,98% 88%,100% 75%,98% 62%,100% 50%,98% 38%,100% 25%,98% 12%,100% 0)" }} />;
const S14: React.FC = () => (<><Papier /><Details nr="9" titel={"HÄLT NUR\nMIT DRUCK"} />
  <div style={{ position: "absolute", left: 95, top: 370, fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "108%", fontSize: 58, lineHeight: 1.02, color: F().tinte }}>Der erste Januar <br />kann ein Anfang sein.</div>
  <Streifen x={95} y={620} r={0} g={222}>DRAN-</Streifen><Streifen x={95} y={850} r={5} g={154}>BLEIBEN</Streifen>
  <Band x={60} y={600} r={-34} /><Band x={745} y={606} r={31} /><Band x={48} y={850} r={-28} />
  <Wort x={95} a="left" y={1250} g={132} b={106}>MUSST DU</Wort><Wort x={95} a="left" y={1368} g={132} b={106} f={F().akzent}>SELBST.</Wort>
  <Zeile y={1500}>Dranbleiben musst du selbst.</Zeile></>);

const S15: React.FC = () => {
  const p = F(); const w = "#F6F2E9";
  return (<><Papier farbe={p.akzent} relief={1.1} /><Konfetti n={24} seed={77} />
    <svg width={1080} height={1920} style={{ position: "absolute", filter: "drop-shadow(-4px -10px 14px rgba(20,8,5,.35))" }}><path d="M0 760L1080 1150V1920H0z" fill={p.papier} /></svg>
    <Rauch style={{ transform: "translateY(1180px) scale(1.15)", opacity: 0.95, maskImage: "linear-gradient(transparent 4%, #000 22%)" }} /><Details nr="E" f={p.tinte} titel={"BIS NÄCHSTES\nJAHR"} />
    <div style={{ position: "absolute", left: 60, top: 560, transformOrigin: "0 100%", transform: "rotate(19.85deg) translate(20px,74px)", fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "104%", fontSize: 146, lineHeight: 0.84, letterSpacing: "-.02em", color: w, whiteSpace: "nowrap" }}>RUTSCH!</div>
    <Wort x={95} a="left" y={330} g={172} f={w} b={108}>GUTEN</Wort>
    <svg width={260} height={330} style={{ position: "absolute", left: 805, top: 868, overflow: "visible", filter: schatten(0.7) }}><Hut x={0} y={0} g={150} dreh={38} /></svg>
    <div style={{ position: "absolute", left: 95, top: 1130, fontFamily: "ArchivoE", fontWeight: 900, fontStretch: "108%", fontSize: 74, lineHeight: 0.98, letterSpacing: "-.02em", color: p.tinte }}>FOLGE <br />FÜR MEHR.</div>
    <div style={{ position: "absolute", left: 95, top: 1320, background: p.tinte, color: w, fontFamily: "BarlowE", fontSize: 46, padding: "20px 44px", borderRadius: 14, filter: schatten(0.5) }}>Folge ich ✓</div>
    <Mono x={470} y={1345} g={30}>@solleva.ch</Mono>
</>);
};

const SZENEN = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15];
export const SILVESTER_EDITORIAL_BILDER = SZENEN.length;
export const SilvesterEditorial: React.FC<{ palette?: string; rahmen?: boolean }> = ({ palette = "kalenderrot", rahmen }) => {
  const Szene = SZENEN[useCurrentFrame()] ?? S1;
  return (
    <Farbe.Provider value={PALETTEN[palette]}><AbsoluteFill style={{ overflow: "hidden" }}><Szene /><Korn />
      {rahmen ? <div style={{ position: "absolute", left: 60, top: 250, width: 880, height: 1300, outline: "3px dashed #0a0" }} /> : null}
    </AbsoluteFill></Farbe.Provider>
  );
};
