# Silvester-Reel «Fresh-Start-Effekt» (Entwurf, noch nicht freigegeben)

Thema gewählt von Gianluca am 18.12.2026. Ziel: online am 30./31.12.2026. Säule **Psychologie/Wissen** (neu gegenüber den letzten 3 Reels).

**Fakt (Quelle):** Dai, Milkman & Riis (2014), «The Fresh Start Effect: Temporal Landmarks Motivate Aspirational Behavior», Management Science 60(10), 2563–2582.
Nach Stichtagen (Wochen-, Monats-, Jahresbeginn, Feiertage, Geburtstag) steigen Google-Suchen nach «diet», Fitnessstudio-Besuche und Zielverpflichtungen. Erklärung der Autoren: Stichtage trennen das «alte Ich» vom «neuen Ich».
Nicht behaupten: Prozentzahlen, «alle», «die meisten Vorsätze scheitern» (nicht aus dieser Quelle).

## Drei Storyboards zur Wahl (Standbilder, keine Credits)
Bilder: `storyboard-A.png`, `storyboard-B.png`, `storyboard-C.png` (Composition `SilvesterStoryboardA/B/C`, `src/reels/silvester/Storyboards.tsx`, Bogen mit `tools/storyboard_bogen.py`, Sätze in `storyboards.json`).
Gelbe Etiketten = später Higgsfield, blaue = Bewegung/Notiz. Platzhalter sind im Code gezeichnet.

| | A «Der Zettel» | B «Die Türen» | C «Die Kurve» |
|---|---|---|---|
| Idee | vergilbter Post-it «Website endlich machen» kommt jedes Jahr mit | Stichtage = Türen in einem Gang, die grösste ist heute | eine Kugel fährt Achterbahn auf der Datenkurve |
| Format | Story mit Hauptfigur | Raum-Reise (eine Kamerafahrt) | Info-Grafik als Welt |
| Look | Nacht am Schreibtisch, Bildschirm-Glühen, Handschrift | dunkel, Violett + Messing, warmes Türlicht | hell: Papier-Raster, Violett; nur Mitternacht dunkel |
| Hook | «Dieser Zettel hängt seit drei Jahren hier.» | «Heute Nacht gehst du durch eine Tür.» | «Am 1. Januar googeln viel mehr Menschen dasselbe Wort.» |
| Humor/Bruch | Februar: der gleiche Zettel hängt wieder | hinter der Tür derselbe Raum | – (eher sachlich, Kugel als Figur) |
| Signature | Zettel faltet sich zur Papierrakete → Feuerwerk über der Stadt | Fahrt durchs Schlüsselloch ins Feuerwerk | Kugel erreicht um 00:00 den Gipfel, Feuerwerk |
| Info-Animation | Kurve auf dem Bildschirm | Lichtkegel unter den Türen als Balken | das ganze Reel ist die Kurve |
| Physik | Kalenderblätter reissen ab, Rakete | Tür schwingt auf | Kugel rollt, wird gebremst, angeschubst |
| Higgsfield (Schätzung) | Post-it-Foto, Schreibtisch-Nacht, Stadt-Silhouette ≈ 3–4 Bilder | Tür-Textur, Gang, alter Mantel, Raum ≈ 4–5 Bilder | Kugel (Glas/Chrom) ≈ 1–2 Bilder, Rest im Code |
| Länge | 8 Szenen, ca. 28 s | 9 Szenen, ca. 28 s | 7 Szenen, ca. 27 s |

Neu in allen drei: Feuerwerk als Signature, Silvester-Endkarte («Guten Rutsch!»).
Bilder ca. 0,75 Credits pro Stück (gpt_image_2_6), genaue Kosten vor der Generierung mit `estimate_*`.

## Offen
- Wahl A, B oder C (oder Mischung)
- Ton: Stimme René + Musik (wie Reel 01 neu) oder nur Musik aus Instagram

## Look-Bilder (21.12.2026, Freigabe Gianluca, 4 Credits, gpt_image_2_6, 9:16)
`assets/silvester/look/` · Übersicht `docs/silvester/look-bilder.png`
- A1 Papierwelt (Diorama aus Post-its, Papier-Feuerwerk, Papierrakete) · job b06af4c7
- A2 Echte Nacht (Post-it am Bildschirm, Feuerwerk im Fenster und gespiegelt) · job d4d51acb
- C1 Glasröhre (leuchtende Kurve als Neon-Glasröhre, Glasmurmel, Funken am Gipfel) · job c5f69ea2
- C2 Luftschlange (Kurve als violette Luftschlange auf Samt, Christbaumkugel, Konfetti, Sekt) · job 2e1cd190
Auflösung nur 752×1344: für das Reel die gewählte Richtung in hoher Auflösung neu generieren.
