// M02 Typo-Folge nach Ref. «Typography animation in black and white» (Ben Newton, Pinterest),
// Frame für Frame vermessen (docs/referenzen/ref12-typo.md). Ablauf (30 fps):
//   A  0–10  Riesenwort zoomt heraus (3,2× → 1× in 5 Frames, ease-out), Zeilen wabern aus → Stapel gefüllt/Kontur
//      10–24 halten
//   B 24–33  Kontur-Zeilen weg, Zeilen fallen beschleunigend zur Mitte zusammen → harter Schnitt
//   C 33–63  heller Grund, Wort wird in 3 Frames wellig, Buchstaben schaukeln
//   D 63–70  dunkle Fläche fällt von oben bis zur Mitte, Oberwort kommt mit, unteres Wort wird nach unten geschoben und gerade
//     66–78  «V» und «S» gleiten von den Rändern zur Mitte (ease-out), invertiert auf der Kante
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ARCHIVO } from "../reels/r05/Look";
import { SchriftenR04 } from "../reels/r04/Look";

export const M02_DAUER = 100;
const W = 1080;
const H = 1920;
const DUNKEL = "#070A24";
const HELL = "#F6F5FC";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const easeIn = (p: number) => p * p * p;
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const phase = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));

const schrift = (size: number): React.CSSProperties => ({
  fontFamily: ARCHIVO,
  fontWeight: 900,
  fontStretch: "112%",
  fontSize: size,
  lineHeight: 1,
  textTransform: "uppercase",
  whiteSpace: "nowrap",
  letterSpacing: "-0.01em",
});

/** Wort aus einzelnen Buchstaben; pro Buchstabe Versatz/Drehung */
const Wort: React.FC<{ text: string; style: React.CSSProperties; buchstabe?: (i: number, n: number) => { y: number; r: number } }> = ({ text, style, buchstabe }) => {
  const zeichen = text.split("");
  return (
    <div style={{ ...style, display: "flex", justifyContent: "center" }}>
      {zeichen.map((z, i) => {
        const b = buchstabe ? buchstabe(i, zeichen.length) : { y: 0, r: 0 };
        return (
          <span key={i} style={{ display: "inline-block", transform: `translateY(${b.y}px) rotate(${b.r}deg)`, whiteSpace: "pre" }}>
            {z}
          </span>
        );
      })}
    </div>
  );
};

// ---------- A + B: Stapel ----------
const STAPEL_WORT = "Konkurrenz";
const FS_STAPEL = 116;
const ZEILEN = 17; // füllt 9:16 (Ref. quadratisch mit 5 Zeilen)
const MITTE = Math.floor(ZEILEN / 2);


const Stapel: React.FC<{ f: number }> = ({ f }) => {
  // Zoom heraus: 3,2 → 1.08 in 5 Frames, dann weich auf 1 (gemessen #9–#14)
  const z1 = easeOut(phase(f, 0, 5));
  const z2 = easeOut(phase(f, 5, 11));
  const skala = 3.2 + (1.08 - 3.2) * z1 + (1 - 1.08) * z2;
  // Wabern (Fahne) klingt in ~8 Frames ab
  const wab = f < 2 ? 0 : 26 * (1 - easeOut(phase(f, 2, 12)));
  // Kopien erscheinen ab Frame 1
  const kopien = easeOut(phase(f, 1, 4));
  // B: Kontur weg 24–29, Zeilen fallen zusammen 26–33 (ease-in)
  const konturWeg = phase(f, 24, 29);
  const fall = easeIn(phase(f, 26, 33));
  const abstand = FS_STAPEL * 1.0;
  return (
    <AbsoluteFill style={{ background: DUNKEL, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${skala})`, transformOrigin: "50% 50%" }}>
        {Array.from({ length: ZEILEN }, (_, i) => {
          const d = i - MITTE;
          const gefuellt = d % 2 === 0;
          if (d !== 0 && kopien <= 0) return null;
          // Zusammenfallen: Kontur-Zeilen verschwinden, gefüllte rücken zur Mitte
          const y = H / 2 - abstand / 2 + d * abstand * (1 - fall);
          const deck = gefuellt ? (d === 0 ? 1 : kopien) : kopien * (1 - konturWeg) * 0.9;
          if (deck <= 0.001) return null;
          const xVersatz = wab * Math.sin(d * 1.3 + f * 0.9);
          return (
            <div key={i} style={{ position: "absolute", left: -200, width: W + 400, top: y, opacity: deck, transform: `translateX(${xVersatz}px)` }}>
              <Wort
                text={STAPEL_WORT}
                style={{ ...schrift(FS_STAPEL), color: gefuellt ? HELL : "transparent", WebkitTextStroke: gefuellt ? undefined : `2px ${HELL}` }}
                buchstabe={(k) => ({ y: wab * 0.9 * Math.sin(k * 0.9 + d * 0.7 + f * 0.8), r: 0 })}
              />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- C + D: Wellenwort und Split ----------
const WELLEN_WORT = "Seite 2";
const OBER_WORT = "Seite 1";
const FS_WORT = 190;

const Split: React.FC<{ f: number }> = ({ f }) => {
  const g = f - 33; // ab Schnitt
  // Welle wächst in 3 Frames, ab Split (g 33–37) wieder gerade
  const welleAn = easeOut(phase(g, 0, 3));
  const welleAus = easeOut(phase(g, 33, 38));
  const amp = welleAn * (1 - welleAus);
  // Fläche fällt von oben bis zur Mitte (g 30–37, gemessen 3 % → 50 % in 7 Frames, langsam-schnell-langsam)
  const flaeche = easeInOut(phase(g, 30, 37));
  const kante = (H / 2) * flaeche;
  // unteres Wort: von der Mitte nach unten geschoben (mit der Fläche)
  const yUnten = H / 2 - FS_WORT / 2 + (H * 0.14) * flaeche;
  // Oberwort kommt mit der Fläche von oben
  const yOben = kante - H * 0.15 - FS_WORT / 2;
  // V und S: von den Rändern zur Mitte, gemessen ease-out (τ ≈ 3 Frames), 12 Frames
  const vs = 1 - Math.exp(-Math.max(0, g - 33) / 3.2);
  const vsDa = phase(g, 33, 34);
  const xV = -470 + (470 - 78) * vs;
  const xS = 470 - (470 - 78) * vs;
  return (
    <AbsoluteFill style={{ background: HELL, overflow: "hidden" }}>
      {/* unteres Wort (wellig, dann gerade) */}
      <div style={{ position: "absolute", left: 0, width: W, top: yUnten }}>
        <Wort
          text={WELLEN_WORT}
          style={{ ...schrift(FS_WORT), color: DUNKEL }}
          buchstabe={(i) => {
            const ph = i * 1.15 - g * 0.32;
            return { y: amp * 42 * Math.sin(ph), r: amp * 11 * Math.cos(ph + 0.6) };
          }}
        />
      </div>
      {/* dunkle Fläche mit Oberwort */}
      {flaeche > 0 && (
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: kante, background: DUNKEL, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, width: W, top: yOben }}>
            <Wort text={OBER_WORT} style={{ ...schrift(FS_WORT), color: HELL }} />
          </div>
        </div>
      )}
      {/* VS auf der Kante: oben hell auf Dunkel, unten dunkel auf Hell (zweimal gezeichnet, an der Kante beschnitten) */}
      {vsDa > 0 &&
        [
          { farbeZ: HELL, clip: `inset(0 0 ${H - kante}px 0)` },
          { farbeZ: DUNKEL, clip: `inset(${kante}px 0 0 0)` },
        ].map(({ farbeZ, clip }, k) => (
          <AbsoluteFill key={k} style={{ clipPath: clip, pointerEvents: "none" }}>
            {[
              { z: "V", x: xV },
              { z: "S", x: xS },
            ].map(({ z, x }) => (
              <div key={z} style={{ position: "absolute", left: W / 2 + x - 80, top: H / 2 - 82, width: 160, textAlign: "center", ...schrift(165), color: farbeZ }}>
                {z}
              </div>
            ))}
          </AbsoluteFill>
        ))}
    </AbsoluteFill>
  );
};

/** bild: feste Frame-Nummer (Wiederverwendung im Reel) */
export const M02Typo: React.FC<{ bild?: number }> = ({ bild }) => {
  const aktuell = useCurrentFrame();
  const f = bild ?? aktuell;
  return (
    <AbsoluteFill style={{ background: DUNKEL }}>
      <SchriftenR04 />
      {f < 33 ? <Stapel f={f} /> : <Split f={f} />}
    </AbsoluteFill>
  );
};
