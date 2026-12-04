# Ref. 12: Typo-Animation schwarz/weiss (Ben Newton, Pinterest), vermessen 04.12.2026
Aufnahme `505dd8da-Bildschirmaufnahme_2026-12-03_um_11.47.43.mov`, Video quadratisch (Ausschnitt 938×938 bei 176/146), läuft ab 1,27 s (davor pausierter Player). Zeiten ab Videostart, 30 fps.
| Phase | Frames | Gemessen |
|---|---|---|
| A Stapel | 0–10 | Riesenwort angeschnitten, zoomt in 5 Frames von ~3,2× auf ~1,08× (ease-out), dann weich auf 1; Kontur-Kopien ab Frame 1; Zeilen wabern wie eine Fahne und klingen bis Frame ~10 aus |
| halten | 10–24 | 5 Zeilen gefüllt/Kontur im Wechsel |
| B zusammenfallen | 24–33 | Kontur-Zeilen weg (24–29), Zeilen rücken beschleunigend (ease-in) zur Mitte und decken sich, harter Schnitt |
| C Wellen | 33–63 | heller Grund, Wort in 3 Frames wellig, Buchstaben schaukeln (y ± ¼ Buchstabe, ± 11°) |
| D Split | 63–70 | dunkle Fläche fällt von oben auf 50 % (3 % → 50 % in 7 Frames, langsam-schnell-langsam), Oberwort kommt mit, unteres Wort wird nach unten geschoben und gerade |
| VS | 66–78 | V und S gleiten von den Rändern zur Mitte, ease-out (τ ≈ 3 Frames), invertiert auf der Kante |
Umsetzung: `src/motion/M02Typo.tsx` (KONKURRENZ-Stapel → SEITE 2 wellig → SEITE 1 vs SEITE 2), 9:16 mit 17 Zeilen statt 5, Nachtblau/Weiss.
