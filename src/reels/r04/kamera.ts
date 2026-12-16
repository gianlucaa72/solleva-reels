// Reel 04: Kamera pro Szene, K05 «Referenz-Rhythmus» (gemessen an Buffett/Gucci, siehe docs/referenzen/ref-r04-earnedits.md):
// - pro Szene höchstens: Eintritt (zweite Hälfte des Übergangs) + EIN Akzent auf dem Schlüsselwort + Übergang (erste Hälfte)
// - Bounce = Richtungswechsel zwischen den Szenen bzw. am Akzent, nicht auf jedem Wort
// - Heavy-Kurve (In-out), kein Nachschwingen; dazwischen ruhiger Push 100 → 103 %
// - Akzente sind «optional»: passt das Sprechtempo nicht, fallen sie weg (siehe bereinige() in gleitKamera.ts)
import { schnittFluss } from "../../lib/schnittFluss";
import { REEL04_DAUER, SCHNITT, T, U, V, W3, W4, W5, W6, W7, W8, W9 } from "./timeline";

export const kamera1 = () => ({
  start: 0,
  ende: SCHNITT,
  fahrten: [
    { f: 1, dauer: 18, zoom: 1.08, y: 10, notiz: "Akzent rein: Klappe schlägt zu (Frame 1)", optional: true },
    { f: T.filmcrew, dauer: 2 * (SCHNITT - T.filmcrew), zoom: 1.45, y: 60, dreh: -1, notiz: "Push durch den Schnitt" },
  ],
});

export const kamera2 = (ende: number) => ({
  start: SCHNITT,
  ende,
  fahrten: [
    { f: T.filmcrew, dauer: 2 * (SCHNITT - T.filmcrew), zoom: 1.12, notiz: "Eintritt (zweite Hälfte, rein)" },
    { f: U.wochenlang, dauer: 24, zoom: 1.0, y: 20, notiz: "Akzent raus: «Wochenlang», die Wochen fallen", optional: true },
    { f: ende - 9, dauer: 18, zoom: 1.4, y: -40, dreh: -1.5, notiz: "Übergang Satz 3 (erste Hälfte, rein)" },
  ],
});

export const kamera3 = () => {
  const ende = V.s4;
  return {
    start: V.s3,
    ende,
    fahrten: [
      { f: V.s3 - 9, dauer: 18, zoom: 1.08, notiz: "Eintritt (zweite Hälfte)" },
      { f: W3.nur, dauer: 18, zoom: 1.18, y: 30, notiz: "Akzent rein: Stempel", optional: true },
      { f: ende - 9, dauer: 18, zoom: 1.5, dreh: 1.5, notiz: "Übergang Satz 4 (erste Hälfte)" },
    ],
  };
};

export const kamera4 = () => {
  const ende = V.s5;
  return {
    start: V.s4,
    ende,
    maxBlur: 8,
    fahrten: [
      { f: V.s4 - 9, dauer: 18, zoom: 1.06, notiz: "Eintritt (zweite Hälfte)" },
      { f: W4.ai, dauer: 2 * (ende - W4.ai), zoom: 3.8, notiz: "Fahrt durch den Bildschirm" },
    ],
  };
};

export const kamera5 = () => {
  const ende = V.s6;
  return {
    start: V.s5,
    ende,
    fahrten: [
      { f: W4.ai, dauer: 2 * (V.s5 - W4.ai), zoom: 1.1, notiz: "Eintritt (zweite Hälfte der Bildschirm-Fahrt)" },
      { f: W5.kein, dauer: 24, zoom: 1.0, notiz: "Akzent raus: «kein gutes Video»", optional: true },
      { f: ende - 9, dauer: 18, zoom: 1.45, dreh: -1.5, notiz: "Übergang Satz 6 (erste Hälfte)" },
    ],
  };
};

export const kamera6 = () => {
  const ende = V.s7;
  return {
    start: V.s6,
    ende,
    fahrten: [
      { f: V.s6 - 9, dauer: 18, zoom: 1.06, notiz: "Eintritt (zweite Hälfte)" },
      { f: ende - 19, dauer: 38, zoom: 1.7, x: -8, y: -628, notiz: "Fahrt auf DETAILS in der Schreibmaschine, Schnitt in der Mitte" },
    ],
  };
};

export const kamera7 = () => {
  const ende = V.s8;
  return {
    start: V.s7,
    ende,
    fahrten: [
      { f: V.s7 - 19, dauer: 38, zoom: 1.1, notiz: "Eintritt (zweite Hälfte der DETAILS-Fahrt)" },
      { f: W7.kleine, dauer: 24, zoom: 1.02, notiz: "Akzent raus: Laden hebt ab", optional: true },
      { f: ende - 9, dauer: 18, zoom: 1.35, notiz: "Übergang Satz 8 (erste Hälfte)" },
    ],
  };
};

export const kamera8 = () => {
  // Signature: EINE ruhige Fahrt auf die Mini-Figur zu, Heavy-Kurve über die ganze Szene (100 → 108 %).
  const ende = V.s9;
  return {
    start: V.s8,
    ende,
    push: 0,
    fahrten: [{ f: V.s8, dauer: ende - V.s8, zoom: 1.08, y: -15, notiz: "langsam auf die Figur zu" }],
  };
};

export const kamera9 = () => ({
  start: V.s9,
  ende: REEL04_DAUER,
  von: { zoom: 1.08 },
  fahrten: [
    { f: V.s9, dauer: 18, zoom: 1.0, notiz: "Eintritt: sanft zurück (raus)" },
    { f: W9.reel, dauer: 24, zoom: 1.06, y: -15, notiz: "Akzent rein: «Reel»", optional: true },
  ],
});

// W6 wird für den Akzent in Satz 6 nicht gebraucht (die Schreibmaschine trägt den Moment).
export const _unbenutzt = W6;

// ---------------------------------------------------------------------------------------------
// K06b «Fluss über Schnitte» (Reel 04 nach neuem Skill, 16.12.2026; ersetzt K05 oben im Reel).
// Eine Bahn über das ganze Reel (Frames der v6-Zeitachse; der v7-Hook liegt auf 28–82).
// Kein Stoss auf Wörter: pro Szene ein ruhiger Drift, über jeden Schnitt EIN Push, der in der neuen Szene
// ungebrochen ausläuft. Drehung nur, wo der Hintergrund genug Rand hat (TV-Szene ohne Drehung).
// Prüfung: npm run r04:fluss (Tempo, Ruck, Rand-Reserve pro Szene).

export const HOOK_V6 = 28; // v7-Frame 0 = v6-Frame 28
export const SZENEN_START = { hook: HOOK_V6, s2: 82, s3: V.s3, s4: V.s4, s5: V.s5, s6: V.s6, s7: V.s7, s8: V.s8, s9: V.s9 };

export const FLUSS_WEGE = [
  { f: HOOK_V6, notiz: "Hook: steht, Klappe schlägt ohne Kamera-Stoss" },
  { f: 66, z: 1.04, notiz: "ruhiger Push über den Hook" },
  { f: 94, z: 1.3, r: -1, notiz: "Push durch den Schnitt Hook → Filmset (82)" },
  { f: 150, z: 1.03, r: 0.7, y: 8, notiz: "Filmset: Gegenstände fächern ein, Kamera dreht sich gerade" },
  { f: 176, notiz: "Wochenlang: Blätter fallen, Kamera ruhig" },
  { f: 201, z: 1.32, r: 1.2, notiz: "Push durch den Schnitt → Chef-Schreibtisch (189)" },
  { f: 244, z: 1.03, r: -0.9, notiz: "Stempel landet ohne Kamera-Stoss" },
  { f: 250, notiz: "" },
  { f: 266, z: 1.28, r: -0.3, notiz: "Push durch den Schnitt → TV (259), Drehung vorher auf 0" },
  { f: W4.ai, notiz: "«KI»: Fahrt in den Bildschirm beginnt" },
  { f: V.s5 + 8, z: 2.3, notiz: "Fahrt durch den Bildschirm, Schnitt bei 310 im schnellsten Teil" },
  { f: 372, z: 1.03, r: 0.8, notiz: "Leuchttisch: ruhig" },
  { f: 386, notiz: "" },
  { f: 409, z: 1.32, r: -1.2, notiz: "Push durch den Schnitt → Schreibmaschine (397)" },
  { f: 500, z: 1.03, r: 0.5, notiz: "Schreibmaschine tippt, Karten werden angepinnt" },
  { f: 538, z: 1.45, x: -8, y: -560, notiz: "Fahrt auf DETAILS im Papier, Schnitt (537) im schnellsten Teil" },
  { f: 552, z: 1.1, notiz: "Zoom läuft im Terrazzo aus" },
  { f: 590, z: 1.03, notiz: "Laden hebt ab" },
  { f: 615, z: 1.3, r: 1, notiz: "Push durch den Schnitt → Matte (604)" },
  { f: W8.ich + 20, z: 1.08, r: -1, notiz: "Signature: langsam auf das Polaroid zu" },
  { f: 720, z: 1 / 1.08, notiz: "sanft zurück in die Endkarte (706)" },
  { f: 793, notiz: "" },
  { f: 830, z: 1.04, notiz: "«Reel»: kleiner Push, dann Loop" },
];

export const FLUSS = schnittFluss(FLUSS_WEGE, { von: HOOK_V6, bis: REEL04_DAUER, glaettung: 6, drift: 0.01 });

/** Szenenkamera K06b (gleiche Form wie gleitKamera: zoom/x/y/dreh/blur/css). */
export const fluss = (f: number, start: number, o: { zoomVon?: number; maxBlur?: number } = {}) => FLUSS.szene(f, start, o);
