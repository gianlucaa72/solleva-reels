// Storyboard v1 Reel 01 neu «Der graue Pin» (ein Frame = ein Schlüsselbild), Zeiten aus Stimme Take B.
// Szenen 1–4 sind echte Bilder aus den freigegebenen Bausteinen M01/M02, ab 4 neue Schlüsselbilder.
import React from "react";
import { AbsoluteFill, Freeze, Img, staticFile, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { M01Kartenflug } from "../../motion/M01Kartenflug";
import { M02Typo } from "../../motion/M02Typo";
import { SchriftenR04 } from "../r04/Look";
import { SafeZone } from "../r05/Look";
import { GrosserPin, kontur, kopf, pin, PinSchatten, zeile } from "./Pin";

const W = 1080;
const H = 1920;
const KANTE = H / 2; // Kante Seite 1 / Seite 2 aus M02
const DU_KARTE = { x: 765, y: 1185 }; // Spitze des grauen Pins im Endbild von M01 (Frame 89)

const Mitte: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 95, width: 890, textAlign: "center", ...style }}>{children}</div>
);

const Bewegung: React.FC<{ d: string; farbe?: string }> = ({ d, farbe = "rgba(246,245,252,.55)" }) => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <path d={d} stroke={farbe} strokeWidth={4} strokeDasharray="2 16" strokeLinecap="round" fill="none" />
  </svg>
);

const Zeiger: React.FC<{ x: number; y: number; ripple?: number }> = ({ x, y, ripple = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y }}>
    {ripple > 0 && [0.45, 0.8].map((r) => <div key={r} style={{ position: "absolute", left: -70 * r, top: -70 * r, width: 140 * r, height: 140 * r, borderRadius: "50%", border: `3px solid rgba(246,245,252,${0.7 - r * 0.5})` }} />)}
    <svg width="54" height="72" viewBox="0 0 18 24" style={{ position: "absolute", left: -4, top: -2, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.5))" }}>
      <path d="M1 1 L1 19 L6 14.5 L9.5 22 L12.5 20.6 L9 13.4 L16 13.4 Z" fill="#fff" stroke={pin.nacht} strokeWidth="1.2" />
    </svg>
  </div>
);

/** Treffer-Zeile wie in der Google-Liste (Glas auf Nachtblau) */
const Treffer: React.FC<{ y: number; w: number; stern: string; aktiv?: boolean }> = ({ y, w, stern, aktiv }) => (
  <div style={{ position: "absolute", left: 120, top: y, width: w, height: 104, borderRadius: 22, background: aktiv ? "rgba(246,245,252,.16)" : "rgba(246,245,252,.07)", border: "1.5px solid rgba(246,245,252,.22)", boxShadow: aktiv ? "0 0 50px rgba(90,59,196,.6)" : "none" }}>
    <div style={{ position: "absolute", left: 28, top: 24, width: w * 0.5, height: 18, borderRadius: 9, background: "rgba(246,245,252,.55)" }} />
    <div style={{ position: "absolute", left: 28, top: 60, width: w * 0.35, height: 14, borderRadius: 7, background: "rgba(246,245,252,.22)" }} />
    <div style={{ position: "absolute", right: 26, top: 30, fontFamily: "Archivo R04", fontWeight: 700, fontSize: 34, color: pin.hell }}>
      <span style={{ color: pin.gold }}>★</span> {stern}
    </div>
  </div>
);

/** Seite 1 (dunkel) / Seite 2 (hell) als Endzustand aus M02, ohne VS */
const Seiten: React.FC<{ beschriftung?: boolean }> = ({ beschriftung = true }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: KANTE, background: pin.nacht }} />
    <div style={{ position: "absolute", left: 0, top: KANTE, width: W, height: H - KANTE, background: pin.hell }} />
    {beschriftung && (
      <>
        <div style={{ position: "absolute", left: 0, width: W, top: 300, textAlign: "center", ...kopf(110, 5) }}>Seite 1</div>
        <div style={{ position: "absolute", left: 0, width: W, top: 1010, textAlign: "center", ...kopf(110, 0, "hell"), opacity: 0.18 }}>Seite 2</div>
      </>
    )}
  </AbsoluteFill>
);

/** Innenwelt des Pins: der Bildhauer (Higgsfield bildhauer-b) */
const Werkstatt: React.FC<{ licht: number }> = ({ licht }) => (
  <AbsoluteFill style={{ background: pin.nacht }}>
    <Img src={staticFile("assets/r01neu/roh/bildhauer-b.png")} style={{ position: "absolute", left: -40, top: 0, width: W + 80, height: H, objectFit: "cover", filter: `brightness(${0.12 + 0.88 * licht}) saturate(${0.6 + 0.4 * licht})` }} />
    <AbsoluteFill style={{ background: `radial-gradient(70% 55% at 60% 45%, transparent 0%, rgba(7,10,36,${0.55 + 0.35 * (1 - licht)}) 80%)` }} />
  </AbsoluteFill>
);

const Szene: React.FC<{ nr: number }> = ({ nr }) => {
  switch (nr) {
    case 0: // 0,0 s
      return <M01Kartenflug bild={20} />;
    case 1: // 3,3 s
      return <M01Kartenflug bild={89} />;
    case 2: // 4,6 s
      return <Freeze frame={12}><M02Typo /></Freeze>;
    case 3: // 5,6 s «Du?»: grauer Pin steht auf der Kante und kippt
      return (
        <AbsoluteFill>
          <Seiten />
          <div style={{ position: "absolute", left: 790, top: KANTE }}>
            <PinSchatten breite={150} />
            <GrosserPin h={250} drehung={28} label="Du" />
          </div>
          <Bewegung d={`M 870 ${KANTE - 230} q 70 60 60 150`} />
          <Mitte top={1180}><span style={{ ...zeile(44, "hell") }}>Du?</span></Mitte>
        </AbsoluteFill>
      );
    case 4: // 6,9 s «Seite zwei»: Pin fällt auf Seite 2, rollt aus
      return (
        <AbsoluteFill>
          <Seiten />
          <Bewegung d={`M 820 ${KANTE - 120} C 900 ${KANTE + 40}, 860 1350, 760 1560 L 520 1560`} farbe="rgba(7,10,36,.35)" />
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 600 + i * 70, top: 1572, width: 40, height: 4, borderRadius: 2, background: `rgba(7,10,36,${0.25 - i * 0.07})` }} />)}
          <div style={{ position: "absolute", left: 470, top: 1590 }}>
            <div style={{ position: "absolute", left: -115, top: 74 }}><PinSchatten breite={230} /></div>
            <GrosserPin h={230} drehung={-88} />
          </div>
          <div style={{ position: "absolute", left: 0, width: W, top: 1010, textAlign: "center", ...kopf(110, 0, "hell") }}>Seite 2</div>
        </AbsoluteFill>
      );
    case 5: // 8,0 s «Da klickt fast niemand»: oben wird geklickt, unten liegt der Pin still
      return (
        <AbsoluteFill>
          <Seiten beschriftung={false} />
          <div style={{ position: "absolute", left: 120, top: 270, ...zeile(32) }}>Seite 1</div>
          <Treffer y={340} w={840} stern="4,9" aktiv />
          <Treffer y={470} w={840} stern="4,8" />
          <Treffer y={600} w={840} stern="4,7" />
          <Zeiger x={760} y={392} ripple={1} />
          <div style={{ position: "absolute", left: 120, top: 760, ...zeile(30), color: pin.gold }}>Klicks ▲ 1 284</div>
          <div style={{ position: "absolute", left: 120, top: 1010, ...zeile(32, "hell") }}>Seite 2</div>
          <div style={{ position: "absolute", left: 120, top: 1060, ...zeile(30, "hell"), opacity: 0.5 }}>Klicks · 0</div>
          <div style={{ position: "absolute", left: 470, top: 1590 }}>
            <div style={{ position: "absolute", left: -115, top: 74 }}><PinSchatten breite={230} /></div>
            <GrosserPin h={230} drehung={-88} />
          </div>
        </AbsoluteFill>
      );
    case 6: // 9,4–11,7 s «Dabei … gute Arbeit»: Flug durch den Pin-Punkt in die Werkstatt
      return (
        <AbsoluteFill style={{ background: pin.hell }}>
          <Werkstatt licht={1} />
          {/* Rand des Pin-Punkts als Bullauge, durch das die Kamera fliegt */}
          <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, transparent 0 720px, rgba(7,10,36,.9) 760px, ${pin.nacht} 900px)` }} />
          <Mitte top={300}><span style={zeile(38)}>Dabei machst du richtig</span></Mitte>
          <Mitte top={1340}><div style={kopf(150, 8)}>gute</div><div style={kopf(190, 9)}>Arbeit.</div></Mitte>
        </AbsoluteFill>
      );
    case 7: // 12,4 s «Im Dunkeln sieht sie keiner»: Licht geht aus
      return (
        <AbsoluteFill>
          <Werkstatt licht={0.08} />
          <Mitte top={300}><span style={{ ...zeile(36), opacity: 0.7 }}>Nur: Im Dunkeln sieht sie</span></Mitte>
          <Mitte top={1380}><div style={kontur(190, "rgba(246,245,252,.4)")}>Keiner.</div></Mitte>
        </AbsoluteFill>
      );
    case 8: // 14,4 s «Sichtbar … nicht zufällig»: Rausfahrt, dunkler Plan, Lichtkegel sucht und findet
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ filter: "brightness(.32) saturate(.6)" }}>
            <M01Kartenflug bild={89} ohneLabel />
          </AbsoluteFill>
          <AbsoluteFill style={{ mixBlendMode: "screen" }}>
            <div style={{ position: "absolute", left: DU_KARTE.x - 300, top: -100, width: 600, height: DU_KARTE.y + 130, clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, rgba(246,245,252,.5), rgba(246,245,252,.12) 85%, transparent)", filter: "blur(16px)" }} />
            <div style={{ position: "absolute", left: DU_KARTE.x - 190, top: DU_KARTE.y - 50, width: 380, height: 110, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(246,245,252,.55), transparent)" }} />
          </AbsoluteFill>
          <Bewegung d={`M 200 ${DU_KARTE.y - 40} C 400 ${DU_KARTE.y + 60}, 520 ${DU_KARTE.y - 120}, ${DU_KARTE.x - 80} ${DU_KARTE.y - 10}`} />
          <Mitte top={300}><span style={zeile(38)}>Sichtbar wird man</span></Mitte>
          <Mitte top={370}><div style={kopf(120, 6)}>nicht zufällig.</div></Mitte>
        </AbsoluteFill>
      );
    case 9: // 16,5 s «Solleva heisst: anheben»: Pin hebt ab, füllt sich mit Licht
      return (
        <AbsoluteFill style={{ background: `radial-gradient(60% 40% at 50% 55%, #1a1450 0%, ${pin.nacht} 70%)` }}>
          <AbsoluteFill style={{ background: "radial-gradient(30% 20% at 50% 52%, rgba(246,245,252,.35), transparent 70%)", mixBlendMode: "screen" }} />
          <div style={{ position: "absolute", left: 540, top: 1520 }}>
            <PinSchatten breite={300} hoehe={260} />
          </div>
          <div style={{ position: "absolute", left: 540, top: 1260 }}>
            <GrosserPin h={480} licht={1} />
          </div>
          <Bewegung d="M 540 1500 L 540 1300" />
          <Mitte top={300}><span style={{ fontFamily: "Instrument Serif", fontSize: 92, color: pin.hell }}>Solleva</span><span style={zeile(38)}>&nbsp; heisst:</span></Mitte>
          <Mitte top={430}><div style={kopf(136, 8)}>anheben.</div></Mitte>
        </AbsoluteFill>
      );
    default: // 18,6 s «Folge für mehr»: Rausfahrt in den Plan, der Pin leuchtet, Loop zum Anfang
      return (
        <AbsoluteFill>
          <M01Kartenflug bild={89} ohneLabel duLicht />
          <AbsoluteFill style={{ background: `radial-gradient(14% 8% at ${DU_KARTE.x / 10.8}% ${(DU_KARTE.y - 40) / 19.2}%, rgba(246,245,252,.35), transparent 70%)`, mixBlendMode: "screen" }} />
          <Mitte top={1440}><div style={{ display: "inline-block", padding: "22px 56px", borderRadius: 60, background: pin.violett, boxShadow: "0 0 50px rgba(90,59,196,.7)", ...zeile(40), color: pin.hell }}>Folge für mehr</div></Mitte>
          <Mitte top={1580}><span style={{ ...zeile(28), opacity: 0.7 }}>@solleva.ch</span></Mitte>
        </AbsoluteFill>
      );
  }
};

export const NOTIZ_PIN = [
  "1 · 0,0 s · «Gerade sucht jemand…» · M01 Kartenflug in die Glaskarte",
  "2 · 3,3 s · «Und findet: deine Konkurrenz» · Pins fallen, grauer «Du»-Pin",
  "3 · 4,6 s · «Konkurrenz» · M02 Stapel, Schnitt → SEITE 1 vs SEITE 2",
  "4 · 5,6 s · «Du?» · Pin steht auf der Kante und kippt (VS weg)",
  "5 · 6,9 s · «Seite zwei» · Pin fällt, prallt, rollt aus · Physik",
  "6 · 8,0 s · «klickt fast niemand» · oben Klicks zählen, unten Stille",
  "7 · 9,4 s · «gute Arbeit» · Flug durch den Pin-Punkt: Bildhauer",
  "8 · 12,4 s · «im Dunkeln … keiner» · Licht geht aus, Wort nur Kontur",
  "9 · 14,4 s · «nicht zufällig» · Rausfahrt, Lichtkegel sucht den Pin",
  "10 · 16,5 s · «anheben» · Pin hebt ab, füllt sich mit Licht",
  "11 · 18,6 s · «Folge für mehr» · Plan, der Pin leuchtet · Loop",
];

export const R01NeuStoryboardPin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: pin.nacht }}>
      <Schriften />
      <SchriftenR04 />
      <Szene nr={f} />
      <Filmlook />
      <SafeZone />
      <div style={{ position: "absolute", top: 150, left: 60, right: 60, background: "rgba(5,4,13,.85)", color: pin.gold, fontFamily: "JetBrains Mono", fontSize: 25, padding: "8px 14px", borderRadius: 8 }}>{NOTIZ_PIN[f]}</div>
    </AbsoluteFill>
  );
};
export const R01NEU_STORYBOARD_PIN_BILDER = NOTIZ_PIN.length;
