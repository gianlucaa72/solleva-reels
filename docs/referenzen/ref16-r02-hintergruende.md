# Ref. 16: Hintergründe + Blatt-Video (Pinterest, 14.12.2026)
Vier Hintergrund-Videos (720×1280), nur als Vorlage, nicht kopieren. Kontaktbögen in `ref16-r02-hintergruende/`.
- `pin1` blauer Flüssig-Verlauf mit feinen Licht-Schlieren (Helligkeits-Spanne 29 %, Änderung 3,4 %/s).
- `pin2` weiche diagonale Lichtbahnen auf Grau (Spanne 33 %, 3,0 %/s).
- `pin3` **Blatt-Video**: Raster auf Hellgrau, weiche Licht-/Schattenflecken, zwei Blätter schweben aus gegenüberliegenden Ecken herein.
  Gianluca: **nur das Bewegungsprinzip** übernehmen (nicht Blätter, nicht Farben) → Float-Kurve `src/lib/float.ts`.
  Gemessen: Blatt oben 1 s → 58 % Rest, 3 s → 12 %, 4 s → 3 %; Rotation 31° → 4° bei 3 s, 0,8° bei 4 s; Blatt unten Weg 2 s → 6 %, Rotation früher fertig.
- `pin4` Mesh-Verlauf Orange/Weiss, grosse Flächen wandern langsam (Spanne 49 %, 2,5 %/s).
