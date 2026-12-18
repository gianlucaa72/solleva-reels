// Silvester-Reel «Fresh-Start-Effekt»: drei Storyboard-Varianten (A Zettel, B Türen, C Kurve).
// Ein Frame = ein Schlüsselbild. Alles im Code, keine Credits; gelbe Etiketten = später Higgsfield.
// Quelle: Dai, Milkman & Riis (2014), «The Fresh Start Effect», Management Science 60(10).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { SchriftenR04, schriftR04 } from "../r04/Look";
import { praegung, SafeZone } from "../r05/Look";

const W = 1080;
const H = 1920;
const ARCHIVO = schriftR04.display;

const c = {
  nacht: "#070A24",
  nacht2: "#11143a",
  tinte: "#14123A",
  papier: "#F6F5FC",
  lavendel: "#ECE6FF",
  violett: "#6C3FD4",
  lila: "#A98BFF",
  gold: "#F2C46D",
  messing: "#C9A35A",
  zettel: "#F7E27A",
  zettelAlt: "#E8CF6A",
  warm: "#FFE2A8",
  grau: "#6E6C92",
};

// ---------- Typografie ----------
const titel = (size: number, auf: "dunkel" | "hell" = "dunkel", tiefe = 7): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 900,
  fontStretch: "112%",
  fontSize: size,
  lineHeight: 0.96,
  textTransform: "uppercase",
  color: auf === "dunkel" ? c.papier : c.tinte,
  textShadow:
    auf === "dunkel"
      ? [...praegung(tiefe, "#5a3bc4", "#1a0d45"), `0 ${tiefe + 12}px 30px rgba(4,5,12,.8)`].join(",")
      : [...praegung(Math.round(tiefe * 0.6), "#B9A6F5", "#8F76E6")].join(","),
});
const zeile = (size: number, farbe = c.papier): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 600,
  fontSize: size,
  lineHeight: 1.1,
  color: farbe,
});
const mono = (size: number, farbe = c.papier): React.CSSProperties => ({
  fontFamily: schriftR04.mono,
  fontWeight: 500,
  fontSize: size,
  letterSpacing: "0.04em",
  color: farbe,
});
const hand = (size: number, farbe = c.tinte): React.CSSProperties => ({
  fontFamily: schriftR04.marker,
  fontSize: size,
  lineHeight: 1.05,
  color: farbe,
});

const Text: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 95, width: 805, textAlign: "center", ...style }}>{children}</div>
);

/** Gelbes Etikett: dieses Objekt kommt später von Higgsfield (oder ist eine Notiz zur Bewegung). */
const Etikett: React.FC<{ x: number; y: number; children: React.ReactNode; art?: "hf" | "bew" }> = ({ x, y, children, art = "hf" }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      padding: "8px 16px",
      borderRadius: 12,
      background: art === "hf" ? "rgba(255,226,122,.95)" : "rgba(143,227,255,.92)",
      ...mono(24, c.nacht),
      fontWeight: 500,
      whiteSpace: "nowrap",
      boxShadow: "0 6px 18px rgba(0,0,0,.35)",
    }}
  >
    {art === "hf" ? "HF · " : "↻ "}
    {children}
  </div>
);

const Bahn: React.FC<{ d: string; farbe?: string }> = ({ d, farbe = "rgba(143,227,255,.85)" }) => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <defs>
      <marker id="pfeil" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 Z" fill={farbe} />
      </marker>
    </defs>
    <path d={d} stroke={farbe} strokeWidth={5} strokeDasharray="3 16" strokeLinecap="round" fill="none" markerEnd="url(#pfeil)" />
  </svg>
);

/** Feuerwerk als Strahlen mit Funken */
const Feuerwerk: React.FC<{ x: number; y: number; r: number; farbe: string; strahlen?: number; dreh?: number }> = ({ x, y, r, farbe, strahlen = 28, dreh = 0 }) => (
  <svg width={r * 2.4} height={r * 2.4} style={{ position: "absolute", left: x - r * 1.2, top: y - r * 1.2, overflow: "visible", filter: `drop-shadow(0 0 ${r * 0.12}px ${farbe})` }}>
    {Array.from({ length: strahlen }).map((_, i) => {
      const a = (i / strahlen) * Math.PI * 2 + dreh;
      const l = r * (0.75 + 0.25 * Math.sin(i * 7.3));
      const cx = r * 1.2;
      return (
        <g key={i}>
          <line x1={cx + Math.cos(a) * r * 0.25} y1={cx + Math.sin(a) * r * 0.25} x2={cx + Math.cos(a) * l} y2={cx + Math.sin(a) * l} stroke={farbe} strokeWidth={3} strokeLinecap="round" opacity={0.85} />
          <circle cx={cx + Math.cos(a) * (l + 12)} cy={cx + Math.sin(a) * (l + 12) + 6} r={4} fill={farbe} />
        </g>
      );
    })}
  </svg>
);

const Stadt: React.FC<{ top: number; licht?: number }> = ({ top, licht = 0.6 }) => {
  const haeuser = [90, 150, 70, 210, 120, 260, 95, 180, 140, 230, 80, 160];
  let x = -20;
  return (
    <div style={{ position: "absolute", left: 0, top, width: W, height: H - top }}>
      {haeuser.map((h, i) => {
        const w = 80 + ((i * 37) % 60);
        const el = (
          <div key={i} style={{ position: "absolute", left: x, bottom: 0, width: w, height: h + 200, background: "#0a0c26", borderTop: "2px solid #1a1d4a" }}>
            {Array.from({ length: 6 }).map((_, j) => (
              <div key={j} style={{ position: "absolute", left: 14 + (j % 2) * (w / 2 - 6), top: 24 + Math.floor(j / 2) * 52, width: 18, height: 26, background: (i + j) % 3 === 0 ? `rgba(255,226,168,${licht})` : "rgba(255,226,168,.08)" }} />
            ))}
          </div>
        );
        x += w + 6;
        return el;
      })}
    </div>
  );
};

// ==================================================================================
// A «Der Zettel»: ein vergilbter Post-it ist die Hauptfigur
// ==================================================================================
const Zettel: React.FC<{ x: number; y: number; s?: number; rot?: number; alt?: number; text?: string }> = ({ x, y, s = 1, rot = -4, alt = 0, text = "WEBSITE\nENDLICH\nMACHEN!" }) => (
  <div
    style={{
      position: "absolute",
      left: x - 210 * s,
      top: y - 210 * s,
      width: 420 * s,
      height: 420 * s,
      transform: `rotate(${rot}deg)`,
      background: `linear-gradient(165deg, ${alt > 0.5 ? "#E9CF73" : c.zettel} 0%, ${alt > 0.5 ? "#D4B65A" : c.zettelAlt} 100%)`,
      boxShadow: "0 30px 50px rgba(0,0,0,.5), inset 0 -24px 30px rgba(0,0,0,.08)",
      borderRadius: "4px 4px 18px 4px",
    }}
  >
    {alt > 0 && (
      <div style={{ position: "absolute", right: 40 * s, bottom: 50 * s, width: 150 * s, height: 150 * s, borderRadius: "50%", border: `${10 * s}px solid rgba(120,72,30,${0.35 * alt})`, filter: "blur(1px)" }} />
    )}
    <div style={{ position: "absolute", inset: 40 * s, whiteSpace: "pre-line", ...hand(72 * s, "#22184a"), transform: "rotate(-2deg)" }}>{text}</div>
  </div>
);

const Bildschirm: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, background: "#0d1033", border: "14px solid #1c1f45", boxShadow: "0 0 120px rgba(169,139,255,.35)" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 12, overflow: "hidden", background: "linear-gradient(160deg, #2a2366 0%, #120f3a 100%)" }}>{children}</div>
  </div>
);

const Kalender: React.FC<{ x: number; y: number; jahr: string; monat?: string; tag?: string; rot?: number; s?: number; opacity?: number }> = ({ x, y, jahr, monat = "JANUAR", tag = "1", rot = 0, s = 1, opacity = 1 }) => (
  <div style={{ position: "absolute", left: x - 200 * s, top: y - 250 * s, width: 400 * s, height: 500 * s, transform: `rotate(${rot}deg)`, opacity, background: c.papier, borderRadius: 14 * s, boxShadow: "0 30px 60px rgba(0,0,0,.45)", overflow: "hidden" }}>
    <div style={{ height: 110 * s, background: "#C8322F", display: "flex", alignItems: "center", justifyContent: "center", ...titel(46 * s, "dunkel", 0), textShadow: "none" }}>{monat}</div>
    <div style={{ textAlign: "center", ...titel(230 * s, "hell", 0), textShadow: "none", marginTop: 20 * s }}>{tag}</div>
    <div style={{ textAlign: "center", ...mono(44 * s, c.grau) }}>{jahr}</div>
  </div>
);

const Schreibtisch: React.FC<{ hell?: number }> = ({ hell = 1 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 35%, #232056 0%, ${c.nacht} 75%)` }}>
    <div style={{ position: "absolute", left: 0, top: 1420, width: W, height: 500, background: "linear-gradient(180deg, #3a2a20 0%, #1d140f 100%)", opacity: hell }} />
  </AbsoluteFill>
);

const Kurve: React.FC<{ spitzen: { x: number; h: number; label: string; gross?: boolean }[]; y0: number; farbe: string; textFarbe: string; achse?: string }> = ({ spitzen, y0, farbe, textFarbe, achse }) => {
  let d = `M 60 ${y0}`;
  spitzen.forEach((p) => {
    d += ` L ${p.x - 40} ${y0 - 20} L ${p.x} ${y0 - p.h} L ${p.x + 70} ${y0 - p.h * 0.45} L ${p.x + 140} ${y0 - 25}`;
  });
  d += ` L 1020 ${y0 - 10}`;
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <line x1={60} y1={y0 + 4} x2={1020} y2={y0 + 4} stroke={achse ?? textFarbe} strokeOpacity={0.35} strokeWidth={3} />
        <path d={d} stroke={farbe} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" fill="none" style={{ filter: `drop-shadow(0 0 14px ${farbe})` }} />
      </svg>
      {spitzen.map((p) => (
        <div key={p.label} style={{ position: "absolute", left: p.x - 120, width: 240, top: y0 - p.h - (p.gross ? 90 : 64), textAlign: "center", ...(p.gross ? titel(46, textFarbe === c.papier ? "dunkel" : "hell", 3) : mono(28, textFarbe)) }}>
          {p.label}
        </div>
      ))}
    </>
  );
};

const QuelleZeile: React.FC<{ y: number; farbe: string }> = ({ y, farbe }) => (
  <div style={{ position: "absolute", left: 95, width: 805, top: y, textAlign: "center", ...mono(24, farbe), opacity: 0.75 }}>Dai, Milkman &amp; Riis (2014), Management Science</div>
);

const SzeneA: React.FC<{ nr: number }> = ({ nr }) => {
  switch (nr) {
    case 0: // Hook: Zettel am Bildschirm, «3 JAHRE»
      return (
        <AbsoluteFill>
          <Schreibtisch />
          <Bildschirm x={120} y={560} w={840} h={620} />
          <Zettel x={760} y={720} s={0.95} rot={6} alt={1} />
          <Text top={300}><span style={titel(120)}>SEIT 3 JAHREN.</span></Text>
          <Etikett x={560} y={1220}>Vergilbter Post-it (Foto-Look)</Etikett>
        </AbsoluteFill>
      );
    case 1: // Kalenderblätter fliegen
      return (
        <AbsoluteFill>
          <Schreibtisch />
          <Kalender x={300} y={980} jahr="2024" rot={-14} s={0.8} opacity={0.55} />
          <Kalender x={520} y={940} jahr="2025" rot={-4} s={0.9} opacity={0.8} />
          <Kalender x={720} y={1000} jahr="2026" rot={8} s={1} />
          <Zettel x={300} y={1400} s={0.55} rot={-8} alt={1} />
          <Text top={300}><span style={hand(96, c.zettel)}>«Diesmal wirklich.»</span></Text>
          <Bahn d="M 180 700 C 300 520, 600 520, 900 640" />
          <Etikett x={560} y={1460} art="bew">Blätter reissen ab, Zettel bleibt</Etikett>
        </AbsoluteFill>
      );
    case 2: // Bruch: harter Schnitt, Name des Effekts als Stapel
      return (
        <AbsoluteFill style={{ background: c.violett }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", left: 0, width: W, top: 560 + i * 170, textAlign: "center", ...titel(150, "dunkel", 6), opacity: i === 1 ? 1 : 0.25, WebkitTextStroke: i === 1 ? undefined : "3px #F6F5FC", color: i === 1 ? c.papier : "transparent", textShadow: i === 1 ? undefined : "none" }}>
              FRESH START
            </div>
          ))}
          <Text top={1310}><span style={titel(80)}>-EFFEKT</span></Text>
          <QuelleZeile y={1480} farbe={c.papier} />
          <Etikett x={330} y={330} art="bew">harter Schnitt (einziger)</Etikett>
        </AbsoluteFill>
      );
    case 3: // Info: Kurve auf dem Bildschirm
      return (
        <AbsoluteFill>
          <Schreibtisch />
          <Bildschirm x={60} y={520} w={960} h={760}>
            <div style={{ position: "absolute", left: 40, top: 30, ...mono(28, c.lila) }}>Google-Suchen «Diät»</div>
          </Bildschirm>
          <Kurve y0={1160} farbe={c.zettel} textFarbe={c.papier} spitzen={[{ x: 250, h: 160, label: "MONTAG" }, { x: 520, h: 230, label: "1. DES MONATS" }, { x: 790, h: 420, label: "NEUJAHR", gross: true }]} />
          <Text top={300}><span style={zeile(64)}>An Stichtagen fangen wir eher an.</span></Text>
          <Etikett x={110} y={1320} art="bew">Kurve zeichnet sich, Spitzen poppen auf</Etikett>
        </AbsoluteFill>
      );
    case 4: // Strich unter das alte Ich
      return (
        <AbsoluteFill>
          <Schreibtisch />
          <Kalender x={540} y={980} jahr="2026" monat="DEZEMBER" tag="31" s={1.2} />
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <path d="M 250 1330 C 450 1310, 650 1350, 850 1320" stroke="#C8322F" strokeWidth={22} strokeLinecap="round" fill="none" />
          </svg>
          <Text top={300}><span style={titel(96)}>STRICH DRUNTER.</span></Text>
          <Text top={1420}><span style={hand(64, c.zettel)}>altes Ich</span></Text>
        </AbsoluteFill>
      );
    case 5: // Twist: Februar, der Zettel hängt wieder
      return (
        <AbsoluteFill>
          <Schreibtisch hell={0.7} />
          <Bildschirm x={120} y={600} w={840} h={600} />
          <Kalender x={260} y={900} jahr="2027" monat="FEBRUAR" tag="12" s={0.7} rot={-6} />
          <Zettel x={760} y={760} s={0.9} rot={5} alt={0.4} />
          <Text top={300}><span style={titel(78)}>ANFANGEN: DER STICHTAG.</span></Text>
          <Text top={1300}><span style={titel(92)}>DRANBLEIBEN: DU.</span></Text>
          <Etikett x={140} y={1480} art="bew">Humor: gleicher Zettel, neues Jahr</Etikett>
        </AbsoluteFill>
      );
    case 6: // Signature: Zettel wird zur Papierrakete, fliegt ins Feuerwerk
      return (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c.nacht} 0%, #1b1650 70%)` }}>
          <Feuerwerk x={680} y={560} r={230} farbe={c.zettel} />
          <Feuerwerk x={300} y={820} r={150} farbe={c.lila} dreh={0.2} />
          <Stadt top={1250} />
          <div style={{ position: "absolute", left: 470, top: 1000, width: 120, height: 60, background: c.zettel, clipPath: "polygon(0 50%, 100% 0, 70% 50%, 100% 100%)", transform: "rotate(-55deg)" }} />
          <Bahn d="M 300 1400 C 380 1200, 480 1050, 640 620" farbe="rgba(247,226,122,.9)" />
          <Text top={300}><span style={titel(84)}>REISS IHN AB.</span></Text>
          <Etikett x={130} y={1180} art="bew">Zettel faltet sich zur Rakete (Signature)</Etikett>
        </AbsoluteFill>
      );
    default: // Endkarte
      return <Endkarte farbe={c.zettel} />;
  }
};

// ==================================================================================
// B «Die Türen»: Stichtage als Türen in einem langen Gang
// ==================================================================================
const F = 700; // Brennweite
const VX = 540;
const VY = 880;
const P = (X: number, Y: number, Z: number) => [VX + (X * F) / Z, VY + (Y * F) / Z] as const;
const quad = (pts: (readonly [number, number])[]) => pts.map((p) => p.join(",")).join(" ");

const Gang: React.FC<{ tueren: { z: number; seite: -1 | 1; label: string; licht?: number }[]; ende?: { label: string; offen?: number } }> = ({ tueren, ende }) => {
  const X = 520;
  const BODEN = 720;
  const DECKE = -620;
  const ZF = 4200;
  return (
    <AbsoluteFill style={{ background: "#0c0a24" }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="boden" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#2a1f45" />
            <stop offset="1" stopColor="#0c0a24" />
          </linearGradient>
          <linearGradient id="spalt" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(255,226,168,.0)" />
            <stop offset="1" stopColor="rgba(255,226,168,.55)" />
          </linearGradient>
        </defs>
        <polygon points={quad([P(-X, BODEN, 500), P(X, BODEN, 500), P(X, BODEN, ZF), P(-X, BODEN, ZF)])} fill="url(#boden)" />
        <polygon points={quad([P(-X, DECKE, 500), P(-X, BODEN, 500), P(-X, BODEN, ZF), P(-X, DECKE, ZF)])} fill="#1a1640" />
        <polygon points={quad([P(X, DECKE, 500), P(X, BODEN, 500), P(X, BODEN, ZF), P(X, DECKE, ZF)])} fill="#17143a" />
        <polygon points={quad([P(-X, DECKE, 500), P(X, DECKE, 500), P(X, DECKE, ZF), P(-X, DECKE, ZF)])} fill="#0a0820" />
        {tueren.map((t) => {
          const z0 = t.z;
          const z1 = t.z + 380;
          const xs = t.seite * X;
          const licht = t.licht ?? 0;
          return (
            <g key={t.label}>
              <polygon points={quad([P(xs, -40, z0), P(xs, BODEN, z0), P(xs, BODEN, z1), P(xs, -40, z1)])} fill="#3B1E8C" stroke="#5a3bc4" strokeWidth={3} />
              {licht > 0 && (
                <polygon points={quad([P(xs, BODEN, z0), P(xs, BODEN, z1), P(xs - t.seite * 600 * licht, BODEN, z1 + 200), P(xs - t.seite * 600 * licht, BODEN, z0 - 100)])} fill={`rgba(255,226,168,${0.35 * licht})`} />
              )}
            </g>
          );
        })}
        {ende && (
          <>
            <polygon points={quad([P(-X, DECKE, ZF), P(X, DECKE, ZF), P(X, BODEN, ZF), P(-X, BODEN, ZF)])} fill="#120f30" />
            <polygon points={quad([P(-230, -380, ZF), P(230, -380, ZF), P(230, BODEN, ZF), P(-230, BODEN, ZF)])} fill={ende.offen ? "rgba(255,226,168,.9)" : "#4a2aa8"} stroke={c.messing} strokeWidth={4} />
          </>
        )}
      </svg>
      {tueren.map((t) => {
        const [sx, sy] = P(t.seite * 520, 120, t.z + 190);
        const s = F / (t.z + 190);
        return (
          <div key={t.label} style={{ position: "absolute", left: sx - 160 * s, top: sy - 30 * s, width: 320 * s, textAlign: "center", padding: `${8 * s}px 0`, background: `linear-gradient(180deg, #E3C47E, ${c.messing})`, borderRadius: 6 * s, ...mono(30 * s, "#2a1d08"), fontWeight: 500, boxShadow: "0 6px 16px rgba(0,0,0,.5)" }}>
            {t.label}
          </div>
        );
      })}
      {ende && (() => {
        const [sx, sy] = P(0, -300, ZF);
        return <div style={{ position: "absolute", left: sx - 90, top: sy - 4, width: 180, textAlign: "center", padding: "4px 0", background: `linear-gradient(180deg, #E3C47E, ${c.messing})`, borderRadius: 4, ...mono(22, "#2a1d08") }}>{ende.label}</div>;
      })()}
    </AbsoluteFill>
  );
};

const Tuer: React.FC<{ offen?: number; licht?: boolean; label?: string }> = ({ offen = 0, licht = true, label = "2027" }) => (
  <>
    {licht && <div style={{ position: "absolute", left: 300, top: 1560, width: 480, height: 300, background: "radial-gradient(50% 50% at 50% 0%, rgba(255,226,168,.55), transparent 70%)" }} />}
    <div style={{ position: "absolute", left: 300, top: 560, width: 480, height: 1000, background: "rgba(255,226,168,.95)", boxShadow: "0 0 160px rgba(255,226,168,.5)" }} />
    <div style={{ position: "absolute", left: 300, top: 560, width: 480, height: 1000, perspective: 1600 }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "left center", transform: `rotateY(${-offen * 70}deg)`, background: "linear-gradient(180deg, #4a2aa8, #2c1872)", border: `6px solid ${c.messing}`, boxShadow: "0 0 60px rgba(0,0,0,.6)" }}>
        <div style={{ position: "absolute", left: 50, top: 60, right: 50, height: 360, border: "4px solid rgba(201,163,90,.5)" }} />
        <div style={{ position: "absolute", left: 50, top: 500, right: 50, height: 400, border: "4px solid rgba(201,163,90,.5)" }} />
        <div style={{ position: "absolute", left: 120, top: 210, width: 240, textAlign: "center", padding: "10px 0", background: `linear-gradient(180deg, #E3C47E, ${c.messing})`, ...titel(56, "hell", 0), color: "#2a1d08", textShadow: "none" }}>{label}</div>
        <div style={{ position: "absolute", right: 46, top: 520, width: 36, height: 36, borderRadius: "50%", background: c.messing }} />
        <div style={{ position: "absolute", right: 56, top: 580, width: 16, height: 34, borderRadius: "8px 8px 2px 2px", background: "rgba(255,226,168,.95)", boxShadow: "0 0 20px rgba(255,226,168,.9)" }} />
      </div>
    </div>
  </>
);

const SzeneB: React.FC<{ nr: number }> = ({ nr }) => {
  switch (nr) {
    case 0: // Hook: eine Tür, Licht drunter
      return (
        <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 60%, #241c5a 0%, #0c0a24 75%)" }}>
          <Tuer />
          <Text top={300}><span style={titel(92)}>HEUTE NACHT: EINE TÜR.</span></Text>
          <Etikett x={520} y={1640}>Tür-Textur, Messing (Bild)</Etikett>
        </AbsoluteFill>
      );
    case 1: // Altes Ich bleibt draussen: Mantel an der Garderobe
      return (
        <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 60%, #241c5a 0%, #0c0a24 75%)" }}>
          <Tuer offen={0.35} />
          <div style={{ position: "absolute", left: 90, top: 760, width: 200, height: 520, background: "linear-gradient(180deg, #5b5670, #3a364c)", borderRadius: "90px 90px 20px 20px", boxShadow: "0 30px 50px rgba(0,0,0,.6)" }} />
          <div style={{ position: "absolute", left: 120, top: 1000, width: 140, padding: "6px 0", textAlign: "center", background: c.papier, transform: "rotate(-6deg)", ...mono(30, c.tinte) }}>2026</div>
          <Text top={300}><span style={titel(80)}>DAS ALTE ICH BLEIBT DRAUSSEN.</span></Text>
          <Etikett x={90} y={1320}>Alter Mantel an der Garderobe</Etikett>
        </AbsoluteFill>
      );
    case 2: // Forschung: Stempel
      return (
        <AbsoluteFill style={{ background: "#e9e3d4" }}>
          <div style={{ position: "absolute", left: 150, top: 520, width: 780, height: 1000, background: "#f7f2e6", boxShadow: "0 30px 60px rgba(0,0,0,.25)", transform: "rotate(-3deg)" }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{ position: "absolute", left: 70, top: 120 + i * 62, width: 520 + ((i * 53) % 120), height: 12, background: "rgba(20,18,58,.15)" }} />
            ))}
          </div>
          <div style={{ position: "absolute", left: 160, top: 860, width: 760, padding: "18px 0", textAlign: "center", border: "10px solid #C8322F", borderRadius: 18, transform: "rotate(-9deg)", ...titel(78, "hell", 0), color: "#C8322F", textShadow: "none", mixBlendMode: "multiply" }}>FRESH-START-EFFEKT</div>
          <Text top={300}><span style={titel(72, "hell")}>SAGT DIE FORSCHUNG.</span></Text>
          <QuelleZeile y={1560} farbe={c.tinte} />
          <Etikett x={330} y={1400} art="bew">Stempel knallt drauf</Etikett>
        </AbsoluteFill>
      );
    case 3: // Gang mit Türen
      return (
        <AbsoluteFill>
          <Gang tueren={[{ z: 700, seite: -1, label: "MONTAG" }, { z: 1300, seite: 1, label: "MONATSERSTER" }, { z: 2000, seite: -1, label: "GEBURTSTAG" }]} ende={{ label: "1. JANUAR" }} />
          <Text top={300}><span style={titel(76)}>STICHTAGE SIND TÜREN.</span></Text>
          <Etikett x={380} y={1660} art="bew">Kamera gleitet den Gang entlang</Etikett>
        </AbsoluteFill>
      );
    case 4: // Türen gehen auf, Lichtbalken = Daten
      return (
        <AbsoluteFill>
          <Gang tueren={[{ z: 700, seite: -1, label: "MONTAG", licht: 0.4 }, { z: 1300, seite: 1, label: "MONATSERSTER", licht: 0.6 }, { z: 2000, seite: -1, label: "GEBURTSTAG", licht: 0.8 }]} ende={{ label: "1. JANUAR" }} />
          <Text top={300}><span style={zeile(62)}>Dahinter fangen wir eher neue Ziele an.</span></Text>
          <Etikett x={250} y={1660} art="bew">Lichtkegel = Diagramm (länger = mehr)</Etikett>
        </AbsoluteFill>
      );
    case 5: // Die grösste Tür: heute
      return (
        <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 60%, #2b2068 0%, #0c0a24 75%)" }}>
          <Tuer label="1. JANUAR" />
          <div style={{ position: "absolute", left: 360, top: 1600, width: 360, textAlign: "center", ...mono(64, c.warm) }}>23:59:58</div>
          <Text top={300}><span style={titel(88)}>DIE GRÖSSTE: HEUTE.</span></Text>
        </AbsoluteFill>
      );
    case 6: // Twist: dahinter derselbe Raum
      return (
        <AbsoluteFill style={{ background: "#0c0a24" }}>
          <div style={{ position: "absolute", left: 160, top: 560, width: 760, height: 1000, background: "linear-gradient(180deg, #2a2366, #15123d)", border: `8px solid ${c.messing}` }}>
            <div style={{ position: "absolute", left: 60, top: 640, width: 640, height: 30, background: "#4a3324" }} />
            <div style={{ position: "absolute", left: 190, top: 430, width: 380, height: 220, borderRadius: 14, background: "#0d1033", border: "10px solid #1c1f45" }}>
              <div style={{ position: "absolute", inset: 20, ...mono(26, c.lila) }}>meine-website.ch<br />⚠ in Arbeit</div>
            </div>
          </div>
          <Text top={300}><span style={titel(80)}>DAHINTER: DERSELBE RAUM.</span></Text>
          <Etikett x={250} y={1600} art="bew">Humor-Moment: nichts hat sich verändert</Etikett>
        </AbsoluteFill>
      );
    case 7: // Erster Schritt + Signature Schlüsselloch → Feuerwerk
      return (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c.nacht} 0%, #1b1650 70%)` }}>
          <Feuerwerk x={540} y={760} r={260} farbe={c.warm} />
          <Feuerwerk x={260} y={560} r={140} farbe={c.lila} dreh={0.3} />
          <Stadt top={1260} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 540px 860px, transparent 0, transparent 420px, rgba(12,10,36,.92) 430px)" }} />
          <Text top={300}><span style={titel(84)}>DER ERSTE SCHRITT.</span></Text>
          <Etikett x={150} y={1330} art="bew">Fahrt durchs Schlüsselloch (Signature)</Etikett>
        </AbsoluteFill>
      );
    default:
      return <Endkarte farbe={c.warm} />;
  }
};

// ==================================================================================
// C «Die Kurve»: heller Look, eine Kugel fährt auf der Datenkurve
// ==================================================================================
const Papier: React.FC = () => (
  <AbsoluteFill style={{ background: c.papier }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(108,63,212,.08) 2px, transparent 2px), linear-gradient(90deg, rgba(108,63,212,.08) 2px, transparent 2px)", backgroundSize: "60px 60px" }} />
  </AbsoluteFill>
);
const Kugel: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => (
  <div style={{ position: "absolute", left: x - r, top: y - 2 * r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #fff 0%, #C9B8FF 18%, #6C3FD4 60%, #2a1570 100%)", boxShadow: "0 20px 30px rgba(20,18,58,.35)" }} />
);
const Suchfeld: React.FC<{ y: number; text: string }> = ({ y, text }) => (
  <div style={{ position: "absolute", left: 130, top: y, width: 820, height: 130, borderRadius: 65, background: "#fff", boxShadow: "0 20px 50px rgba(108,63,212,.2)", border: "2px solid #D5D1E9", display: "flex", alignItems: "center", paddingLeft: 50, ...zeile(58, c.tinte) }}>
    <span style={{ ...mono(52, c.violett), marginRight: 30 }}>⌕</span>
    {text}
    <span style={{ width: 4, height: 64, background: c.violett, marginLeft: 6 }} />
  </div>
);

const SzeneC: React.FC<{ nr: number }> = ({ nr }) => {
  switch (nr) {
    case 0: // Hook: Suchfeld, Kurve schiesst hoch
      return (
        <AbsoluteFill>
          <Papier />
          <Text top={300}><span style={titel(92, "hell")}>AM 1. JANUAR GOOGELN PLÖTZLICH VIELE …</span></Text>
          <Suchfeld y={720} text="Diät" />
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <path d="M 80 1500 L 500 1480 L 640 1460 L 720 900" stroke={c.violett} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Etikett x={590} y={1520} art="bew">Kurve schiesst durchs Bild</Etikett>
        </AbsoluteFill>
      );
    case 1: // Gemessen
      return (
        <AbsoluteFill>
          <Papier />
          <Kurve y0={1300} farbe={c.violett} textFarbe={c.tinte} spitzen={[{ x: 760, h: 520, label: "NEUJAHR", gross: true }]} />
          <Text top={300}><span style={titel(80, "hell")}>FORSCHENDE HABEN ES GEMESSEN.</span></Text>
          <QuelleZeile y={1380} farbe={c.tinte} />
          <Etikett x={130} y={1460} art="bew">Achsen zeichnen sich, Quelle tippt</Etikett>
        </AbsoluteFill>
      );
    case 2: // Achterbahn: Montag, Monatserster, Geburtstag
      return (
        <AbsoluteFill>
          <Papier />
          <Kurve y0={1250} farbe={c.violett} textFarbe={c.tinte} spitzen={[{ x: 200, h: 220, label: "MONTAG" }, { x: 470, h: 300, label: "1. DES MONATS" }, { x: 760, h: 360, label: "GEBURTSTAG" }]} />
          <Kugel x={180} y={1250 - 20 - (220 - 20) / 2 + 20} r={40} />
          <Text top={300}><span style={titel(84, "hell")}>AUCH MONTAGS.</span></Text>
          <Bahn d="M 120 1350 C 400 1420, 700 1420, 960 1330" farbe="rgba(108,63,212,.6)" />
          <Etikett x={180} y={1460} art="bew">Kamera fährt die Kurve entlang (Achterbahn)</Etikett>
        </AbsoluteFill>
      );
    case 3: // Fresh-Start-Effekt + neues Ich
      return (
        <AbsoluteFill style={{ background: c.lavendel }}>
          <Text top={420}><span style={titel(128, "hell", 8)}>FRESH START</span></Text>
          <Text top={700}><span style={{ ...titel(110, "hell", 8), color: c.violett }}>EFFEKT</span></Text>
          <Text top={1000}><span style={zeile(58, c.tinte)}>Ein Stichtag fühlt sich an wie ein neues Ich.</span></Text>
          <Kugel x={540} y={1440} r={90} />
          <Etikett x={300} y={1520} art="bew">Kugel bekommt «neuen Glanz»</Etikett>
        </AbsoluteFill>
      );
    case 4: // Signature: Kugel auf dem Neujahrsgipfel, Feuerwerk
      return (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c.nacht} 0%, #241c5a 100%)` }}>
          <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(169,139,255,.08) 2px, transparent 2px), linear-gradient(90deg, rgba(169,139,255,.08) 2px, transparent 2px)", backgroundSize: "60px 60px" }} />
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <path d="M 60 1500 L 400 1460 L 540 820 L 640 1200 L 1020 1440" stroke={c.lila} strokeWidth={12} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 14px #A98BFF)" }} />
          </svg>
          <Feuerwerk x={540} y={640} r={260} farbe={c.gold} />
          <Feuerwerk x={820} y={480} r={130} farbe={c.lila} dreh={0.4} />
          <Kugel x={540} y={820} r={56} />
          <Text top={300}><span style={titel(80)}>DER SCHWUNG IST ECHT.</span></Text>
          <div style={{ position: "absolute", left: 380, top: 1560, width: 320, textAlign: "center", ...mono(56, c.gold) }}>00:00</div>
          <Etikett x={160} y={1660} art="bew">Gipfel = Mitternacht (Signature)</Etikett>
        </AbsoluteFill>
      );
    case 5: // Schwung lässt nach, Montag schubst wieder
      return (
        <AbsoluteFill>
          <Papier />
          <Kurve y0={1250} farbe={c.violett} textFarbe={c.tinte} spitzen={[{ x: 160, h: 480, label: "NEUJAHR" }, { x: 480, h: 180, label: "MONTAG" }, { x: 760, h: 180, label: "MONTAG" }]} />
          <Kugel x={460} y={1250 - 20 - (180 - 20) / 2 + 20} r={40} />
          <Text top={300}><span style={titel(68, "hell")}>LÄSST ER NACH: NÄCHSTER MONTAG.</span></Text>
          <Etikett x={150} y={1460} art="bew">Kugel rollt aus, kleiner Hügel schubst sie</Etikett>
        </AbsoluteFill>
      );
    default:
      return <Endkarte farbe={c.violett} hell />;
  }
};

// ---------- Endkarte (gleich für alle, Farbe je Variante) ----------
const Endkarte: React.FC<{ farbe: string; hell?: boolean }> = ({ farbe, hell }) => (
  <AbsoluteFill style={{ background: hell ? c.papier : `radial-gradient(70% 50% at 50% 45%, #241c5a 0%, ${c.nacht} 75%)` }}>
    <Feuerwerk x={540} y={720} r={200} farbe={farbe} strahlen={22} />
    <Text top={1000}><span style={{ fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 120, color: hell ? c.tinte : c.papier }}>Solleva</span></Text>
    <Text top={1180}><span style={titel(70, hell ? "hell" : "dunkel")}>FOLGE FÜR MEHR</span></Text>
    <Text top={1290}><span style={zeile(44, hell ? c.grau : c.lila)}>Guten Rutsch! · @solleva.ch</span></Text>
    <div style={{ position: "absolute", left: 340, top: 1400, width: 400, height: 110, borderRadius: 55, background: c.violett, display: "flex", alignItems: "center", justifyContent: "center", ...zeile(44, c.papier) }}>Folge ich ✓</div>
  </AbsoluteFill>
);

// ---------- Compositions ----------
export const SILVESTER_BILDER = { A: 8, B: 9, C: 7 } as const;

const Rahmen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: c.nacht, overflow: "hidden" }}>
    <Schriften />
    <SchriftenR04 />
    {children}
    <Filmlook vignette={0.3} />
    <SafeZone />
  </AbsoluteFill>
);

export const SilvesterStoryboardA: React.FC = () => {
  const f = useCurrentFrame();
  return <Rahmen><SzeneA nr={f} /></Rahmen>;
};
export const SilvesterStoryboardB: React.FC = () => {
  const f = useCurrentFrame();
  return <Rahmen><SzeneB nr={f} /></Rahmen>;
};
export const SilvesterStoryboardC: React.FC = () => {
  const f = useCurrentFrame();
  return <Rahmen><SzeneC nr={f} /></Rahmen>;
};
