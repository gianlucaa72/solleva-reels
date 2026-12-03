# Ref. 10 A gemessen mit reanimate: Fahrt in die Karte (blauer Clip, 1,4–2,6 s, 30 fps)

Werkzeug: `tools/reanimate` (MIT, NiazMorshed2007/reanimate; gepatcht: `REANIMATE_CHROMIUM=/opt/pw-browsers/chromium`).
Befehl: `bun tools/reanimate/scripts/frames.ts --in <clip> --out .reanimate/blau-karte/ref/frames --fps 30 --start 1.4 --end 2.6 --crop 340,146,570,1013 --width 285`

| Phase | Zeit (ab 1,4 s) | Gemessen | Für uns |
|---|---|---|---|
| Push, beschleunigend | 0,00–0,47 s (14 Frames) | Kartenrand links 44 → 20 px (von 285): Karte wächst ~1,0 → 1,6×, Schritte 1 → 3 px/Frame (ease-in) | Push 1,0 → 1,6, ease-in (cubic) |
| Durchflug | 0,50–0,67 s (5 Frames) | Karte füllt das Bild, Oberkante läuft ~10–15 px/Frame nach oben raus, senkrechte Unschärfe + waagrechte Lichtschliere | Spitze der Unschärfe hier, Lichtschliere 3–4 Frames |
| Landung | 0,70–1,00 s (9 Frames) | neue Ebene setzt sich: 75 → 67 px, Schritte 2 → 0 (ease-out), kein Overshoot | ease-out, kein Nachschwingen |
| **Gesamt** | **≈ 1,0 s** | ease-in-out asymmetrisch: langer Anlauf 0,5 s, kurzer Durchflug 0,2 s, Landung 0,3 s | statt 0,7 s symmetrisch → 1,0 s asymmetrisch |
