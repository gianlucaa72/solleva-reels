// Float-Kurve für schwebende Elemente (Ref. 16 «Blatt-Video», nur das Bewegungsprinzip, gemessen 14.12.2026):
// Eintritt schnell (ca. 70 % des Weges in 0,6 s), danach Expo-Ausklang über 3–4 s mit nur noch wenigen Pixeln,
// Rotation läuft getrennt und ca. 1 s länger nach, und das Element steht nie ganz still (Restdrift 1–2 px, ±0,3°).
// Nicht für Klicks, Knopf-Morphs, Riss oder Lichtlinien: die bleiben schnell und knackig.
const FPS = 30;

/** verbleibender Weg (1 → 0) nach t Sekunden: 0,6 s → 30 %, 2 s → 4 %, 3 s → 1,6 %, 4 s → 0,7 % */
export const floatRestS = (t: number) => (t <= 0 ? 1 : 0.85 * Math.exp(-t / 0.42) + 0.15 * Math.exp(-t / 1.3));
/** Fortschritt 0 → 1, Frames seit dem Start */
export const floatWeg = (frames: number) => 1 - floatRestS(frames / FPS);
/** verbleibende Rotation (1 → 0): gleiche Form, ca. 1 s langsamer (3 s → 4 s) */
export const floatDrehRest = (frames: number) => floatRestS((frames / FPS) * 0.75);

/** Restdrift (läuft immer): x/y 1–2 px, Rotation ±0,3°, je Element eigene Phase */
export const floatDrift = (f: number, seed = 0) => ({
  x: 1.5 * Math.sin((2 * Math.PI * f) / (6 * FPS) + seed * 2.1),
  y: 1.2 * Math.sin((2 * Math.PI * f) / (7.4 * FPS) + seed * 1.7 + 1),
  r: 0.3 * Math.sin((2 * Math.PI * f) / (8.6 * FPS) + seed * 0.9 + 2),
});

/** Weicher, versetzter Schatten für Schwebendes: Versatz bleibt auf dem Bildschirm nach unten, auch wenn das Element gedreht ist
 *  (Blur 40–60 px, Versatz 20–30 px, Deckkraft 15–25 %). */
export const schwebSchatten = (rotGrad: number, deckkraft = 0.2, versatz = 26, blur = 50, rgb = "30,28,50") => {
  const a = (rotGrad * Math.PI) / 180;
  return `${(versatz * Math.sin(a)).toFixed(1)}px ${(versatz * Math.cos(a)).toFixed(1)}px ${blur}px rgba(${rgb},${deckkraft})`;
};
