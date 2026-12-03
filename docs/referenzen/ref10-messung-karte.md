# Ref. 10 A gemessen mit reanimate: Fahrt in die Karte (blauer Clip, 1,4–2,6 s, 30 fps)

Werkzeug: `tools/reanimate` (MIT, NiazMorshed2007/reanimate; gepatcht: `REANIMATE_CHROMIUM=/opt/pw-browsers/chromium`).
Befehl: `bun tools/reanimate/scripts/frames.ts --in <clip> --out .reanimate/blau-karte/ref/frames --fps 30 --start 1.4 --end 2.6 --crop 340,146,570,1013 --width 285`

| Phase | Zeit (ab 1,4 s) | Gemessen | Für uns |
|---|---|---|---|
| Push, beschleunigend | 0,00–0,47 s (14 Frames) | Kartenrand links 44 → 20 px (von 285): Karte wächst ~1,0 → 1,6×, Schritte 1 → 3 px/Frame (ease-in) | Push 1,0 → 1,6, ease-in (cubic) |
| Durchflug | 0,50–0,67 s (5 Frames) | Karte füllt das Bild, Oberkante läuft ~10–15 px/Frame nach oben raus, senkrechte Unschärfe + waagrechte Lichtschliere | Spitze der Unschärfe hier, Lichtschliere 3–4 Frames |
| Landung | 0,70–1,00 s (9 Frames) | neue Ebene setzt sich: 75 → 67 px, Schritte 2 → 0 (ease-out), kein Overshoot | ease-out, kein Nachschwingen |
| **Gesamt** | **≈ 1,0 s** | ease-in-out asymmetrisch: langer Anlauf 0,5 s, kurzer Durchflug 0,2 s, Landung 0,3 s | statt 0,7 s symmetrisch → 1,0 s asymmetrisch |

## Nachbau M01 Kartenflug (`src/motion/M01Kartenflug.tsx`, 03.12.2026)
7 Runden Messen → Vergleichen → Nachbessern (reanimate `frames.ts` + `sheet.ts compare`, Kantenmessung in Python).
- Runde 1: Fenster mit zweiter Szene → Sprung bei 0,47 s. **Lehre: Original ist eine durchgehende Fahrt in den Karteninhalt**, kein Szenenschnitt; Planet bleibt.
- Runde 2–3: Karte breiter (≈ 65 % Bildbreite, quer), Planet als beleuchtete Kugel unten rechts, Karte steigt im Anlauf (−75 px), Endbild Inhalt ×2,2, Titel oben links angeschnitten.
- Runde 4: Durchflug 2 Frames früher (Frame 14–20, ab 20 scharf), Unschärfe-Spitze Frame 17.
- Runde 5–7: Label-Wechsel Frame 15; Anlauf-Kurve t^1.8.
Linke Kartenkante (px von 285), Frame 0–11:
| | 0 | 2 | 4 | 6 | 8 | 10 | 11 |
|---|---|---|---|---|---|---|---|
| Original | 44 | 42 | 40 | 39 | 36 | 31 | 29 |
| M01 | 44 | 44 | 42 | 39 | 36 | 32 | 29 |
Vergleichsbild: `out/motion/m01-vergleich.png` (oben Original, unten M01).

## M01 v2 nach Feedback Gianluca (03.12.2026)
v1 abgelehnt: «am Anfang hackt es fast, dann bam zoomt es rein», Planet künstlich/zu hell, Glas-UI zu deckend, «Schreiner in der Nähe» gefällt nicht, Violett gefällt nicht.
**Lehre:** Gemessene Phasen nicht als getrennte Kurvenstücke aneinanderhängen (jedes Stück startet bei Tempo 0 → Ruckeln). Eine Kurve über den ganzen Clip: 15 % Grundfahrt (sin-Auslauf, nie Stillstand) + 85 % Minimum-Jerk auf t^2.1 (Spitze bei ~72 %), Zoom im Log-Massstab. Tempo pro Frame: 0,36 → Spitze 3,7 (Frame 48–51) → 0, ohne Knick.
Glas fast durchsichtig (Füllung 2–7 %, 1-px-Kante), Inhalt = Diagramm «Klicks auf Google» (Konkurrenz hoch, Du winzig), neutral Schwarz/Kühlweiss.
