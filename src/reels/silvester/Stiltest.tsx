// Silvester-Reel «Das Datum ändert sich. Du nicht.»: 5-Sekunden-Stiltest (Szene 1 + 2), Stimme René Take B 0–5,8 s.
// Szene 1: Makro der Glasmurmel, «1. JANUAR» steht bis 0,5 s (Hook). Auf «googeln» leuchtet in der Murmel ein Suchfeld auf,
//          die Kamera fährt durch das Glas (Zoom-Through 0,7 s) in Welt 2.
// Szene 2: dunkle Glaswelt. Suchfeld, «viel mehr Menschen» = viele kleine Suchfelder poppen auf, alle mit demselben,
//          noch verdeckten Wort. Auf «Diät.» schnappen alle auf «Diät», ein Finger drückt «Suchen» (Squish + Ripple),
//          die kleinen Felder fliegen ins grosse, die Glasröhre leuchtet als Kurve auf, «DIÄT.» zündet wie Neon,
//          die Waage schwebt vor das Wort (Float).
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Bewegungsunschaerfe, Filmlook } from "../../kamera/welt";
import { kurve, tw } from "../../lib/bewegung";
import { Ton } from "../../lib/kamera";
import { ausKind, deckt, Fenster, flussKamera, inKind, kameraCss, Stellung } from "../../lib/flussKamera";
import { SchriftenR04 } from "../r04/Look";
import { ARCHIVO, SafeZone, titelStil } from "../r05/Look";

const FPS = 30;
export const SILVESTER_STILTEST_DAUER = 186;
const A = (p: string) => staticFile(`assets/silvester/${p}`);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(t)));

// ---------- Takt: Wortzeiten Take B (assets/silvester/stimme/v2/take-b-woerter.json) × 30 ----------
export const T = {
  januar: 22, // 0,72
  googeln: 36, // 1,20
  ploetzlich: 47, // 1,56
  mehr: 74, // 2,45
  menschen: 79, // 2,64
  dasselbe: 93, // 3,09
  wort: 108, // 3,60
  diaet: 137, // 4,56
  druck: 148, // Finger drückt «Suchen» (4,93)
  forschende: 174, // 5,81: Stimme hier ausblenden
};

// ---------- Welt 1: Makro der Murmel (Bild 752 × 1344, «cover» auf 1080 × 1930) ----------
const MURMEL = { x: 523, y: 1017, r: 287 };
const FENSTER: Fenster = { x: MURMEL.x, y: MURMEL.y, w: 250 };
const FENSTER_H = (FENSTER.w * 16) / 9;

// ---------- Welt 2: Glaswelt ----------
const FELD = { x: 500, y: 520, w: 780, h: 124 };
const KNOPF = { x: FELD.x + FELD.w / 2 - 112, y: FELD.y, w: 196, h: 92 };
const PILLEN = [
  { x: 300, y: 770, d: 0 },
  { x: 720, y: 850, d: 3 },
  { x: 250, y: 985, d: 7 },
  { x: 690, y: 1080, d: 9 },
  { x: 330, y: 1220, d: 14 },
  { x: 740, y: 1300, d: 16 },
  { x: 470, y: 1420, d: 21 },
];
const WORT_Y = 1010;
const WAAGE = { x: 545, y: 1300, h: 620 };

// ---------- Kamera: eine Bahn, Welt 2 in Kind-Koordinaten ----------
const W2 = (st: Stellung) => ausKind(st, FENSTER);
const KAM = flussKamera(
  [
    { f: -20, s: 1.0, cx: 540, cy: 960 },
    { f: 30, s: 1.05, cx: 535, cy: 985 },
    { f: 44, s: 1.32, cx: MURMEL.x, cy: MURMEL.y - 10 },
    { f: 69, ...W2({ s: 1.0, cx: 540, cy: 960 }) },
    { f: 100, ...W2({ s: 1.02, cx: 538, cy: 975 }) },
    { f: 138, ...W2({ s: 1.03, cx: 540, cy: 970 }) },
    { f: 156, ...W2({ s: 1.07, cx: 548, cy: 990 }) },
    { f: SILVESTER_STILTEST_DAUER + 30, ...W2({ s: 1.11, cx: 552, cy: 1030 }) },
  ],
  SILVESTER_STILTEST_DAUER,
  { glaettung: 6, drift: 0.008 },
);
const F_W2 = (() => {
  for (let f = T.googeln; f < SILVESTER_STILTEST_DAUER; f++)
    if (deckt(KAM.bei(f), { x: FENSTER.x, y: FENSTER.y, w: FENSTER.w, h: FENSTER_H })) return f;
  throw new Error("Zoom-Through erreicht das Fenster nie");
})();

// ---------- Teile ----------
const Glanz: React.FC<{ f: number }> = ({ f }) => {
  // Lichtfleck wandert langsam durch das Bild (Glas lebt)
  const x = 30 + 40 * ((f / 120) % 1);
  return <AbsoluteFill style={{ background: `radial-gradient(28% 18% at ${x}% ${48 + 6 * Math.sin(f / 30)}%, rgba(255,214,160,.10), transparent 70%)`, mixBlendMode: "screen" }} />;
};

const Funken: React.FC<{ f: number; n?: number; seed?: number; bereich: { x: number; y: number; w: number; h: number } }> = ({ f, n = 14, seed = 1, bereich }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const z = (k: number) => {
        const v = Math.sin((i + 1) * 12.9898 * (seed + k) + 78.233) * 43758.5453;
        return v - Math.floor(v);
      };
      const t = ((f / (90 + z(1) * 80) + z(2)) % 1);
      const x = bereich.x + z(3) * bereich.w + Math.sin(f / 25 + i) * 10;
      const y = bereich.y + bereich.h * (1 - t);
      const r = 2 + z(4) * 4;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: "50%", background: "#ffd08a", opacity: Math.sin(Math.PI * t) * 0.8, filter: `blur(${z(5) > 0.6 ? 2 : 0.5}px)`, boxShadow: "0 0 10px rgba(255,190,110,.9)" }} />;
    })}
  </>
);

const Welt1: React.FC<{ f: number; mitKind: boolean }> = ({ f, mitKind }) => {
  // «1.» führt, «JANUAR» reagiert (ungleiche Verzögerung, kürzerer Weg)
  const ein1 = tw(f, 1, 13, 0, 1, kurve.land);
  const ein2 = tw(f, 5, 12, 0, 1, kurve.land);
  const raus = tw(f, T.googeln, 7, 0, 1, kurve.raus);
  const glasAus = tw(f, T.ploetzlich + 2, 10, 0, 1, kurve.fade);
  const sichtKind = tw(f, T.googeln - 4, 12, 0, 1, kurve.fade);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: -200, top: -200, width: 1480, height: 2320, background: "#06040f" }} />
      <Img src={A("look/c1c-makro-murmel.png")} style={{ position: "absolute", left: 0, top: -5, width: 1080, height: 1930 }} />
      <Glanz f={f} />
      <Funken f={f} bereich={{ x: 560, y: 80, w: 420, h: 520 }} />
      {/* In der Murmel: Welt 2 (erst als Spiegelung, dann Ziel der Fahrt) */}
      {mitKind && sichtKind > 0 && (
        <div style={{ position: "absolute", left: MURMEL.x - MURMEL.r, top: MURMEL.y - MURMEL.r, width: MURMEL.r * 2, height: MURMEL.r * 2, borderRadius: "50%", overflow: "hidden", opacity: sichtKind }}>
          <div style={{ position: "absolute", left: MURMEL.r - MURMEL.x, top: MURMEL.r - MURMEL.y, width: 1080, height: 1920 }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${FENSTER.x}px, ${FENSTER.y}px) scale(${FENSTER.w / 1080}) translate(-540px, -960px)` }}>
              <Welt2 f={f} />
            </div>
          </div>
          {/* Glas: Randabdunklung + Glanzlicht oben links */}
          <AbsoluteFill style={{ borderRadius: "50%", opacity: 1 - glasAus, background: "radial-gradient(circle at 50% 50%, transparent 62%, rgba(20,8,40,.55) 92%), radial-gradient(16% 9% at 36% 20%, rgba(255,255,255,.22), transparent 70%)" }} />
        </div>
      )}
      {/* Hook-Wort, Prägung */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 335, textAlign: "center", opacity: 1 - raus, filter: `blur(${raus * 12}px)`, transform: `translateY(${-raus * 40}px)` }}>
        <div style={{ ...titelStil(250, 8), opacity: clamp01(ein1 * 1.6), transform: `translateY(${(1 - ein1) * 60}px) scale(${1.12 - 0.12 * ein1})`, filter: `blur(${(1 - ein1) * 14}px)` }}>1.</div>
        <div style={{ ...titelStil(150, 7), marginTop: 6, opacity: clamp01(ein2 * 1.6), transform: `translateY(${(1 - ein2) * 36}px)`, filter: `blur(${(1 - ein2) * 10}px)` }}>Januar</div>
      </div>
    </AbsoluteFill>
  );
};

/** Hintergrund Welt 2: Glasröhre, zuerst dunkel und unscharf, auf «Suchen» leuchtet die Kurve von links nach rechts auf. */
const Roehre: React.FC<{ f: number }> = ({ f }) => {
  const p = tw(f, T.druck + 2, 14, -12, 112, kurve.whip);
  const nachher = tw(f, T.druck + 10, 14, 0, 1, kurve.fade);
  const bild = (stil: React.CSSProperties) => <Img src={A("look/c1-glasroehre.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1930, ...stil }} />;
  return (
    <>
      <div style={{ position: "absolute", left: -1400, top: -800, width: 3880, height: 3520, background: "radial-gradient(40% 40% at 50% 50%, #0d0822, #05030c 70%)" }} />
      {bild({ filter: `brightness(${0.42 + 0.1 * nachher}) blur(${5 - 3 * nachher}px) saturate(.85)` })}
      <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `linear-gradient(90deg, #000 ${p}%, transparent ${p + 12}%)`, maskImage: `linear-gradient(90deg, #000 ${p}%, transparent ${p + 12}%)` }}>
        {bild({ filter: "brightness(1.05)" })}
      </div>
      {/* Bildkante weich in den Grund (keine sichtbare Rechteckkante in der Murmel) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1930, boxShadow: "inset 0 0 90px 50px #06040f" }} />
    </>
  );
};

const Lupe: React.FC<{ g: number; farbe: string }> = ({ g, farbe }) => (
  <svg width={g} height={g} viewBox="0 0 24 24" style={{ flex: "none" }}>
    <circle cx="10" cy="10" r="6.5" fill="none" stroke={farbe} strokeWidth="2.4" />
    <path d="M15 15 L21 21" stroke={farbe} strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const Person: React.FC<{ g: number; ton: number }> = ({ g, ton }) => (
  <div style={{ width: g, height: g, borderRadius: "50%", background: `hsl(${250 + ton * 25}, 25%, ${32 + ton * 6}%)`, position: "relative", overflow: "hidden", flex: "none" }}>
    <div style={{ position: "absolute", left: g * 0.32, top: g * 0.18, width: g * 0.36, height: g * 0.36, borderRadius: "50%", background: "rgba(255,255,255,.75)" }} />
    <div style={{ position: "absolute", left: g * 0.16, top: g * 0.6, width: g * 0.68, height: g * 0.6, borderRadius: "50%", background: "rgba(255,255,255,.75)" }} />
  </div>
);

/** Verdecktes Wort: vier Punkte (gleiches Wort für alle), danach «Diät». */
const Eingabe: React.FC<{ f: number; groesse: number; zeichen: number; aufDiaet: boolean; caret: boolean }> = ({ f, groesse, zeichen, aufDiaet, caret }) => {
  const text = "Diät";
  const puls = 0.55 + 0.45 * Math.max(0, Math.sin((f - T.dasselbe) / 3.2)) * (f >= T.dasselbe && f < T.diaet ? 1 : 0);
  return (
    <div style={{ display: "flex", alignItems: "center", fontFamily: "Barlow", fontWeight: 700, fontSize: groesse, color: "#f4f0ff", letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
      {aufDiaet ? (
        <span>{text.slice(0, zeichen)}</span>
      ) : (
        <span style={{ display: "flex", gap: groesse * 0.22 }}>
          {[0, 1, 2, 3].map((i) => <span key={i} style={{ width: groesse * 0.26, height: groesse * 0.26, borderRadius: "50%", background: `rgba(244,240,255,${0.35 + 0.5 * puls})` }} />)}
        </span>
      )}
      {caret && <span style={{ marginLeft: 4, width: Math.max(2, groesse * 0.06), height: groesse * 0.95, background: "#cbb8ff", opacity: Math.floor(f / 8) % 2 === 0 ? 0.9 : 0 }} />}
    </div>
  );
};

const Welt2: React.FC<{ f: number }> = ({ f }) => {
  // Suchfeld: Anführer; tippt «Diät» kurz vor dem Wort
  const tipp = Math.max(0, Math.min(4, Math.floor((f - (T.diaet - 5)) / 2.2) + 1));
  const aufDiaet = f >= T.diaet - 5;
  // Finger: kommt von unten rechts, drückt (Squish 96 %, 3 Frames), federt zurück
  const fingerEin = tw(f, T.druck - 10, 9, 0, 1, kurve.land);
  const fingerRaus = tw(f, T.druck + 9, 6, 0, 1, kurve.raus);
  const druck = f >= T.druck && f < T.druck + 3 ? tw(f, T.druck, 3, 1, 0.94, kurve.whip) : tw(f, T.druck + 3, 7, 0.94, 1, kurve.land);
  const knopfDruck = f < T.druck ? 1 : druck;
  const aktiv = tw(f, T.druck, 4, 0, 1, kurve.fade);
  const ripple = f >= T.druck ? clamp01((f - T.druck) / 16) : -1;
  // Neon-Wort zündet (flackert 6 Frames), Waage schwebt (Float)
  const zuend = f < T.druck + 4 ? 0 : [0.2, 1, 0.35, 1, 0.7, 1][Math.min(5, f - (T.druck + 4))] ?? 1;
  const wortS = tw(f, T.druck + 4, 12, 1.05, 1, kurve.land);
  const fl = f - (T.druck + 7);
  const weg = fl < 0 ? 0 : fl < 18 ? 0.7 * expoOut(fl / 18) / expoOut(1) : 0.7 + 0.3 * expoOut((fl - 18) / 100);
  const dreh = fl < 0 ? 12 : 12 - 16 * expoOut(fl / 48);
  const idle = Math.sin(f / 23) * 2 + Math.sin(f / 37) * 1.2;
  const feldEin = tw(f, 0, 10, 0, 1, kurve.land);
  return (
    <AbsoluteFill>
      <Roehre f={f} />
      <Funken f={f} n={10} seed={3} bereich={{ x: 560, y: 560, w: 380, h: 300 }} />

      {/* Neon-Wort «DIÄT.» (eigene Schrift-Idee: Glasröhre zündet) */}
      {zuend > 0 && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: WORT_Y - 115, textAlign: "center", fontFamily: ARCHIVO, fontWeight: 900, fontStretch: "100%", fontSize: 205, lineHeight: 1, color: "rgba(214,196,255,.10)", WebkitTextStroke: "5px rgba(250,246,255,.95)", textShadow: "0 0 8px rgba(255,255,255,.9), 0 0 22px rgba(196,160,255,.9), 0 0 54px rgba(140,92,246,.8), 0 0 110px rgba(110,60,220,.6)", opacity: zuend, transform: `scale(${wortS})` }}>
          DIÄT.
        </div>
      )}

      {/* Viele kleine Suchfelder = viele Menschen, alle dasselbe Wort; fliegen nach dem Druck ins grosse Feld */}
      {PILLEN.map((p, i) => {
        const ein = tw(f, T.mehr - 6 + p.d, 12, 0, 1, kurve.land);
        if (ein <= 0) return null;
        const flug = tw(f, T.druck + 1 + [0, 1, 2, 3, 4, 5, 6][i], 7, 0, 1, kurve.whip);
        if (flug >= 1) return null;
        const x = p.x + (FELD.x - p.x) * flug, y = p.y + (FELD.y - p.y) * flug;
        const schweb = Math.sin(f / (19 + i * 3) + i) * 4;
        return (
          <div key={i} style={{ position: "absolute", left: x - 160, top: y - 36 + schweb, width: 320, height: 72, borderRadius: 36, display: "flex", alignItems: "center", gap: 16, padding: "0 20px", boxSizing: "border-box", background: "rgba(30,22,58,.62)", border: "1.5px solid rgba(230,220,255,.28)", boxShadow: "0 18px 40px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.16)", opacity: Math.min(1, ein * 1.5) * (1 - flug * 0.7), transform: `scale(${(0.7 + 0.3 * ein) * (1 - 0.6 * flug)})`, filter: `blur(${(1 - ein) * 8}px)` }}>
            <Person g={40} ton={i % 4} />
            <Eingabe f={f + i * 3} groesse={34} zeichen={4} aufDiaet={f >= T.diaet + [0, 2, 1, 3, 2, 4, 3][i]} caret={f < T.diaet} />
          </div>
        );
      })}

      {/* Waage: schwebt von rechts unten vor das Wort */}
      {fl >= 0 && (
        <div style={{ position: "absolute", left: WAAGE.x + (1 - weg) * 620 - (WAAGE.h * 0.754) / 2, top: WAAGE.y + (1 - weg) * 520 - WAAGE.h / 2 + idle, width: WAAGE.h * 0.754, height: WAAGE.h, transform: `rotate(${dreh + Math.sin(f / 41) * 0.3}deg)` }}>
          <Img src={A("objekte/waage.png")} style={{ width: "100%", height: "100%", filter: "drop-shadow(0 26px 50px rgba(0,0,0,.55))" }} />
        </div>
      )}

      {/* Suchfeld (Anführer) */}
      <div style={{ position: "absolute", left: FELD.x - FELD.w / 2, top: FELD.y - FELD.h / 2, width: FELD.w, height: FELD.h, borderRadius: FELD.h / 2, background: "rgba(24,16,52,.72)", border: `2px solid rgba(232,222,255,${0.35 + 0.35 * aktiv})`, boxShadow: `0 30px 70px rgba(0,0,0,.55), 0 0 ${60 * aktiv}px rgba(150,110,255,${0.45 * aktiv}), inset 0 1px 0 rgba(255,255,255,.2)`, display: "flex", alignItems: "center", gap: 22, padding: "0 34px", boxSizing: "border-box", opacity: feldEin, transform: `translateY(${(1 - feldEin) * 30}px)` }}>
        <Lupe g={52} farbe="rgba(236,228,255,.85)" />
        <Eingabe f={f} groesse={58} zeichen={tipp} aufDiaet={aufDiaet} caret={f < T.druck} />
      </div>
      {/* Knopf «Suchen» */}
      <div style={{ position: "absolute", left: KNOPF.x - KNOPF.w / 2, top: KNOPF.y - KNOPF.h / 2, width: KNOPF.w, height: KNOPF.h, borderRadius: KNOPF.h / 2, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Barlow", fontWeight: 700, fontSize: 36, color: aktiv > 0.5 ? "#140c30" : "#f4f0ff", background: `rgba(${Math.round(120 + 122 * aktiv)},${Math.round(92 + 140 * aktiv)},${Math.round(230 + 25 * aktiv)},${0.55 + 0.45 * aktiv})`, transform: `scale(${knopfDruck})`, opacity: feldEin, boxShadow: `0 0 ${30 * aktiv}px rgba(200,180,255,.6)` }}>
        Suchen
      </div>
      {/* Ripple + Finger (Touch-Kreis) */}
      {ripple >= 0 && ripple < 1 && (
        <div style={{ position: "absolute", left: KNOPF.x - (14 + 120 * expoOut(ripple)), top: KNOPF.y - (14 + 120 * expoOut(ripple)), width: 2 * (14 + 120 * expoOut(ripple)), height: 2 * (14 + 120 * expoOut(ripple)), borderRadius: "50%", border: `3px solid rgba(240,232,255,${0.7 * (1 - ripple)})` }} />
      )}
      {fingerEin > 0 && fingerRaus < 1 && (
        <div style={{ position: "absolute", left: KNOPF.x + 10 + (1 - fingerEin) * 140 + fingerRaus * 90 - 34, top: KNOPF.y + 12 + (1 - fingerEin) * 220 + fingerRaus * 140 - 34, width: 68, height: 68, borderRadius: "50%", background: "rgba(255,255,255,.28)", border: "2.5px solid rgba(255,255,255,.85)", boxShadow: "0 10px 26px rgba(0,0,0,.4)", transform: `scale(${f >= T.druck && f < T.druck + 6 ? 0.86 : 1})`, opacity: fingerEin * (1 - fingerRaus) }} />
      )}
    </AbsoluteFill>
  );
};

const Welt: React.FC<{ f: number }> = ({ f }) => {
  const st = KAM.bei(f);
  if (f < F_W2) return <AbsoluteFill style={{ transformOrigin: "0 0", transform: kameraCss(st) }}><Welt1 f={f} mitKind /></AbsoluteFill>;
  return <AbsoluteFill style={{ transformOrigin: "0 0", transform: kameraCss(inKind(st, FENSTER)) }}><Welt2 f={f} /></AbsoluteFill>;
};

export const SilvesterStiltest: React.FC<{ rahmen?: boolean }> = ({ rahmen = false }) => {
  const f = useCurrentFrame();
  const stimmeVol = (x: number) => interpolate(x, [T.forschende - 4, T.forschende - 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#05030c", overflow: "hidden" }}>
      <Schriften />
      <SchriftenR04 />
      <Bewegungsunschaerfe f={f} tempo={f === F_W2 ? 0 : KAM.tempo(f)} render={(x) => <Welt f={f < F_W2 ? Math.min(F_W2 - 0.001, x) : Math.max(F_W2, x)} />} />
      <Filmlook vignette={0.38} />
      {rahmen && <SafeZone />}

      <Audio src={A("stimme/v2/take-b.mp3")} volume={stimmeVol} />
      <Ton nr="swish-03" bei={3} vor={2} vol={0.16} />
      <Ton nr="whoosh-01" bei={F_W2 - 4} vol={0.32} />
      <Ton nr="papier-02" bei={T.mehr - 2} vol={0.18} />
      <Ton nr="tippen-01" bei={T.diaet - 5} ab={3.05} max={0.38} vol={0.32} />
      <Ton nr="klick-03" bei={T.druck} ab={0.17} max={0.3} vol={0.45} />
      <Ton nr="swish-04" bei={T.druck + 6} vor={2} vol={0.2} />
    </AbsoluteFill>
  );
};
