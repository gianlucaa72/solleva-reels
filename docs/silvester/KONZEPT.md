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

## Stand 21.12.2026 (vor dem Komprimieren)
- Storyboard-Favoriten Gianluca: **A oder C** (B fällt weg). Design der Code-Storyboards überzeugte nicht → Look-Bilder gemacht.
- Empfehlung Claude: **C1 Glasröhre** mit Kurven-Geschichte; A1 Papierwelt knapp dahinter. Mischung möglich (z. B. Zettel-Story im Glasröhren-Look).
- Noch offen: Look-Wahl, Ton (Stimme René + Musik oder nur Musik aus Instagram).
- Bauplan erklärt und vom Nutzer gefragt: 6–8 HQ-Bilder im gewählten Look (Look-Bild als Referenz), Objekte freistellen und im Code animieren (K06-Kamera, Ebenen, Schrift, Ton), 1–3 Kling-Clips für Schlüsselmomente (Murmel am Gipfel, Feuerwerk). Kosten C1 grob 20–35 Credits, jeweils vorher genau nennen.
- Nächster Schritt nach der Wahl: Skript final → Stimme → **5-Sekunden-Stiltest** (Hook + Signature) → Freigabe → ganzes Reel. Ziel online 30./31.12.

## Wahl 21.12.2026: Look C1 + Geschichte C
Zwei weitere C1-Varianten (Freigabe Gianluca, 2 Credits, gpt_image_2_6 mit C1 als Referenz), Übersicht `docs/silvester/look-c1-varianten.png`:
- C1b Über der Stadt (Röhre über nächtlicher Seestadt, Spiegelung im Wasser; sieht nach Luzern aus: Wasserturm, Hofkirche) · job 6d79628c
- C1c Makro (Glasmurmel, darin die Kurve gespiegelt, Gipfel als Bokeh) · job 915a1b90
Video-Preis abgefragt: Standardmodell (seedance_2_6) 35 Credits pro 5-s-Clip → günstigeres Modell suchen oder mehr im Code.
Offen: Ton (Stimme René + Musik oder nur Musik).

## Storyboard C1 (21.12.2026)
- Ton entschieden: **Stimme René + Musik** (wie Reel 01 neu).
- Bogen `docs/silvester/storyboard-C1.png` (8 Szenen, 5 Orte im gleichen Look: Makro, Suchfeld, Messinstrument, Hügel mit Glas-Objekten, Stadt am See). Kacheln mit `python3 -I tools/silvester_c1_storyboard.py <schriften-ttf-ordner> out/silvester/sbC1` (Schriften aus public/fonts mit fonttools in TTF umwandeln), Bogen mit `tools/storyboard_bogen.py … C1`.
- Kamera: K06 durchgehend; harte Wechsel nur Zoom durch die Murmel (1→2), Stakkato (4), Enthüllung (5).
- Higgsfield-Bedarf (Schätzung, je ~1 Credit): Suchfeld aus Glas, Wecker/Kalender/Kerze aus Glas, Glas-Tor, Stadt-Panorama hoch aufgelöst, Makro hoch aufgelöst, evtl. Feuerwerk-Endbild. Video um 00:00 optional (Standardmodell 35 Credits, günstigeres suchen).

## Referenzen Gianluca (21.12.2026): «detaillierter, voller, aber mit Balance»
Zwei Bildschirmaufnahmen (EarnEdits «Gucci», Cypher Hacker «Getting good at editing»):
- Jeder Satz bekommt **einen eigenen Bildmoment**, Wechsel auf der Satzgrenze (ca. 2–3 s).
- **Freigestellte echte Objekte/Figuren** fahren langsam ins Bild (Koffer von unten, Zeppelin, Forscher-artige Figuren), liegen **vor** dem grossen Wort und verdecken es teilweise (Tiefe).
- Grosse Wörter bauen sich Wort für Wort auf, Grössenkontrast (klein «it's about how», gross «you absorb»), kleine Untertitel-Zeile.
- **Atempausen:** Zwischendurch eine Seite **nur Schrift** (grün-rote Streifen, schwarze Seite) oder eine kleine Figur in viel leerem Raum (Silhouette).
- Kleine Details: Sticker poppt aufs Wort («had written it off»), Klappzähler 30→33, Objekte treiben am Rand, Mini-Bild im Kasten, dünne Linien/Labels.

## Storyboard Version 2 (21.12.2026, nach Referenzen)
- 7 freigestellte Objekte generiert (Freigabe Gianluca, 7 Credits, gpt_image_2_6, transparenter Hintergrund, 1k): `assets/silvester/objekte/` waage, forscherin, wecker-kaffee, kalenderblatt, toertchen, ballon-2027, massband (Reserve). Jobs 35b22f16, 6d9f16de, fff53eea, e031a917, b4a30ce0, 2868e81c, 51004864.
  - Wecker zeigt «MONDAY» (englisch) → bei der HQ-Version deutsch oder ohne Schrift.
- Bogen `docs/silvester/storyboard-C1-v2.png` (11 Szenen; Schlüssel `C1v2` in storyboards.json). Skript `tools/silvester_c1_storyboard.py` (jetzt Version 2).
- Rhythmus: W · W+O · O · **S** · O O O · **S** · W · W · O · O(Code) · S (W = Glaswelt, O = Objekt, S = nur Schrift). Kleine Untertitel-Zeile durchgehend.
- Skript leicht angepasst: «Und nicht nur an Neujahr.» als eigene Schrift-Seite, «Das hat einen Namen: der Fresh-Start-Effekt.» als eigene Schrift-Seite.

## Stimme (21.12.2026)
- ElevenLabs eleven_v4, René Deutschmann, 2 Takes (ca. 0,11 USD): `assets/silvester/stimme/take-a.mp3` (27,6 s), `take-b.mp3` (27,9 s, etwas langsamer). Wortzeiten `take-a-woerter.json`, `take-b-woerter.json` (Regie-Tags entfernt). Flow XDRGYOq1r6LqGCdd35tU.
- Pegel geprüft: an den Pausen-Tags Stille. Kurzes Geräusch vor «Diät» (A 4,58–5,0 s; B ähnlich) und vor «Und nicht nur» (A 7,58 s, B 7,82 s), vermutlich Atem → Gianluca prüft per Ohr. Scribe-Gegenprobe liefert bei generierten Takes nur den Eingabetext, taugt hier nicht.
- Anker Take A: «Diät» 5,01 · «Forschende» 5,97 · «Neujahr» 8,48 · «montags» 9,52 · «Monatsersten» 10,60 · «Geburtstag» 12,12 · «Fresh-Start-Effekt» 14,80 · «Stichtag» 16,48 · «neues Ich» 18,08 · «Schwung» 19,28 · «Nutz ihn» 20,40 · «nachlässt» 21,84 · «Nächsten Montag» 22,80 · «Folge» 25,42 · Ende 27,68.

## Skript v2 «Das Datum ändert sich. Du nicht.» (23.12.2026)
Gianluca: Stichtage bringen allein nichts, Motivation hält wenige Wochen; es braucht eine Lektion. Neues Skript (9 Szenen + Endkarte) mit Skill-Regeln (Touch/Button-Interaktion in UI-/CTA-Szenen, Float für schwebende Objekte, ein harter Schnitt, zwei Übergangsarten, jede Schrift-Idee einmal) → Tabelle in `docs/silvester/SKRIPT.md` (v2). Die zwei Takes von v1 sind verworfen.
5 Bilder (Freigabe, 5 Credits, gpt_image_2_6): `objekte/forscherin-doku.png` (A, dokumentarisch, ca. 50, Lesebrille) · `objekte/forscher-doku.png` (B, Bart, Notiz) · `objekte/laufschuhe.png` · `objekte/wecker-kaffee-v2.png` (ohne Schrift) · `look/c1d-glastreppe.png` (Treppe + Gipfel, C1 als Referenz). Jobs 4128592f, 68c93eca, cf12ab2a, c1ac18c5, 40cd068d. Übersicht `docs/silvester/objekte-v2.png`.
- Gewählt: **Forscher B** (`objekte/forscher-doku.png`). Violett nur als Akzent, nicht überall (neue Regel in CLAUDE.md).

## Stimme v2 (23.12.2026)
- 2 Takes René zu Skript v2 (ca. 0,14 USD): `assets/silvester/stimme/v2/take-a.mp3` (32,2 s), `take-b.mp3` (33,0 s), Wortzeiten `take-?-woerter.json`.
- Pausen gemessen: Take B hat vor «Das Problem» 0,74 s Pause und Stille um «Du nicht.» (−76/−83 dB) → trägt den harten Schnitt. Take A spricht fast ohne Pause von «neues Ich» in «Das Problem» (0,18 s).
- Empfehlung Claude: Take B. Mit Endkarte ≈ 34–35 s (Zielmass 30–35 s, notfalls atempo +3 %).

## Stiltest v1 (23.12.2026, Take B 0–5,8 s, ohne Credits)
- Code `src/reels/silvester/Stiltest.tsx`, Komposition `SilvesterStiltest` (Prop `rahmen` = Safe-Zone). Abgabe `docs/silvester/stiltest-v1.mp4` (−14,8 LUFS, Peak −3,9 dB).
- Ablauf: «1. JANUAR» steht bei 0,5 s (Prägung) → auf «googeln» leuchtet in der Murmel ein Suchfeld → K06-Kamera fährt durch das Glas (Zoom-Through) → «viel mehr Menschen»: 7 kleine Suchfelder mit Person, alle mit demselben verdeckten Wort (4 Punkte pulsieren auf «dasselbe Wort») → «Diät.»: Feld tippt, alle springen auf «Diät», Finger drückt «Suchen» (Squish 94 %, Ripple, Knopf leuchtet) → kleine Felder fliegen ins grosse, Glasröhre leuchtet als Kurve von links nach rechts auf, Funken am Gipfel → «DIÄT.» zündet als Neon-Röhre (neue Schrift-Idee) → Waage schwebt vor die Kurve (Float).
- Ton: swish-03 (Hook), whoosh-01 (Zoom-Through), papier-02 (Felder), tippen-01, klick-03 (Druck), swish-04 (Kurve). Bilder noch 1k (Upscale), Final in 2k.

## Look-Wechsel (23.12.2026, nach Ref. 13)
Gianluca ist mit dem Stiltest v1 nicht zufrieden: wirkt nach KI. Entscheid: C1 (Neon-Glas) verworfen, Story/Skript v2 und Stimme Take B bleiben. Neuer Look im Look-System «Solleva Editorial» (Skill). Rauch-Wechsel: beides testen (Gratis-Stock und Higgsfield-Video, Kosten vorher).

## Storyboard «Editorial» (23.12.2026)
Look-Karte Kalenderrot, 3 Bildideen pro Satz, neues Storyboard, Bildliste mit Kosten und Stiltest-Vorschlag: `docs/silvester/LOOK-UND-STORYBOARD.md`. Wartet auf Freigabe von Gianluca. Keine Credits verbraucht.
