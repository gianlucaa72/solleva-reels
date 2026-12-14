# Reel 2 «Vier Schichten» (Entwurf v0, 11.12.2026, wartet auf Freigabe)

Inhalt aus dem alten Reel «Vier Schichten v1» (gut), Aufbau neu nach dem Konzept von Reel 01 neu
(eine Hauptfigur, K06-Kamera, Bild-Pointe, René, natürliche Sounds, Musik unter der Stimme).
Referenzen: `docs/referenzen/ref13-r02-karten.md`.

## Entscheide (Gianluca, 11.12.2026)
- Idee 1: **Stapel, der ohne die unsichtbare Glasplatte zusammenbricht**
- **Hell**: Studio Hellgrau, Akzentfarben nur auf den Karten
- Hook als **Bogen** (Ref. B), danach Stapel (Ref. A)
- Beispiel bleibt **«Dein Gym», Olten**
- Nah an den Referenzen: **drehende Elemente, die sich verwandeln**, **ein grosses Item im Fokus + Schrift dazu**

## Stil-Steckbrief
- **Welt (eine fürs ganze Reel):** Studio Hellgrau `#E3E4E6`, Boden-Verlauf nach `#B8BABE`, weiches Oberlicht, das langsam wandert; echte Schatten unter den Karten. Keine Hintergrund-Wechsel.
- **Hauptfigur:** der Karten-Stapel der Gym-Seite (4 Karten = 4 Schichten).
  - Karte 1 MARKE: Violett `#6C3FD4`, weisse Logo-Kachel «DEIN GYM.»
  - Karte 2 STRUKTUR: Papier `#F6F5FC` mit Raster, Tinte `#14123A`
  - Karte 3 HANDLUNG: Tinte `#14123A`, Button in Violett
  - Karte 4 DAS UNSICHTBARE: **Glas** (Lichtbrechung, Kantenlicht, fast unsichtbar auf Grau)
  - Option: ein warmer Signal-Akzent (z. B. Gelb wie Ref. A) für eine Karte, falls dir das Violett/Weiss/Tinte zu ruhig ist
- **Schrift:** Archivo 900 breit, Versalien, Schlüsselwort **auf** der Karte (Ref. A). Nebeninfos JetBrains Mono, getippt (Ref. D). Pro Moment eine eigene Schrift-Idee (siehe Skript).
- **Kamera:** K06, eine Bahn: Bogen → Stapel → nach unten zur Glasplatte → Rückfahrt. Keine harten Schnitte; einziger Bruch = Zusammenbruch.
- **Übergänge (Ref. A + D):**
  - **Stapel-Wechsel**: vorderste Karte fällt nach unten weg (ease-in, ~12 Frames), Stapel rückt auf (Heavy, 24–30 Frames)
  - **Flip-Morph**: Objekt dreht sich auf die Kante, auf der Kante wird es zum nächsten Objekt, dreht zurück (~15 Frames)
  - **Aufklappen**: Lichtebenen klappen aus der Glasplatte auf (Ref. D, Bildschirm um den Edelstein)
- **Stimme:** René (ElevenLabs `muSxG4dqYjBCkbpXqbEl`, `eleven_v4`), ein Take + Scribe-Wortzeiten.
- **Musik:** unter der Stimme wie Reel 01 neu, eher leichter/heller als «Museum Light» (Gianluca wählt).
- **Sound (nur natürlich):** Karton gleitet/fällt (Stapel-Wechsel), weicher Luft-Swish auf jeden Flip, Glas gleitet auf Karton (Platte rausziehen), Karten-Stapel bricht zusammen (dumpf, papierig, kein Knall), Luft rückwärts (Rücklauf), Glas rastet satt ein. Keine Klick-Serien.
- **Neu gegenüber den letzten 3 Reels:** helles Karten-Studio, Flip-Morph, Stapel-Mechanik, Glas-Physik-Kollaps mit Rücklauf.

## Skript v0 (≈ 60 Wörter, Ziel ≈ 25–28 s mit René)
| # | Satz | Schlüsselwort | Grosses Item / Bild | Drehung · Verwandlung | Schrift-Idee |
|---|---|---|---|---|---|
| 1 | Jede gute Website hat **vier** Schichten. | VIER | Gym-Seite steht schräg im Studio und **fächert sich in einen Bogen aus 4 Karten** (Ref. B) | Karten drehen um ihre Achse in den Bogen | riesige «4» auf der vordersten Karte, ab Frame 0 (Hook ≤ 0,8 s) |
| 2 | Die wichtigste siehst du **nie**. | NIE | Bogen dreht weiter, die 4. Karte kommt nach vorn: **Glas**, kaum sichtbar, nur Lichtkante | Bogen schliesst sich zum **Stapel** (Ref. A) | «NIE» sandgestrahlt ins Glas (Gravur) |
| 3 | Eins: die **Marke**. Zwei Farben, zwei Schriften, echte Bilder. | MARKE | Logo-Kachel «DEIN GYM.» gross → Farbkarten → «Aa» → Foto | **Flip-Morph**: Kachel dreht auf die Kante → kommt als Farbkarten-Fächer zurück → dreht → «Aa»-Karte → Foto-Karte (Physik: Karten landen mit Gewicht) | «MARKE» als Prägung auf der violetten Karte |
| 4 | Zwei: **Struktur**. In fünf Sekunden ist klar, was du anbietest. | STRUKTUR | Stapel-Wechsel → Papier-Karte, **Stoppuhr** als Held zählt 0:00 → 0:05 | Seiten-Kacheln **sortieren sich selbst** ins Raster, während die Uhr läuft | Raster-Wort: «STRUKTUR» setzt sich aus Kacheln zusammen |
| 5 | Drei: ein **Knopf**. Anrufen, buchen, fertig. | KNOPF | Stapel-Wechsel → Tinte-Karte, **3D-Button** «Probetraining buchen» gross | Tap drückt (Squish) → Button **dreht auf die Kante und wird zum Handy** (Ref. D) mit «Termin angefragt ✓» | «KNOPF» als Etikett/Prägeband auf dem Button |
| 6 | Und vier? Liegt **darunter**. | DARUNTER | Kamera fährt am Stapel hinunter, unter die drei Karten: die **Glasplatte** trägt alles | – (Fahrt, Licht fällt durchs Glas) | ruhig: steht einfach da |
| 7 | Schnell laden. Lokal gefunden werden. **Datenschutz**. | DATENSCHUTZ | Glasplatte als Held, drei Lichtebenen **klappen aus dem Glas auf**: Ladebalken 1,0 → 2,9 s · Pin mit ★★★★★ «Gym · Olten» · Schloss «revDSG ✓» | Aufklappen (Ref. D) | Nebeninfo getippt: «Über 3 s Ladezeit: mehr als die Hälfte springt ab. Quelle: Google» |
| 8 | Fehlt sie … | – | Hand/Cursor **zieht die Glasplatte heraus** | **Signature / Bruch**: Stapel kippt, Karten fallen und rutschen aus (Physik, Simulation wie Pin) | keine Schrift, nur Ton |
| 9 | … **fällt** alles. | FÄLLT | Karten liegen durcheinander, kurze Stille | – | «FÄLLT» als einzelnes Wort, fällt mit den Karten und bleibt schief liegen |
| 10 | Erst alle vier zusammen bringen **Anfragen**. | ANFRAGEN | **Rücklauf**: Karten fliegen zurück, Glas rastet ein, Stapel steht und dreht sich zur fertigen Seite im Handy; «+ Neue Anfrage»-Kärtchen landen | Flip vom Stapel zur Website | «ANFRAGEN» fliegt aus der Tiefe (einziger auffälliger Einflug) |
| 11 | Folge für mehr. | – | Endkarte Solleva (fest), dann fächert der Stapel zurück in den **Bogen** = erstes Bild (Loop) | Bogen-Fächer | Endkarte «Folgen» → «Folge ich ✓» |

**Bruch-Moment:** 8–9 (Zusammenbruch + Stille). **Signature-Moment:** Glasplatte rausziehen, Kollaps, Rücklauf.
**Physik-Momente:** Farbkarten landen (3), Stapel-Wechsel (4, 5), Kollaps (8–9), Einrasten (10).

## Fakt (geprüft)
Google, «The Need for Mobile Speed» (Sept. 2016) und Think with Google «Mobile page speed new industry benchmarks» (2017):
**53 % der mobilen Besuche werden abgebrochen, wenn die Seite länger als 3 Sekunden lädt.** Formulierung im Reel: «mehr als die Hälfte», Quelle «Google» im Bild.
Hinweis: Die Zahl ist von 2016 (Google-Analytics-Benchmark), wird aber weiter von Google zitiert.
- https://blog.google/products/admanager/the-need-for-mobile-speed/
- https://thinkwithgoogle.com/intl/en-gb/marketing-strategies/app-and-mobile/mobile-page-speed-new-industry-benchmarks

Datenschutz nur als Hinweis («revDSG ✓», sauber), keine Rechtsberatung.

## Herkunft der Bilder
- Code (Remotion): Studio, Karten, Stapel-Mechanik, Flip-Morph, Stoppuhr, Raster, Button, Handy, Ladebalken, Pin, Schloss, Physik.
- Higgsfield (erst nach Freigabe, Kosten mit `estimate_*` vorher): Hero-Foto Krafttraining (Gym), Trainer-Foto für «echte Bilder», evtl. Glasplatte als echtes Material-Bild (Lichtbrechung). Geschätzt 3 Bilder × 2 Varianten ≈ 4,5 Credits.
- ElevenLabs: Stimme René; Kollaps- und Glas-Sounds evtl. als Sound-Effekte (Prompt von Claude, Nutzer generiert).

## Nächste Schritte
1. Freigabe Skript v0 (Sätze, Reihenfolge, Pointe)
2. Storyboard als Standbilder (Remotion `still`, Safe-Zone-Rahmen, Platzhalter für Higgsfield)
3. Stimme René (ein Take) + Wortzeiten → Zeitleiste
4. 5-Sekunden-Stiltest: Bogen → Stapel → erster Flip-Morph
5. Ganzes Reel, Mix, Abgabe, Logbuch

## Storyboard v1 (11.12.2026)
`docs/r02/storyboard-v1.jpg`, Composition `R02Storyboard` (`src/reels/r02/Storyboard.tsx`, Bausteine in `src/reels/r02/Look.tsx`), 16 Bilder mit Safe-Zone-Rahmen. Zeiten geschätzt (noch keine Stimme). Gelb gestrichelt = Higgsfield-Platzhalter.
Ladezeit als **Diagramm**, zwei Optionen (Bild 11/12):
- **A Kreis 53 %** (Ladebalken läuft über 3 s, wird rot, Kreis füllt sich): Quelle Google 2016, direkt belegt.
- **B Kurve** Absprung-Risiko gegenüber 1 s: +32 % bei 3 s (Think with Google), +90 % bei 5 s, +123 % bei 10 s (Google/SOASTA, nur über Deloitte «Milliseconds Make Millions» belegt).

## Freigabe Storyboard v1 + Stimme (11.12.2026)
- Diagramm **Option A (Kreis 53 %)** gewählt. René spricht den Satz mit: «Lädt sie länger als drei Sekunden, ist mehr als die Hälfte weg.»
- Stimme René (`muSxG4dqYjBCkbpXqbEl`, `eleven_v4`), 2 Takes über das ElevenLabs-MCP (Flow «Solleva Reel 2 Vier Schichten – Stimme René»):
  `assets/r02/stimme/take-a.mp3` (33,3 s) und `take-b.mp3` (32,7 s, etwas straffer), Wortzeiten `take-?-woerter.json` (aus der Generierung, Tags entfernt).
  Regie-Tags nicht gesprochen (Pausen gemessen < −76 dB). Hörproben: `docs/r02/stimme-take-a.mp3`, `stimme-take-b.mp3`.
- Anker Take B: «vier» 1,44 · «NIE» 4,16 · «Marke» 5,84 · «Struktur» 10,40 · «Knopf» 15,12 · «darunter» 19,36 · «Datenschutz» 22,40 · «Hälfte weg» 25,92 · «Fehlt sie» 26,96 · «fällt alles» 28,08 · «Erst alle vier» 29,12 · «Anfragen» 30,80 · «Folge» 31,72 · Ende 32,72.

## Storyboard v2: Weltwechsel (Wunsch Gianluca: nicht zu einfarbig, Ref. C dunkel → hell, Punkt → Knöpfe)
`docs/r02/storyboard-v2.jpg`, Zeiten nach Take B. Komponente `Welt` (`src/reels/r02/Look.tsx`, Töne hell/lavendel/raster/baender/nacht/weiss), `Kapsel`, `Baender`.
| Abschnitt | Welt | Bewegung |
|---|---|---|
| Bogen + Marke (0–9,6 s) | Studio mit Lavendel-Licht | Licht wandert |
| Struktur (9,7–14 s) | Studio mit feinem Raster | Raster läuft langsam diagonal |
| Knopf (14–18 s) | Studio + **Farbbänder** (Violett, Lavendel, Gold) wie Ref. C | Bänder wischen durch |
| «Und vier? darunter» bis «fällt alles» (18–29 s) | **Nacht** (Kamera taucht unter den Stapel), Glas leuchtet, Bodenlinie violett, Staub | Glas-Glanz, Staub schwebt |
| «Erst alle vier zusammen» (29,1 s) | harter Schnitt ins **Weiss** (Ref. C) | **Punkt → Kapsel**: ✓ Marke, ✓ Struktur, ✓ Knopf, ✓ Fundament, je ein Punkt, der sich zur Kapsel zieht, Text tippt |
| «Anfragen» + Endkarte | Weiss | Kapseln falten sich ins Handy, «+ Neue Anfrage» landen; Loop zurück in den Bogen |
Der Rücklauf nach dem Kollaps fällt weg: die Kapseln **sind** der Wiederaufbau (4 Schichten als 4 Knöpfe).
Option: 0,4–0,6 s Pause vor «Erst» in der Zeitleiste, damit der Schnitt ins Weiss atmen kann (Ref. C: Punkte im Abstand von ~0,6 s).

## Stand 11.12.2026: Stimme gewählt, Stiltest v1
- **Stimme: Take B** gewählt. Vor «Erst alle vier» sind 0,5 s Pause eingefügt (Schnitt bei 29,09 s, an der leisesten Stelle) → `assets/r02/stimme/take-b-pause.mp3` (33,18 s) und `take-b-pause-woerter.json` (Wörter ab 29,09 s um +0,5 s verschoben).
- **Stiltest v1** (`R02Stiltest`, 0–8,5 s): Bogen fächert auf mit «4» → Bogen dreht, Glaskarte kommt vor mit «NIE» → Bogen schliesst sich zum Stapel → Stempel «MARKE.» mit Logo-Kachel → Flip-Morph zu den Farbkarten 60/30/10 → Aa-Schriftkarten. Abgabe `docs/r02/stiltest-v1.mp4` (auf −14 LUFS normalisiert).
- **Dunkle Szenen:** Gianluca findet das Navy billig. Die Farbprobe (`R02Farbprobe`, `docs/r02/farbprobe.jpg`) zeigt drei Alternativen mit Lichtkegel und Boden: A Violett satt, B Graphit mit Spot, C Bernstein warm. **Gewählt: A Violett satt.**

## Reel v1 (11.12.2026): Stiltest freigegeben, Welt A Violett satt
Composition `R02Reel` (`src/reels/r02/Reel02.tsx`, 1050 Frames = 35 s, Stimme Take B mit Pause).
- **Anfang neu nach Feedback** («bis 5 s zu wenig Bewegung, Karten sehen strange aus»), Ref. B genauer:
  **Rad** aus 11 grossen Karten (820 × 520, ≈ 76 % Bildbreite) wie Speichen um einen Mittelpunkt weit links (−640, 980), r 1200, 13° Abstand, endlos;
  dreht ab Frame 0 schnell an und bremst, bis die «4» auf «vier» in der Mitte landet; danach Drift wie Ref. B. Die mittlere Karte liegt oben.
  Keine rotateY-Schräge mehr (wirkte verzerrt), keine Überschrift über dem Bild: Text steht auf den Karten (Ref. A).
  Karten = echte Website-Abschnitte von «Dein Gym» (Hero, Kurse heute, Styleguide, Standort, Bewertung, Preise, Team) + die 4 Schicht-Karten.
- Ab 4,6 s unverändert wie Stiltest (Stapel, MARKE, Flip-Morph), dazu «echte Bilder»: Foto fällt aufs Moodboard (**Platzhalter**, Higgsfield-Foto nach Freigabe).
- Stapel-Wechsel nach Ref. A: vorderste Karte fällt (ease-in 14 Frames), Stapel rückt auf (Heavy 26). STRUKTUR (Stoppuhr 0:00 → 0:05, Kacheln sortieren sich ins Raster), KNOPF (Tipp, Flip-Morph Knopf → Handy, «Termin angefragt»).
- «Und vier?»: Rücklauf (gefallene Karten fliegen zurück), Stapel legt sich flach als Schichten, Glas «darunter», Welt wird **Violett satt**.
  Glas als Held: Ladezeit, Lokal, Datenschutz steigen aus dem Glas; Ladezeit dreht sich zur grossen Karte (3,2 s, Kreis 53 %, Quelle Google 2016).
- «Fehlt sie …»: Glas gleitet raus, Schichten stürzen (Schwerkraft), «FÄLLT.» bleibt schief liegen → harter Schnitt ins Weiss: Punkt → 4 Kapseln, «ZUSAMMEN.», «ANFRAGEN.» (einziger Einflug), Handy mit «+ Neue Anfrage», Endkarte «Folge für mehr» → «Folge ich ✓».
- Abgabe ohne Musik: `docs/r02/reel02-v1.mp4` (−14 LUFS). Musik wählt Gianluca.

## Runde 1 nach v1 (13.12.2026)
- **Übergangs-Regeln** (Match-Cut Standard, Lichtlinie/Riss max. 2×, nie zwei Szenen halbtransparent übereinander) in `CLAUDE.md` und Skill eingetragen. Solleva fest, Kunden: Regel 3 immer, 1+2 als Option.
- **Foto «echte Bilder»** freigegeben und generiert: Higgsfield `gpt_image_2_6`, 4:5, 2 Varianten, 2,5 Credits → `assets/r02/foto/trainerin-a.png`, `trainerin-b.png` (Vergleich `docs/r02/foto-varianten.jpg`).
- Umbau v2: Gianluca schickt ca. 8 Prompts nacheinander, die einzeln umgesetzt werden. Musik wählt Gianluca über ElevenLabs.

## v2, Prompt 1 (13.12.2026)
- **Fix 1 (0:04–0:06):** Rad zieht sich in 0,7 s (Heavy) auf die «4»-Karte zusammen, diese fliegt ins Zentrum, richtet sich gerade aus und dreht sich halb um die Hochachse: Rückseite = MARKE-Karte. Wechsel auf der Kante, keine Blende. Struktur/Knopf/Glas gleiten nach der Landung hinter ihr hervor.
- **Fix 2 (0:18–0:20):** Rücklauf und Doppel-«MARKE» entfernt. Knopf-Stapel zieht sich in 0,4 s zum hellen Lichtpunkt zusammen, Punkt schiesst hoch, Spotlight-Kegel öffnet die lila Bühne (Wischblende per Kegel, keine Überblendung). Glasplatte «04 Fundament» fällt flach ins Licht und landet auf «darunter». Schichten 1–3 kommen erst zum Sturz (Frame 794) von oben zurück.
- Vorschau: `docs/r02/v2-vorschau-0m02-0m08.mp4`, `docs/r02/v2-vorschau-0m16-0m22.mp4`.
- **Nachbesserung Stapel:** Zusammenziehen landet in der Bildmitte (nicht mehr oben links ausserhalb). Fächer hat jetzt eine feste Lage wie ein echtes Deck (Glas liegt immer über Struktur), dadurch springt die Glaskarte beim Drehen nicht mehr durch die andere Karte. «Die wichtigste siehst du» steht rechts oben auf der Glaskarte.
- **Prompt 2, Knopf-Szene (0:15–0:18):** Klick staucht den Knopf in 100 ms auf 96 % und federt zurück. Ab «buchen» streckt er sich in 0,5 s (Heavy) zum Handy-Screen, das Lila des Knopfs wird der Header, das Label wandert als Pille hinein. «Termin angefragt» ploppt aus der Knopf-Mitte (Land-Kurve, Overshoot 1,06). Der Flip (rotateY) ist entfernt. Vorschau `docs/r02/v2-vorschau-0m14-0m19.mp4`.
- **Prompt 3, Übergang MARKE → STRUKTUR (0:09–0:10):** Der ganze Stapel (Marke vorne) zieht sich in 0,3 s (Heavy) vertikal zu einer hellen Lichtlinie zusammen, 5 Frames Pause (Linie breitet sich leicht aus), dann reisst sie in der Mitte auf: zwei Lichtränder öffnen sich nach oben/unten (0,5 s Whip, Ränder werden mit dem Tempo länger, Inhalt leicht unscharf). Im Spalt erscheinen Struktur-Stapel und Raster-Welt (keine Überblendung mehr). Licht: Weiss mit Lavendel-Glut. Signatur Lichtlinie/Riss: 1. Einsatz (max. 2×). Sounds: Luftzug, leiser Riss, Doppel-Swoosh. Vorschau `docs/r02/v2-vorschau-0m08-0m13.mp4`.
- **Prompt 4, nach «FÄLLT.» (0:28–0:31):** Kamera-Ruck 3 Frames beim Aufprall von «Fällt.» (Boom jetzt auf dem Aufprall), 3 Frames fast Schwarz (#07060F) vor dem Schnitt, hart Weiss: lila Punkt in der Mitte pulsiert, wird zum Plus-Knopf (gleitet nach unten). 4 Klicks (95 %, federt zurück), je eine Pille wächst heraus (Marke, Struktur, Knopf, Fundament), ältere rücken hoch. Sounds ohne Klick-Serie: Pop (Punkt), 1 Klick, Swish, Pop. Vorschau `docs/r02/v2-vorschau-0m28-0m34.mp4`.
- **Prompt 5, Schluss langsamer:** Pause im Satz («vier | zusammen») klang geschnitten (René spricht den Satz ohne Stille) → verworfen. Jetzt `take-b-pause3.mp3`: +0,8 s in der echten Stille vor «Erst» (Schnitt 29,30 s) und +1,0 s in der echten Stille vor «Folge» (Schnitt 32,05 s); Wortzeiten `take-b-pause3-woerter.json`. Reel 36,8 s (1105 Frames). «Fällt.» liegt länger, Schnitt ins Weiss bei Frame 890, Plus-Knopf klickt schon in der Stille, Pillen alle 0,37 s, Chips alle 0,47 s, Endkarte ~1,8 s. Vorschau `docs/r02/v2-vorschau-0m28-ende.mp4`.
- **Prompt 6, ZUSAMMEN → ANFRAGEN (0:32):** Blur-Wechsel und Pillen-Fade entfernt. 3 weiche Lichtlinien (Lavendel-Weiss, Violett, Lavendel) wischen diagonal von links oben nach rechts unten (0,5 s, gleichmässige Kurve). Vor der vordersten Linie liegt die alte Szene (wird 140 px mitgezogen), dahinter «bringen / ANFRAGEN.» mit dem Handy (Wischblende, keine Transparenz). Pillen ziehen sich kurz vor der Linie zu Punkten zusammen und fliegen im Bogen auf «Probetraining buchen» im Handy (Knopf leuchtet je Punkt kurz auf); danach die 3 «+ Neue Anfrage»-Chips. Vorschau `docs/r02/v2-vorschau-0m31-0m35.mp4`.
- **Prompt 7, Kamera über das ganze Video:** Gesamt-Kamera über allem (zusätzlich zur K06-Fluss-Kamera im dunklen Teil): Dauer-Drift aus zwei langsamen Sinus je Achse (max. ~2,5 px), Push-in 100 → 103 % pro Szene (gleichmässig), in jedem Übergang weich zurück auf 100 %. Grosse Übergänge mit kurzer Fahrt + Neigung (Glockenkurve, ohne Ruck an Anfang/Ende): 2 Riss (rotateX +3,2°, leicht hinein), 4 Spotlight (rotateX −3,5°, folgt dem Punkt nach oben), 5 Weiss (kommt mit 4° Neigung an und setzt sich mit Land-Kurve). Randabdeckung über Skalierung während der Neigung. Ganzes Video: `docs/r02/reel02-v2.mp4`.
- **Drei Korrekturen (13.12.):**
  1. **0:05,4 «4» → MARKE:** kein leerer Frame mehr. Die «4»-Karte dreht sich um die Y-Achse (Heavy, 18 Frames), ihre Rückseite ist direkt die fertige MARKE-Karte (dasselbe Objekt, kein Schnitt).
  2. **0:14,5 STRUKTUR → KNOPF:** kein Kartentausch. Die 6 Kacheln saugen sich zu einer Kachel zusammen (12 Frames), dunkle Tinte wächst aus der Kachel über Karte und Hintergrund, die Kachel morpht zum Knopf «Probetraining buchen» («Training» rollt raus, neue Beschriftung rollt rein). «KNOPF.» kommt mit dem Knopf, die dunkle Karte ist nie leer.
  3. **0:34,3 Handy → Solleva:** kein Crossfade. Der lila Knopf im Handy wächst zum «Folge für mehr»-Knopf (Heavy, 18 Frames), Handy und Chips fallen weg (11 Frames, schneller als der Einstieg), «ANFRAGEN.» fährt nach oben raus, «Solleva» und «@solleva.ch» steigen aus einer Maske. «Folge ich ✓» steht 2 s (Reel jetzt 1115 Frames).
  Vorschauen: `docs/r02/v2-fix-vorschau-0m03-0m08.mp4`, `-0m13-0m17.mp4`, `-0m33-ende.mp4`.
- **Prompt 8, KNOPF → Spotlight (0:18,3):** weisser Zwischenschritt mit Wellenlinien (Welt «baender», mit gelber Linie) entfernt; die Tinte aus der Kachel deckt jetzt die dunkle Welt «nacht» auf. Die KNOPF-Karte zieht sich auf dunklem Grund zu einem hellen lila Lichtpunkt zusammen (8 Frames), der Punkt schiesst hoch (5 Frames) und öffnet die lila Bühne als Spotlight (11 Frames): zusammen 24 Frames = 0,8 s. Keine gelben Elemente. Vorschau `docs/r02/v2-fix-vorschau-0m17-0m21.mp4`.

## v3: auf ca. 30 s gestrafft (14.12.2026)
- Länge kam von der Stimme (Take B mit Pausen 35 s gesprochen), nicht von toter Zeit im Bild. Gianluca wählte: **Stimme neu generieren**.
- **Take D** (René `muSxG4dqYjBCkbpXqbEl`, `eleven_v4`, Flow «Solleva Reel 2 Vier Schichten – Stimme René», Tags `[energetic] [quickly]`, «…» durch «—» ersetzt, `[short pause]` entfernt): 29,0 s. Take C (28,9 s) liegt daneben. Dateien `assets/r02/stimme/take-c.mp3`, `take-d.mp3`, Wortzeiten `take-?-woerter.json`.
- `take-d-pause.mp3` (30,06 s): +0,5 s in der echten Stille vor «Erst» (25,73 s, −89 dB) für Aufprall → Ruck → 3 Frames Schwarz → Weiss; +0,6 s vor «Folge» (28,00 s, −88 dB), damit die drei «+ Neue Anfrage»-Chips je ≥ 0,6 s stehen. Wortzeiten `take-d-pause-woerter.json`.
- Zeitleiste neu (`T` in `Reel02.tsx`), Zwischenmarken und Kamera-Wegpunkte über die Wortanker umgerechnet.
- Riss: graue Fläche mit Linie jetzt 3 Frames (Karte bleibt länger Karte, Pause 1 Frame, Riss öffnet sofort sichtbar, 13 Frames).
- Fundament ca. 6,3 s («Schnell» bis «Hälfte weg»): Zeilen 0 / 0,27 / 0,47 s, 53 % steht ca. 1 s, Bildunterschrift erscheint mit der Ladezeit-Karte (steht 2,9 s).
- Plus-Klicks alle 0,2 s, Lichtlinien-Wisch ab «bringen», Chips 0 / 0,17 / 0,33 s nach dem letzten Punkt, «Folge ich ✓» 1,5 s.
- Abgabe `docs/r02/reel02-v3.mp4`: **32,1 s** (962 Frames), −14 LUFS.

## Design-Durchgang (14.12.2026, Ref. 15: drei Pinterest-Videos, nur Look)
Animationen und Timing unverändert. Standbilder: `docs/r02/design-durchgang/`.
1. Titel flach: `wortHell`/`wortDunkel` ohne Prägung/Schatten, Laufweite −1,5 % (`TITEL_LAUFWEITE`).
2. Lila-Bühne: fast flaches Dunkel-Lila `#2A1B5C` → Rand `#241653` (ΔL* 2,7), kein Spot, kein Lichtkegel, kein Glas-Glow. Ebenen und Ladezeit-Karte x 250–830, innerhalb der Glaskante.
3. Linien-Icons (`Icon` in `Look.tsx`, 24er-Raster, Strich 1,5, alle 36 px): Pin, Schloss, Stern, Haken. Sterne Lila auf Hell, Weiss auf Dunkel; kein Gelb.
4. Lila nur für Knopf, aktive Kachel, Haken, aktiven Preis. Marke-Karte und Rad-Karten neutral (Graphit, Weiss, Hellgrau); Knopf-Welt neutral dunkel; Stoppuhr-Ring Tinte.
5. Texte linksbündig: Bildschirm-Kante `KANTE = 108`, auf den Karten je Szene (`KANTE_MARKE/STRUKTUR/KNOPF`), mit `r02BildX` gegen den Kamera-Zoom geprüft (≥ 86 px). Endkarte linksbündig.
6. «04 · ???» entfernt, «Dein Gym · Olten» einzeilig, Mono-Labels mind. 28 px (in `mono()` erzwungen).
7. Handy-Screens: dunkler Kopf mit Headline + lila Knopf, Foto (trainerin-a), 2 Textzeilen.
8. Filmkorn: `Filmlook korn={0.25}` (Overlay-Rauschen, Abweichung pro Pixel meist < 3 %), Vignette 0,06, kein Flackern.
- Nachtrag (Gianluca): Endkarte wieder zentriert, statt der Schrift «Solleva» das Logo (`assets/brand/solleva-logo-fuer-hell.png`, Signet + Wortmarke, 620 px breit) über dem Knopf. Abgabe: `docs/r02/reel02-v4.mp4` (32,1 s, −14,1 LUFS, Spitze −1,4 dBFS).

## v5 (14.12.2026): Sound-Design neu + drei Musik-Vorschläge
- Problem: swish-06 lief 6× (auch beim Zusammenfächern der Karten), pop-04 4×. Jetzt höchstens 2× pro Geräusch.
- Neu im Kit (Mixkit): Karten (mischen/zusammenfächern, flippen, ablegen, Stapel setzt auf), Glas (setzt auf, Platte gleitet, heller Ton), leise UI-Töne, Stoppuhr-Ticken. Zähler 53 % mit ratsche-19 (Favorit für Zähler).
- Zuordnung: Rad gleitet (papier-06) und rastet auf «vier» ein (karte-03); Rad fächert sich zusammen (karte-01); Karte flippt (karte-02), Stapel setzt auf (karte-04); Stoppuhr tickt (uhr-01), Kacheln sortieren sich (papier-06), saugen sich zusammen (whoosh-04); Glas setzt im Licht auf (glas-05), Ebenen steigen (glas-04), Glas gleitet raus (glas-06).
- Musik (Mixkit Stock Music Free License, basslastig, ohne Gesang), Mix `tools/r02_mix.py` (13 LU unter der Stimme, duckt unter der Stimme, −14 LUFS):
  - A «Coffee or Tea» (Michael Ramir C., 103 BPM), ab 88,89 s: neuer Teil setzt beim Übergang Struktur → Knopf ein (12,5 s), Song endet mit dem Reel.
  - B «New Bass 01» (Lily J, 123 BPM), ab 19,99 s: Bass setzt bei 2,4 s ein, Hi-Hats kommen beim Schnitt ins Weiss (25,8 s).
  - C «Uplifting Bass» (Lily J, 89 BPM), ab 53,47 s: voller Groove, das Song-Ende liegt auf der Endkarte («Folge», 29,2 s).
- Ohne Musik: `reel02-v5-ohne-musik.mp4` (für den Fall, dass die Musik in Instagram dazukommt).
- **Gewählt (Gianluca): B «New Bass 01»** → Abgabe `docs/r02/reel02-v5.mp4` (32,1 s, −14,2 LUFS, Spitze −1,3 dBFS). A und C entfernt.
  Neu mischen: `python3 -I tools/r02_mix.py docs/r02/reel02-v4.mp4 <ton.wav> assets/r02/musik/new-bass-01-mixkit-720.mp3 19.99 docs/r02/reel02-vN.mp4`

## v6 (14.12.2026): Sounds der 4. Schicht
- Feedback Gianluca: die ersten zwei Sounds der 4. Schicht passten nicht (zwei Whooshes + schwerer Studio-Licht-Schlag); beim Hochgehen der Ebenen «praktisch gar kein Ton».
- Stapel zieht sich zum Lichtpunkt zusammen: ein tiefer, weicher Luftsog (whoosh-06, Mixkit 2604) statt whoosh-03 + Fast-Whoosh.
- Spotlight geht an: echter Zugschalter-Klack (schalter-01, Mixkit 1891, nur der zweite Klack) statt «heavy studio light».
- Ebenen steigen aus dem Glas: jede ploppt beim Ankommen (pop-02, Mixkit 3005), Tonhöhe steigt 1 → 1,12 → 1,26 (neue Ton-Eigenschaft `ton` = `toneFrequency`). Pegel etwa 8 dB unter der Stimme, statt glas-04 (rund 20 dB darunter).
- Rest unverändert. Abgabe `docs/r02/reel02-v6.mp4` (32,1 s, −14,1 LUFS, Spitze −0,6 dBTP); Hörausschnitt `docs/r02/reel02-v6-schicht4.mp4` (15,5–19,5 s).

## Lebendige Hintergründe (14.12.2026, Entwurf, wartet auf Freigabe)
Inhalt, Animationen und Timing unverändert. Code: `src/reels/r02/Atmosphaere.tsx` + Welten/WeissTeil in `Reel02.tsx`.
1. Lichtflecken: 2–3 Flächen pro Welt (Ø 1000–1250 px, Blur 220 px, Deckkraft 8–15 %), Sinus-Drift mit Perioden 9–15 s. Hell: Weiss/fast Weiss/Lavendel; dunkel: Lila #6C3FD4, Lavendel #A98BFF.
2. Lichteinfall, ein Rand pro Szene, pulsiert ± 5 % über 4 s: Rad/Marke oben, Struktur oben, Knopf unten, Fundament unten, Weiss/Endkarte oben.
3. Parallaxe 40 % (`hgParallaxe`): Hintergrund nimmt 40 % der Fluss-Kamera mit und hebt 60 % der Gesamt-Kamera wieder auf; 10 % Überlänge.
4. Kontaktschatten (`Kontaktschatten`, Kern 18 % + Hof 10 %): unter dem Stapel, unter der Glasplatte (y 1405), unter dem Handy im Weiss-Teil.
5. Vignette 8 %, Filmkorn unverändert (2–3 %).
6. Licht-Sweep (1,2 s, max. 10 %, diagonal) einmal bei Riss, Fundament (Spotlight) und Schnitt ins Weiss, jeweils in der neuen Welt (hinter dem Inhalt).
- Prüfung: `docs/r02/hintergrund/` (Standbilder 7 s, 23 s, 31,5 s) und `docs/r02/hintergrund-ausschnitt-0020-0025.mp4`.

## Float-Kurve für Schwebendes (14.12.2026, Ref. 16 Blatt-Video, nur Bewegungsprinzip, Entwurf)
- `src/lib/float.ts`: Weg-Rest `0,85·e^(−t/0,42) + 0,15·e^(−t/1,3)` (0,6 s → 70 % geschafft, 3 s → 1,6 %, 4 s → 0,7 %), Rotation gleiche Form 1/0,75-mal langsamer (läuft ca. 1 s länger), Restdrift 1,5/1,2 px und ±0,3° (Perioden 6/7,4/8,6 s), `schwebSchatten` (26 px nach unten auf dem Bildschirm, Blur 50, 18–24 %).
- Rad (Opener): Anlauf mit Float, Ziel 4,38 (die «4» liegt auf «vier» in der Mitte), Überschuss beim Weiterdrehen abgezogen; jede Karte startet 8° verdreht, Restdrift; Schwebe-Schatten blendet bis zur Landung in den Stapel-Schatten über.
- MARKE: Farbchips fächern mit Float (Start ±7–9° versetzt), Aa-Karten aus gegenüberliegenden Ecken (oben rechts / unten links, diagonal gespiegelt), Foto fällt aus 420 px (statt 700, damit es vor dem Riss fast liegt), Start 9° versetzt.
- STRUKTUR: Kacheln schweben paarweise diagonal gespiegelt herein (oben rechts / unten links, kurzer Weg neben dem Titel), sortieren sich mit Float, Rotation läuft nach; beim Zusammensaugen exakt gerade auf der Knopf-Position (Morph unverändert).
- Helle Szenen (Rad/Marke, Weiss): feines Raster 1 px, 8 %, Zelle 54 px, weich ausgeblendet, Lichtflecken darüber. Struktur behält ihr eigenes Raster (2 px, wandert).
- Unverändert: Klicks, Knopf-Morphs, Riss, Lichtlinien, Lichtwisch.
- Ausschnitte: `docs/r02/float-opener-0000-0004.mp4`, `docs/r02/float-marke-0430-0830.mp4`.

## v7 (14.12.2026): lebendige Hintergründe + Float-Kurve
- Bild neu (Hintergründe, Float-Kurve, Schatten, feines Raster), Ton wie v6, Musik «New Bass 01» ab 19,99 s.
- Abgabe `docs/r02/reel02-v7.mp4` (32,1 s, −14,1 LUFS, Spitze −0,6 dBTP) und `reel02-v7-ohne-musik.mp4` (−14,1 LUFS).
- Renderzeit jetzt ca. 30 min (Blur 220 px der Lichtflecken): mit `--concurrency=4` rendern.
