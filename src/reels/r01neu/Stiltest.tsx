// Stiltest Reel 01 neu «Der graue Pin»: Stimme Take B 4,20–9,55 s.
// «…deine Konkurrenz» (M02-Stapel) → «Du?» (Pin taucht auf) → «Irgendwo auf Seite zwei» (Seite 1 fällt herab,
// stösst den Pin runter, er fällt, prallt, schaukelt aus) → «Da klickt fast niemand» (oben Klicks, unten Stille).
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { cursorPosition, CursorPunkt } from "../../components/Cursor";
import { Filmlook } from "../../kamera/welt";
import { Ton } from "../../lib/kamera";
import { FlussKamera, flussKamera, kameraCss, Wegpunkt } from "../../lib/flussKamera";
import { M01Kartenflug } from "../../motion/M01Kartenflug";
import { M02Typo } from "../../motion/M02Typo";
import { SchriftenR04 } from "../r04/Look";
import { GrosserPin, kopf, pin, PinSchatten, zeile } from "./Pin";

const FPS = 30;
export const STIMME_AB = 4.2; // Sekunde in Take B, auf der der Stiltest beginnt
export const R01NEU_STILTEST_DAUER = 160;
const W = 1080;
const H = 1920;
const KANTE = H / 2;

// Takt (Frames im Stiltest) aus den Wortzeiten Take B: Frame = (t − 4,20) · 30
export const T = {
  stapel: 9, // M02 startet, «Konkurrenz» 4,56 s
  du: 42, // «Du?» 5,61 s (= Ende M02-Stapel, harter Schnitt)
  seite1: 64, // «Irgendwo» 6,32 s: Seite 1 fällt herab
  seite2Text: 80, // «Seite» 6,92 s
  treffer: 108, // «Da klickt» 8,00 s
  klick1: 121,
  klick2: 139, // «niemand» 8,64 s
};

const glatt = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const easeOutExpo = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));

// ---------- Seite 1 fällt (wie M02: 7 Frames, langsam-schnell-langsam) ----------
const kanteBei = (f: number) => KANTE * easeInOut(Math.min(1, Math.max(0, (f - T.seite1) / 7)));

// ---------- Pin-Physik ----------
export const PIN_H = 250;
const PIN_W = (PIN_H * 40) / 54;
const L = PIN_H * 0.55; // Schwerpunkt ab Spitze
const START = { x: 720, y: 1060 }; // Spitze, solange der Pin schwebt
const BODEN = 1650;
const RUHE_Y = BODEN - PIN_W / 2; // Schwerpunkt, wenn er liegt
const schwanken = (f: number) => 3 * Math.sin((f - T.du) / 5.5) * glatt(T.du + 4, T.du + 10, f);

type Pose = { x: number; y: number; rot: number; hoehe: number };
export type Physik = { posen: Pose[]; treffer: number; landung: number; aufprall2: number };

export const simuliere = (): Physik => {
  // Treffer: Unterkante von Seite 1 erreicht den Kopf des Pins
  let treffer = T.seite1;
  while (kanteBei(treffer) < START.y - PIN_H + 10) treffer += 0.05;
  const posen: Pose[] = [];
  const g = 5200;
  const dt = 1 / 240;
  const th0 = (schwanken(treffer) * Math.PI) / 180;
  let th = th0;
  let x = START.x + L * Math.sin(th);
  let y = START.y - L * Math.cos(th);
  let vx = -170;
  let vy = 380;
  let om = -4.3;
  let amBoden = false;
  let landung = -1;
  let aufprall2 = -1;
  let t = treffer / FPS;
  const ziel = -Math.PI / 2 + 0.035;
  for (let f = 0; f < R01NEU_STILTEST_DAUER + 90; f++) {
    if (f < treffer) {
      const r = schwanken(f);
      posen.push({ x: START.x, y: START.y, rot: r, hoehe: 0 });
      continue;
    }
    while (t < f / FPS) {
      if (!amBoden) {
        vy += g * dt;
        x += vx * dt;
        y += vy * dt;
        th += om * dt;
        if (y >= RUHE_Y && vy > 0) {
          y = RUHE_Y;
          if (landung < 0) landung = t * FPS;
          else if (aufprall2 < 0) aufprall2 = t * FPS;
          if (vy > 260) {
            vy = -0.3 * vy;
            vx *= 0.6;
            om *= 0.45;
          } else {
            vy = 0;
            amBoden = true;
          }
        }
      } else {
        vx *= Math.exp(-5.5 * dt);
        x += vx * dt;
        // schaukelt um die Liegelage aus (Tropfenform rollt nicht wie ein Rad)
        const a = -160 * (th - ziel) - 7 * om;
        om += a * dt;
        th += om * dt;
      }
      // auch in der Luft zieht die Liegelage nach dem ersten Aufprall leicht an
      if (landung >= 0 && !amBoden) om += (-60 * (th - ziel) - 2 * om) * dt;
      t += dt;
    }
    const tipX = x - L * Math.sin(th);
    const tipY = y + L * Math.cos(th);
    posen.push({ x: tipX, y: tipY, rot: (th * 180) / Math.PI, hoehe: Math.max(0, RUHE_Y - y) });
  }
  return { posen, treffer, landung, aufprall2 };
};

// ---------- Teile ----------
const Treffer: React.FC<{ y: number; stern: string; ein: number; aktiv: number }> = ({ y, stern, ein, aktiv }) => (
  <div
    style={{
      position: "absolute",
      left: 120,
      top: y,
      width: 840,
      height: 108,
      borderRadius: 24,
      opacity: ein,
      transform: `translateX(${(1 - ein) * 70}px)`,
      filter: `blur(${(1 - ein) * 8}px)`,
      background: `rgba(246,245,252,${0.07 + 0.09 * aktiv})`,
      border: "1.5px solid rgba(246,245,252,.22)",
      boxShadow: `0 0 ${50 * aktiv}px rgba(90,59,196,${0.65 * aktiv}), inset 0 1px 0 rgba(255,255,255,.18)`,
    }}
  >
    <div style={{ position: "absolute", left: 30, top: 26, width: 380, height: 18, borderRadius: 9, background: "rgba(246,245,252,.55)" }} />
    <div style={{ position: "absolute", left: 30, top: 62, width: 260, height: 14, borderRadius: 7, background: "rgba(246,245,252,.22)" }} />
    <div style={{ position: "absolute", right: 30, top: 32, fontFamily: "Archivo R04", fontWeight: 700, fontSize: 34, color: pin.hell }}>
      <span style={{ color: pin.gold }}>★</span> {stern}
    </div>
  </div>
);

const ZEIGER: CursorPunkt[] = [
  { f: 110, x: 1120, y: 900 },
  { f: T.klick1 - 1, x: 780, y: 440 },
  { f: T.klick1 + 6, x: 780, y: 440, klick: true },
  { f: T.klick2 - 1, x: 690, y: 572 },
  { f: T.klick2 + 6, x: 690, y: 572, klick: true },
  { f: 175, x: 740, y: 640 },
];

const Zeiger: React.FC<{ f: number }> = ({ f }) => {
  if (f < 110) return null;
  const p = cursorPosition(f, ZEIGER);
  const klicks = [T.klick1, T.klick2];
  const druck = klicks.some((k) => f >= k && f < k + 4) ? 0.86 : 1;
  return (
    <>
      {klicks.map((k) => {
        const d = f - k;
        if (d < 0 || d > 16) return null;
        const r = 12 + 60 * easeOutExpo(d / 16);
        return <div key={k} style={{ position: "absolute", left: (k === T.klick1 ? 780 : 690) - r, top: (k === T.klick1 ? 440 : 572) - r, width: 2 * r, height: 2 * r, borderRadius: "50%", border: `3px solid rgba(246,245,252,${0.6 * (1 - d / 16)})` }} />;
      })}
      <svg width="54" height="72" viewBox="0 0 18 24" style={{ position: "absolute", left: p.x - 4, top: p.y - 2, transform: `scale(${druck})`, transformOrigin: "4px 2px", filter: "drop-shadow(0 8px 12px rgba(0,0,0,.55))" }}>
        <path d="M1 1 L1 19 L6 14.5 L9.5 22 L12.5 20.6 L9 13.4 L16 13.4 Z" fill="#fff" stroke={pin.nacht} strokeWidth="1.2" />
      </svg>
    </>
  );
};

export const SEITEN_WEGE: Wegpunkt[] = [
    { f: T.du, s: 1, cx: 540, cy: 960 },
    { f: 66, s: 1.03, cx: 565, cy: 990 },
    { f: 96, s: 1.07, cx: 560, cy: 1110 },
    { f: 124, s: 1.06, cx: 560, cy: 930 },
    { f: R01NEU_STILTEST_DAUER, s: 1.08, cx: 550, cy: 900 },
];
const KAMERA = flussKamera(SEITEN_WEGE, R01NEU_STILTEST_DAUER, { glaettung: 8, drift: 0.01 });

export const Seiten: React.FC<{ f: number; physik: Physik; kamera?: FlussKamera; textAus?: number }> = ({ f, physik, kamera = KAMERA, textAus = 9999 }) => {
  const kante = kanteBei(f);
  const pose = physik.posen[Math.min(physik.posen.length - 1, Math.max(0, f))];
  const auf = spring({ frame: f - T.du, fps: FPS, config: { damping: 9, stiffness: 190, mass: 0.7 } });
  const titelRaus = glatt(T.treffer - 2, T.treffer + 5, f); // Ausgang schneller als Eingang
  const ein = (i: number) => easeOutExpo(Math.min(1, Math.max(0, (f - T.treffer - 2 - i * 4) / 14)));
  const s2 = "Seite 2";
  const s2Zeichen = Math.max(0, Math.min(s2.length, Math.floor((f - T.seite2Text) / 1.4)));
  const aktiv = (k: number) => (f >= k ? Math.exp(-(f - k) / 18) : 0);
  const fallDu = glatt(physik.treffer, physik.treffer + 4, f);
  return (
    <AbsoluteFill style={{ transform: kameraCss(kamera.bei(f)), transformOrigin: "0 0" }}>
      {/* Seite 2: heller Grund, lebt leicht (wandernder Lichtfleck + Korn), grösser als das Bild */}
      <div style={{ position: "absolute", left: -300, top: -300, width: W + 600, height: H + 600, background: pin.hell }} />
      <div style={{ position: "absolute", left: -300, top: -300, width: W + 600, height: H + 600, background: `radial-gradient(40% 30% at ${45 + 6 * Math.sin(f / 40)}% ${62 + 4 * Math.cos(f / 55)}%, rgba(255,255,255,.7), transparent 70%), radial-gradient(90% 60% at 50% 100%, rgba(59,30,140,.06), transparent 70%)` }} />
      <svg width={W + 600} height={H + 600} style={{ position: "absolute", left: -300, top: -300, opacity: 0.06, mixBlendMode: "multiply" }}>
        <filter id="st-korn"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={(f % 6) + 1} /></filter>
        <rect width="100%" height="100%" filter="url(#st-korn)" />
      </svg>

      {/* «Seite 2» wird geschrieben (ruhig, kein Effekt) */}
      {s2Zeichen > 0 && (
        <div style={{ position: "absolute", left: 0, width: W, top: 1160, textAlign: "center", ...kopf(120, 0, "hell"), opacity: 1 - glatt(textAus, textAus + 8, f) }}>
          {s2.slice(0, s2Zeichen)}
          <span style={{ opacity: s2Zeichen < s2.length || Math.floor(f / 8) % 2 === 0 ? 0.6 : 0 }}>|</span>
        </div>
      )}

      {/* Pin: Schatten am Boden, sobald er fällt; vorher kleiner Schatten unter der Spitze */}
      {f >= T.du && (
        <>
          {f >= physik.treffer ? (
            <div style={{ position: "absolute", left: pose.x + Math.sin((pose.rot * Math.PI) / 180) * L * 0.8, top: BODEN - 6, opacity: glatt(physik.treffer, physik.treffer + 6, f) }}>
              <PinSchatten breite={220} hoehe={pose.hoehe} />
            </div>
          ) : (
            <div style={{ position: "absolute", left: START.x, top: START.y + 4, transform: `scale(${auf})` }}>
              <PinSchatten breite={90} />
            </div>
          )}
          <div style={{ position: "absolute", left: pose.x, top: pose.y, transform: `scale(${f < physik.treffer ? auf : 1})`, transformOrigin: "0 0" }}>
            <GrosserPin h={PIN_H} drehung={pose.rot} aufHell />
            <div style={{ position: "absolute", left: 120, top: -228, opacity: (1 - fallDu) * glatt(T.du + 3, T.du + 9, f), transform: `translateY(${fallDu * 20}px)`, padding: "8px 18px", borderRadius: 18, border: "2px dashed rgba(7,10,36,.35)", ...zeile(40, "hell"), letterSpacing: "0.04em" }}>
              Du?
            </div>
          </div>
        </>
      )}

      {/* Seite 1: dunkle Fläche fällt von oben bis zur Mitte */}
      {kante > 0 && (
        <div style={{ position: "absolute", left: -300, top: -300, width: W + 600, height: kante + 300, background: pin.nacht, overflow: "hidden", boxShadow: "0 18px 50px rgba(7,10,36,.35)" }}>
          <AbsoluteFill style={{ background: `radial-gradient(40% 30% at ${55 + 5 * Math.sin(f / 45)}% 40%, rgba(59,30,140,.45), transparent 70%)` }} />
          <div style={{ position: "absolute", left: 300, width: W, top: 300 + kante - H * 0.15 - 85, textAlign: "center", ...kopf(170, 8), opacity: 1 - titelRaus, transform: `scale(${1 - 0.05 * titelRaus})`, filter: `blur(${titelRaus * 10}px)` }}>
            Seite 1
          </div>
          <div style={{ position: "absolute", left: 300, top: 300, width: W, height: kante }}>
            <div style={{ position: "absolute", left: 122, top: 300, ...zeile(32), opacity: ein(0), transform: `translateY(${(1 - ein(0)) * 16}px)` }}>Seite 1</div>
            <Treffer y={380} stern="4,9" ein={ein(0)} aktiv={aktiv(T.klick1)} />
            <Treffer y={512} stern="4,8" ein={ein(1)} aktiv={aktiv(T.klick2)} />
            <Treffer y={644} stern="4,7" ein={ein(2)} aktiv={0} />
            <Zeiger f={f} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const R01NeuStiltest: React.FC = () => {
  const f = useCurrentFrame();
  const physik = useMemo(simuliere, []);
  return (
    <AbsoluteFill style={{ background: pin.nacht, overflow: "hidden" }}>
      <Schriften />
      <SchriftenR04 />
      {f < T.stapel ? (
        <M01Kartenflug bild={80 + f} />
      ) : f < T.du ? (
        <M02Typo bild={f - T.stapel} />
      ) : (
        <Seiten f={f} physik={physik} />
      )}
      <AbsoluteFill style={{ background: `radial-gradient(85% 65% at 50% 50%, transparent 60%, rgba(7,10,36,${f < T.du ? 0.22 : 0.1}))`, pointerEvents: "none" }} />
      <Filmlook vignette={f < T.du ? 0.42 : 0.16} />

      {/* Ton: Stimme Take B + wenige natürliche Geräusche */}
      <Audio src={staticFile("assets/r01neu/stimme/take-b.mp3")} startFrom={Math.round(STIMME_AB * FPS)} />
      <Ton nr="swish-06" bei={T.stapel} vor={2} vol={0.3} />
      <Ton nr="klick-04" bei={T.du + 2} vol={0.35} />
      <Ton nr="papier-05" bei={T.seite1 + 7} vol={0.55} />
      <Ton nr="swish-03" bei={Math.round(physik.treffer) + 4} vol={0.22} />
      <Ton nr="schlag-07" bei={Math.round(physik.landung)} vol={0.45} />
      {physik.aufprall2 > 0 && <Ton nr="schlag-07" bei={Math.round(physik.aufprall2)} vol={0.14} />}
      <Ton nr="papier-01" bei={Math.round(physik.landung) + 6} vol={0.22} max={0.7} />
      <Ton nr="klick-03" bei={T.klick1} ab={0.17} max={0.3} vol={0.5} />
      <Ton nr="klick-03" bei={T.klick2} ab={0.17} max={0.3} vol={0.5} />
    </AbsoluteFill>
  );
};
