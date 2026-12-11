// Stiltest Reel 2 «Vier Schichten»: Stimme Take B (mit Pause) 0,0–8,5 s.
// «Jede gute Website hat vier Schichten» (Bogen fächert auf, Ref. B) → «Die wichtigste … siehst du NIE» (Bogen dreht,
// Glaskarte kommt nach vorn, NIE wird sichtbar) → «Eins: die Marke» (Bogen schliesst sich zum Stapel, Ref. A)
// → «Zwei Farben, zwei Schriften» (Logo-Kachel dreht auf die Kante und kommt als Farbkarten-Fächer zurück, Ref. D).
import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { Ton } from "../../lib/kamera";
import { flussKamera, kameraCss, Wegpunkt } from "../../lib/flussKamera";
import { SchriftenR04 } from "../r04/Look";
import { GlasGlanz, GymSeite, KartenArt, Knopf3D, LogoKachel, mono, r02, Welt, wortDunkel, wortHell, zeile } from "./Look";

const FPS = 30;
export const R02_STILTEST_DAUER = 255;

// Takt aus den Wortzeiten Take B (Frame = s · 30)
const T = {
  vier: 43, // «vier» 1,44
  hookAus: 74, // Ende «Schichten.» 2,48
  wichtigste: 76, // «Die wichtigste» 2,52
  dreh: 104, // «…» 3,60 → Bogen dreht die Glaskarte nach vorn
  nie: 125, // «NIE» 4,16
  schliessen: 138, // Bogen schliesst sich zum Stapel
  eins: 149, // «Eins» 4,96
  marke: 175, // «Marke» 5,84
  flip: 193, // Kachel dreht auf die Kante
  farben: 199, // «Zwei Farben» 6,64
  schriften: 224, // «zwei Schriften» 7,48
};

const klemm = (x: number) => Math.min(1, Math.max(0, x));
const p = (f: number, a: number, d: number) => klemm((f - a) / d);
const heavy = (t: number) => 1 - Math.pow(1 - t, 3); // ease-out cubic (Land/Heavy)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeIn = (t: number) => t * t * t;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- Karten-Posen: Bogen (Ref. B) und Stapel (Ref. A) ----------
type Pose = { cx: number; cy: number; w: number; h: number; rot: number; ry: number };
const ARTEN: KartenArt[] = ["violett", "papier", "tinte", "glas"];
const BOGEN = { px: -420, py: 1280, r: 1000, w: 720, h: 450 };

const bogenDreh = (f: number) => -3 * p(f, 0, T.dreh) - 19 * inOut(p(f, T.dreh, 24));
const bogenPose = (i: number, f: number): Pose => {
  // Auffächern: am Anfang liegen alle auf dem Winkel der zweiten Karte, gestaffelt 3 Frames
  const fach = heavy(p(f, 2 + i * 3, 26));
  const winkel = mix(-8.6, -23.6 + i * 14.3, fach) + bogenDreh(f);
  const a = (winkel * Math.PI) / 180;
  return { cx: BOGEN.px + BOGEN.r * Math.cos(a), cy: BOGEN.py + BOGEN.r * Math.sin(a), w: BOGEN.w, h: BOGEN.h, rot: winkel * 0.5 + 4, ry: -14 };
};
const stapelPose = (i: number): Pose => {
  const s = 1 - i * 0.06;
  return { cx: 540, cy: 1050 - 70 * i, w: 900 * s, h: 900, rot: 0, ry: 0 };
};
const pose = (i: number, f: number): Pose => {
  const b = bogenPose(i, f);
  // Schliessen: hinterste zuerst, je 3 Frames versetzt, 30 Frames Heavy
  const t = inOut(p(f, T.schliessen + (3 - i) * 3, 30));
  if (t <= 0) return b;
  const s = stapelPose(i);
  return { cx: mix(b.cx, s.cx, t), cy: mix(b.cy, s.cy, t), w: mix(b.w, s.w, t), h: mix(b.h, s.h, t), rot: mix(b.rot, s.rot, t), ry: mix(b.ry, s.ry, t) };
};

// ---------- Inhalte ----------
const VierInhalt: React.FC<{ f: number }> = ({ f }) => {
  const weg = inOut(p(f, T.schliessen, 18));
  return (
    <>
      <div style={{ position: "absolute", right: 40, top: 10, ...wortDunkel(330, 8), opacity: 1 - weg, transform: `scale(${1 - 0.3 * weg})`, transformOrigin: "100% 0" }}>4</div>
      <div style={{ position: "absolute", left: 40, bottom: 40, ...mono(26, "#fff"), opacity: 1 - weg }}>01 MARKE</div>
    </>
  );
};

const MarkeInhalt: React.FC<{ f: number }> = ({ f }) => {
  const eins = p(f, T.eins, 8);
  const stempel = spring({ frame: f - T.marke, fps: FPS, config: { damping: 11, stiffness: 180, mass: 0.7 } });
  const kachelEin = spring({ frame: f - (T.eins + 10), fps: FPS, config: { damping: 13, stiffness: 120 } });
  // Flip-Morph: Kachel dreht in 6 Frames auf die Kante (ease-in), Fächer dreht in 8 Frames zurück (ease-out)
  const hin = easeIn(p(f, T.flip, T.farben - T.flip));
  const zurueck = heavy(p(f, T.farben, 8));
  const nachFlip = f >= T.farben;
  const faecher = spring({ frame: f - (T.farben + 4), fps: FPS, config: { damping: 12, stiffness: 140, mass: 0.9 } });
  const aa = spring({ frame: f - T.schriften, fps: FPS, config: { damping: 14, stiffness: 150 } });
  const farbKarten = [
    { c: r02.tinte, t: "60 %", r: -14, x: -150 },
    { c: "#F6F5FC", t: "30 %", r: -3, x: 0 },
    { c: "#8A62F2", t: "10 %", r: 9, x: 150 },
  ];
  return (
    <>
      <div style={{ position: "absolute", left: 56, top: 50, ...zeile(46, "rgba(255,255,255,.85)"), opacity: eins, transform: `translateY(${(1 - eins) * 16}px)` }}>Eins: die</div>
      <div style={{ position: "absolute", left: 50, top: 110, ...wortDunkel(150, 8), opacity: klemm(stempel * 3), transform: `scale(${mix(1.25, 1, stempel)})`, transformOrigin: "0 50%", filter: `blur(${Math.max(0, (1 - stempel) * 8)}px)` }}>Marke.</div>
      <div style={{ position: "absolute", left: 56, top: 270, ...zeile(40, "rgba(255,255,255,.9)"), opacity: p(f, T.farben, 6) }}>
        Zwei Farben,<span style={{ opacity: p(f, T.schriften, 6) }}> zwei Schriften,</span>
      </div>
      {/* Bühne für das grosse Objekt */}
      <div style={{ position: "absolute", left: 0, top: 360, width: 900, height: 500, perspective: 1400 }}>
        {!nachFlip && (
          <div style={{ position: "absolute", left: 300, top: 70, transform: `rotateY(${90 * hin}deg) scale(${0.6 + 0.4 * kachelEin})`, opacity: klemm(kachelEin * 2) }}>
            <LogoKachel s={1} />
          </div>
        )}
        {nachFlip && (
          <div style={{ position: "absolute", left: 340, top: 60, width: 220, height: 300, transform: `rotateY(${-90 * (1 - zurueck)}deg)` }}>
            {farbKarten.map((k, j) => (
              <div key={k.t} style={{
                position: "absolute", left: 0, top: 0, width: 220, height: 300, borderRadius: 22, background: k.c,
                transform: `translateX(${k.x * faecher - (aa * 120)}px) translateY(${(1 - faecher) * -8 * j}px) rotate(${k.r * faecher}deg)`,
                boxShadow: "0 24px 40px rgba(20,10,60,.4)", padding: 22, ...wortHell(56, 0), color: k.c === "#F6F5FC" ? r02.tinte : "#fff", textShadow: "none", zIndex: j,
              }}>{k.t}</div>
            ))}
          </div>
        )}
        {/* zwei Schriften kommen von rechts dazu */}
        {[{ y: 70, s: { ...wortHell(80, 0), textTransform: "none" as const, textShadow: "none" } }, { y: 230, s: { fontFamily: "Instrument Serif", fontStyle: "italic" as const, fontSize: 92, color: r02.violett } }].map((a, j) => (
          <div key={j} style={{
            position: "absolute", left: 640, top: a.y, width: 220, height: 140, borderRadius: 22, background: "#fff", padding: "14px 24px",
            boxShadow: "0 24px 40px rgba(20,10,60,.4)", transform: `translateX(${(1 - spring({ frame: f - T.schriften - j * 4, fps: FPS, config: { damping: 14, stiffness: 150 } })) * 500}px) rotate(${j ? 4 : -3}deg)`, ...a.s,
          }}>Aa</div>
        ))}
      </div>
    </>
  );
};

const NieInhalt: React.FC<{ f: number }> = ({ f }) => {
  const t = heavy(p(f, T.nie - 4, 12));
  const weg = p(f, T.schliessen, 10);
  return (
    <div style={{ position: "absolute", left: 60, top: 90, ...wortHell(260, 0), color: `rgba(255,255,255,${0.6 * t * (1 - weg)})`, textShadow: `0 0 2px rgba(255,255,255,${0.9 * t * (1 - weg)}), 0 2px 0 rgba(20,18,58,${0.14 * t * (1 - weg)})`, filter: `blur(${(1 - t) * 10}px)` }}>NIE</div>
  );
};

const KartenInhalt: React.FC<{ i: number; f: number; pose: Pose }> = ({ i, f, pose: ps }) => {
  const imStapel = p(f, T.schliessen + 10, 20);
  if (i === 0) return <><VierInhalt f={f} />{f >= T.eins - 2 && <MarkeInhalt f={f} />}</>;
  if (i === 1) return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - imStapel }}><GymSeite w={ps.w} h={ps.h * 1.6} /></div>
      <div style={{ position: "absolute", left: 36, top: 14, ...wortHell(40, 2), opacity: imStapel }}>Struktur</div>
      <div style={{ position: "absolute", left: 40, bottom: 30, ...mono(26), opacity: 1 - imStapel }}>02 STRUKTUR</div>
    </>
  );
  if (i === 2) return (
    <>
      <div style={{ position: "absolute", left: 160, top: 170, opacity: 1 - imStapel }}><Knopf3D w={400} text="Probetraining buchen" /></div>
      <div style={{ position: "absolute", left: 36, top: 14, ...wortDunkel(40, 2), opacity: imStapel }}>Handlung</div>
      <div style={{ position: "absolute", left: 40, bottom: 30, ...mono(26, "#fff"), opacity: 1 - imStapel }}>03 HANDLUNG</div>
    </>
  );
  return (
    <>
      <NieInhalt f={f} />
      <div style={{ position: "absolute", left: 36, top: 16, ...mono(26), opacity: 0.55 * imStapel }}>04 · ???</div>
    </>
  );
};

const Karte3D: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const ps = pose(i, f);
  const art = ARTEN[i];
  // Idle: langsames Atmen (Summe zweier Sinus), vor dem Schliessen ausgeblendet
  const idle = (1 - p(f, T.schliessen - 6, 6)) * (Math.sin(f / 23 + i) * 4 + Math.sin(f / 37 + i * 2) * 2);
  return (
    <div style={{
      position: "absolute", left: ps.cx - ps.w / 2, top: ps.cy - ps.h / 2 + idle, width: ps.w, height: ps.h, borderRadius: 34, overflow: "hidden",
      transform: `rotate(${ps.rot}deg) rotateY(${ps.ry}deg)`,
      boxShadow: art === "glas" ? "0 30px 60px rgba(40,42,60,.14), inset 0 0 0 2px rgba(255,255,255,.85), inset 0 2px 0 #fff" : "0 40px 70px rgba(40,42,60,.30), 0 8px 18px rgba(40,42,60,.18), inset 0 2px 0 rgba(255,255,255,.25)",
      background: {
        violett: `linear-gradient(160deg, #7B50E6 0%, ${r02.violett} 45%, ${r02.violettTief} 100%)`,
        papier: `linear-gradient(160deg, #FFFFFF 0%, ${r02.papier} 60%, #E9E7F4 100%)`,
        tinte: `linear-gradient(160deg, #24204F 0%, ${r02.tinte} 55%, #0B0A24 100%)`,
        glas: "linear-gradient(135deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,.10) 38%, rgba(255,255,255,.04) 60%, rgba(255,255,255,.30) 100%)",
      }[art],
      backdropFilter: art === "glas" ? "blur(5px) saturate(1.2)" : undefined,
    }}>
      {art === "glas" && <GlasGlanz pos={0.15 + 0.5 * p(f, 90, 60)} />}
      <KartenInhalt i={i} f={f} pose={ps} />
    </div>
  );
};

// ---------- Kamera K06 ----------
const WEGE: Wegpunkt[] = [
  { f: 0, s: 1.0, cx: 540, cy: 960 },
  { f: 70, s: 1.02, cx: 545, cy: 975 },
  { f: 128, s: 1.08, cx: 580, cy: 1225 },
  { f: 160, s: 1.0, cx: 540, cy: 990 },
  { f: 190, s: 1.05, cx: 540, cy: 1010 },
  { f: 240, s: 1.11, cx: 540, cy: 1040 },
  { f: 255, s: 1.12, cx: 540, cy: 1045 },
];
const KAMERA = flussKamera(WEGE, R02_STILTEST_DAUER, { glaettung: 9, drift: 0.008 });

// ---------- Überschriften (Bildschirm-Ebene, ausserhalb der Kamera) ----------
const Kopf: React.FC<{ f: number }> = ({ f }) => {
  const aus1 = inOut(p(f, T.hookAus, 8));
  const woerter = ["Die", "wichtigste", "siehst", "du"];
  const zeiten = [T.wichtigste, T.wichtigste + 3, 110, 120];
  const aus2 = inOut(p(f, T.schliessen, 10));
  return (
    <>
      <div style={{ position: "absolute", top: 300, left: 95, width: 805, opacity: 1 - aus1, transform: `translateY(${-30 * aus1}px)`, filter: `blur(${aus1 * 10}px)` }}>
        <div style={zeile(54)}>Jede gute Website hat</div>
        <div style={{ ...wortHell(112, 7), marginTop: 6, transform: `scale(${1 + 0.04 * Math.max(0, 1 - Math.abs(f - T.vier) / 6)})`, transformOrigin: "0 50%" }}>vier Schichten.</div>
      </div>
      <div style={{ position: "absolute", top: 300, left: 95, width: 805, opacity: 1 - aus2, filter: `blur(${aus2 * 10}px)`, ...zeile(54) }}>
        {woerter.map((w, j) => {
          const t = heavy(p(f, zeiten[j], 9));
          return <span key={w} style={{ display: "inline-block", marginRight: 14, opacity: t, transform: `translateY(${(1 - t) * 24}px)`, filter: `blur(${(1 - t) * 8}px)` }}>{w}</span>;
        })}
      </div>
    </>
  );
};

export const R02Stiltest: React.FC<{ stimme?: boolean; effekte?: boolean }> = ({ stimme = true, effekte = true }) => {
  const f = useCurrentFrame();
  const kam = KAMERA.bei(f);
  // Zeichenreihenfolge: im Bogen liegt die Glaskarte ab der Drehung oben, im Stapel liegt Violett vorne
  const glasOben = f >= T.dreh && f < T.schliessen + 12;
  const reihe = glasOben ? [2, 1, 0, 3] : [3, 2, 1, 0];
  return (
    <AbsoluteFill>
      <Schriften />
      <SchriftenR04 />
      <Welt ton="lavendel" licht={0.2 + 0.4 * p(f, 0, R02_STILTEST_DAUER)} />
      <AbsoluteFill style={{ transform: kameraCss(kam), transformOrigin: "0 0" }}>
        {/* Bodenschatten des Stapels */}
        <div style={{ position: "absolute", left: 150, top: 1470, width: 780, height: 90, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(40,42,60,.35), transparent)", filter: "blur(10px)", opacity: p(f, T.schliessen + 10, 20) }} />
        <AbsoluteFill style={{ perspective: 2600 }}>
          {reihe.map((i) => <Karte3D key={i} i={i} f={f} />)}
        </AbsoluteFill>

      </AbsoluteFill>
      {/* Licht-Nebel oben (Bildschirm-Ebene): Karten laufen hinter der Überschrift weich aus, nur im Bogen */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 680, opacity: 1 - p(f, T.schliessen, 16),
        background: "linear-gradient(180deg, rgba(238,239,241,.96) 0%, rgba(238,239,241,.92) 58%, rgba(238,239,241,0) 100%)" }} />
      <Kopf f={f} />
      <Filmlook vignette={0.18} />
      {stimme && <Audio src={staticFile("assets/r02/stimme/take-b-pause.mp3")} />}
      {effekte && (
        <Sequence layout="none">
          <Ton nr="papier-02" bei={10} vol={0.4} />
          <Ton nr="swish-03" bei={T.dreh + 10} vor={2} vol={0.3} />
          <Ton nr="papier-01" bei={T.schliessen + 28} vol={0.42} />
          <Ton nr="swish-06" bei={T.farben} vor={1} vol={0.35} />
          <Ton nr="papier-05" bei={T.farben + 12} vol={0.35} />
          <Ton nr="papier-04" bei={T.schriften + 6} vol={0.3} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
