// Storyboard: neuer Schluss «Endlich klickt jemand» (Vorschlag nach Feedback v1). Ein Frame = ein Schlüsselbild.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { SchriftenR04 } from "../r04/Look";
import { GrosserPin, kopf, pin, PinSchatten, zeile } from "./Pin";

const W = 1080;
const KANTE = 960;

const Zeile: React.FC<{ y: number; stern?: string; du?: "grau" | "hell"; dx?: number; glanz?: number }> = ({ y, stern, du, dx = 0, glanz = 0 }) => {
  const grau = du === "grau";
  return (
    <div
      style={{
        position: "absolute",
        left: 120 + dx,
        top: y,
        width: 840,
        height: 108,
        borderRadius: 24,
        background: grau ? "rgba(7,10,36,.04)" : `rgba(246,245,252,${0.07 + 0.12 * glanz})`,
        border: grau ? "2.5px dashed rgba(7,10,36,.35)" : `1.5px solid rgba(246,245,252,${0.22 + 0.5 * glanz})`,
        boxShadow: glanz ? `0 0 70px rgba(90,59,196,${0.8 * glanz}), 0 0 140px rgba(246,245,252,${0.18 * glanz})` : "none",
      }}
    >
      {grau ? (
        <div style={{ position: "absolute", left: 30, top: 30, ...zeile(36, "hell"), color: "rgba(7,10,36,.5)" }}>Du</div>
      ) : (
        <>
          <div style={{ position: "absolute", left: 30, top: 26, width: 380, height: 18, borderRadius: 9, background: `rgba(246,245,252,${0.55 + 0.4 * glanz})` }} />
          <div style={{ position: "absolute", left: 30, top: 62, width: 260, height: 14, borderRadius: 7, background: "rgba(246,245,252,.22)" }} />
          {du === "hell" && <div style={{ position: "absolute", left: 440, top: 22, ...zeile(26), color: pin.hell, opacity: 0.8 }}>Du</div>}
        </>
      )}
      {stern && (
        <div style={{ position: "absolute", right: 30, top: 32, fontFamily: "Archivo R04", fontWeight: 700, fontSize: 34, color: pin.hell }}>
          <span style={{ color: pin.gold }}>★</span> {stern}
        </div>
      )}
    </div>
  );
};

const Seite1: React.FC<{ children?: React.ReactNode; dunkel?: number }> = ({ children, dunkel = 0 }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: KANTE, background: pin.nacht }} />
    <div style={{ position: "absolute", left: 0, top: KANTE, width: W, height: 960, background: pin.hell, filter: `brightness(${1 - dunkel})` }} />
    <div style={{ position: "absolute", left: 122, top: 300, ...zeile(32) }}>Seite 1</div>
    {children}
  </>
);

const Zeiger: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x, top: y }}>
    {[0.45, 0.85].map((r) => <div key={r} style={{ position: "absolute", left: -70 * r, top: -70 * r, width: 140 * r, height: 140 * r, borderRadius: "50%", border: `3px solid rgba(246,245,252,${0.75 - r * 0.5})` }} />)}
    <svg width="54" height="72" viewBox="0 0 18 24" style={{ position: "absolute", left: -4, top: -2, filter: "drop-shadow(0 8px 12px rgba(0,0,0,.55))" }}>
      <path d="M1 1 L1 19 L6 14.5 L9.5 22 L12.5 20.6 L9 13.4 L16 13.4 Z" fill="#fff" stroke={pin.nacht} strokeWidth="1.2" />
    </svg>
  </div>
);

const Pfeil: React.FC<{ d: string; farbe?: string }> = ({ d, farbe = "rgba(246,245,252,.6)" }) => (
  <svg width={W} height={1920} style={{ position: "absolute", inset: 0 }}>
    <path d={d} stroke={farbe} strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" fill="none" />
  </svg>
);

const Szene: React.FC<{ nr: number }> = ({ nr }) => {
  switch (nr) {
    case 0: // Rausflug aus dem Bildhauer: dunkel, Lichtkegel findet den liegenden Pin auf Seite 2
      return (
        <AbsoluteFill>
          <Seite1 dunkel={0.82}>
            <Zeile y={380} stern="4,9" />
            <Zeile y={512} stern="4,8" />
            <Zeile y={644} stern="4,7" />
          </Seite1>
          <AbsoluteFill style={{ mixBlendMode: "screen" }}>
            <div style={{ position: "absolute", left: 300, top: 700, width: 520, height: 1000, clipPath: "polygon(45% 0, 55% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, rgba(246,245,252,.15), rgba(246,245,252,.55))", filter: "blur(14px)" }} />
          </AbsoluteFill>
          <div style={{ position: "absolute", left: 620, top: 1590 }}>
            <div style={{ position: "absolute", left: -115, top: 74 }}><PinSchatten breite={230} /></div>
            <GrosserPin h={230} drehung={-88} aufHell />
          </div>
          <div style={{ position: "absolute", top: 1120, left: 0, width: W, textAlign: "center", ...kopf(100, 6) }}>nicht zufällig.</div>
        </AbsoluteFill>
      );
    case 1: // Pin klappt auf und wird zur grauen Trefferzeile «Du»
      return (
        <AbsoluteFill>
          <Seite1 dunkel={0.5}>
            <Zeile y={380} stern="4,9" />
            <Zeile y={512} stern="4,8" />
            <Zeile y={644} stern="4,7" />
          </Seite1>
          <div style={{ position: "absolute", left: 470, top: 1560, opacity: 0.35 }}>
            <GrosserPin h={150} drehung={-88} aufHell />
          </div>
          <Pfeil d="M 480 1520 C 420 1500, 300 1490, 250 1480" farbe="rgba(7,10,36,.4)" />
          <Zeile y={1420} du="grau" />
        </AbsoluteFill>
      );
    case 2: // «anheben»: Zeile steigt hoch durch die Kante, die Treffer rutschen auseinander
      return (
        <AbsoluteFill>
          <Seite1>
            <Zeile y={380} stern="4,9" />
            <Zeile y={470} stern="4,8" dx={0} />
            <Zeile y={720} stern="4,7" />
          </Seite1>
          <Pfeil d="M 540 1500 L 540 640" />
          <Pfeil d="M 990 520 L 990 470" />
          <Pfeil d="M 990 700 L 990 760" />
          <Zeile y={600} du="hell" glanz={0.4} />
          <div style={{ position: "absolute", top: 1180, left: 0, width: W, textAlign: "center" }}>
            <span style={{ fontFamily: "Instrument Serif", fontSize: 92, color: pin.nacht }}>Solleva</span>
            <span style={{ ...zeile(38, "hell") }}>&nbsp; heisst:</span>
            <div style={{ ...kopf(150, 0, "hell") }}>anheben.</div>
          </div>
        </AbsoluteFill>
      );
    case 3: // eingerastet, leuchtet; der Zeiger kommt zurück und klickt auf DEINE Zeile
      return (
        <AbsoluteFill>
          <Seite1>
            <Zeile y={380} stern="4,9" />
            <Zeile y={512} stern="5,0" du="hell" glanz={1} />
            <Zeile y={644} stern="4,8" />
            <Zeile y={776} stern="4,7" />
          </Seite1>
          <Zeiger x={760} y={566} />
          <div style={{ position: "absolute", top: 1200, left: 0, width: W, textAlign: "center", ...zeile(40, "hell") }}>Klick.</div>
        </AbsoluteFill>
      );
    default: // Endkarte
      return (
        <AbsoluteFill>
          <Seite1>
            <Zeile y={380} stern="4,9" />
            <Zeile y={512} stern="5,0" du="hell" glanz={0.7} />
            <Zeile y={644} stern="4,8" />
            <Zeile y={776} stern="4,7" />
          </Seite1>
          <div style={{ position: "absolute", left: 0, width: W, top: 1300, display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "24px 60px", borderRadius: 60, background: pin.violett, boxShadow: "0 0 50px rgba(90,59,196,.7)", ...zeile(40), color: pin.hell }}>Folge für mehr</div>
          </div>
          <div style={{ position: "absolute", left: 0, width: W, top: 1440, textAlign: "center", ...zeile(28, "hell") }}>@solleva.ch</div>
        </AbsoluteFill>
      );
  }
};

export const NOTIZ_SCHLUSS = [
  "A · «Sichtbar wird man nicht zufällig» · zurück aus dem Bildhauer · Lichtkegel findet den Pin auf Seite 2",
  "B · der Pin wird zu einer Trefferzeile, noch grau: «Du»",
  "C · «Solleva heisst: anheben» · die Zeile steigt hoch auf Seite 1, die anderen machen Platz",
  "D · sie leuchtet in der Liste · der Mauszeiger klickt jetzt auf DICH",
  "E · «Folge für mehr»",
];

export const R01NeuStoryboardSchluss: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: pin.nacht }}>
      <Schriften />
      <SchriftenR04 />
      <Szene nr={f} />
      <Filmlook vignette={0.2} />
      <div style={{ position: "absolute", top: 150, left: 60, right: 60, background: "rgba(5,4,13,.85)", color: pin.gold, fontFamily: "JetBrains Mono", fontSize: 26, padding: "8px 14px", borderRadius: 8 }}>{NOTIZ_SCHLUSS[f]}</div>
    </AbsoluteFill>
  );
};
export const R01NEU_SCHLUSS_BILDER = NOTIZ_SCHLUSS.length;
