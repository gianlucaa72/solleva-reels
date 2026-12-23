# Solleva Motion-System (Baukasten für Reels)

> **Zuletzt fertig: Reel 01 neu «Der graue Pin»** (11.12.2026, sehr gelobt) → als Vorlage für Qualität, Kamera, Sounds und Musik `docs/r01neu/KONZEPT.md` und den Abschnitt «Gelernt aus Reel 01 neu» lesen.
> **In Arbeit: Silvester-Reel «Fresh-Start-Effekt»** (online 30./31.12.2026): Stand in `docs/silvester/KONZEPT.md`. Look C1 (Neon-Glas) am 23.12. verworfen → neu im Look-System «Solleva Editorial», Look-Karte «Kalenderrot» und Storyboard freigegeben (`docs/silvester/LOOK-UND-STORYBOARD.md`), **fertig am 23.12.: `docs/silvester/silvester-reel-final.mp4`** (v2, Musik A «Kontrabass»), noch nicht gepostet. Reel 05 «50 Millisekunden»: Stand in `docs/r05/UEBERGABE.md`.

Status: **v0.2: Bausteine aus 7 Referenzen gebaut, wartet auf Freigabe des Nutzers** (Katalog-Video). Was der Nutzer im Katalog verwirft, wird entfernt; Freigegebenes gilt als Solleva-Stil.

## Regeln
- Es gilt der Skill `reel-produktion` (Ablauf, Freigaben, Stiltest, Stil-DNA, Story-Bauplan, Sound-Regeln) und `motion-design` (Kurven, Timing). Kopie des Skills: `skill/reel-produktion/SKILL.md`.
- **Keine Higgsfield-Generierung und kein Reel ohne ausdrückliche Freigabe des Nutzers.**
- Fester Kern (immer gleich): Farben, Schriften, Endkarte, Stimme, Signatur-Sounds → `src/brand/solleva.ts`.
- Abwechslung (pro Reel wechselnd): Format, Stimmung (S1–S4), Übergangs-Set, Welten, Tempo, Hook-Typ.
- Vor jedem Reel `LOGBUCH.md` lesen: was in den letzten 3 Reels vorkam, nicht wiederholen. Pro Reel mindestens ein neues Element.
- Neue Bausteine bekommen eine feste Nummer und kommen in den Katalog (`src/katalog/Katalog.tsx`).
- Jede Szene in `<Kamera>`; Sounds mit `<Ton nr=… bei=… />` (Hit-Zeiten aus `sounds/sounds.json`).

## Struktur
- `src/brand/solleva.ts`: Farben, Stimmungen S1–S4, Schriften (Barlow, Instrument Serif, JetBrains Mono, Allura, Caveat; Nutzer will Schriften evtl. noch überarbeiten)
- `src/lib/bewegung.ts`: Kurven Land/Heavy/Whip, Helfer · `src/lib/kamera.tsx`: Kamera (nie Stillstand) + Ton (Hit auf Frame)
- `src/welten/Welten.tsx`: W01 Raster, W02 Wellen, W03 Strahlen, W04 Rauten, W05 Lichtkanal, W06 Filz, W07 Nacht
- `src/transitions/Uebergaenge.tsx`: U01–U10, U12, U14–U17 (U09 Lupe, U15 Bild-im-Bild, U16 Licht-Bloom …)
- `src/text/Texteffekte.tsx` (X01–X07) und `Texteffekte2.tsx` (X08–X20)
- `src/bausteine/Bausteine.tsx`: B01 Landen, B06 Eigenschaften-Karten, B07 Kalender-Lauf, E02 Kranz, U13 Stakkato, P01 Schweben, WebKarte
- `src/components/`: Hintergrund, Karte, Label, Cursor (C01), Endkarte (E01)
- `src/katalog/Katalog.tsx`: Katalog-Video aller Bausteine mit Ton
- `sounds/`: Sound-Kit (Mixkit + selbst erzeugt), `sounds.json`, `hoerprobe.html`; `public/sounds` ist ein Symlink darauf
- `docs/referenzen/`: Analysen der Referenzen + Sound-Analyse
- `tools/hoerprobe.py`: baut die Hörprobe-Seiten neu
- `vorlagen/reel-cover/`: Reel-Titelbild im Post-Stil (Schreibschrift + riesiges Anton-Wort, Objekt ragt ins Wort, 1080×1920, Wichtiges im 3:4-Ausschnitt). Pro Reel eine JSON (Beispiel `r04.json`), rendern mit `node tools/reel_cover.js vorlagen/reel-cover/r04.json out/r04/reel04-cover.png` (braucht Playwright + Chromium)

## Befehle
- `npm install`
- `npx remotion still Katalog out/bild.png --frame=N` (Standbild)
- `npm run katalog` (Katalog-Video mit Ton)
- `python3 tools/hoerprobe.py` (Hörprobe neu bauen)

## Bildsprache (Wunsch des Nutzers, gilt immer)
- **Nicht nur Folien mit Text**: jede Szene bekommt ein Bild zur Veranschaulichung.
- **Hauptbilder = echte, generierte Objekte/Figuren** (Higgsfield, freigestellt): z. B. realistisches **Gehirn**, **griechische Männer/Marmor-Statuen**, Cartoon-Figuren, PC fällt vom Himmel. **Nicht** die Emoji-Version davon.
- `assets/emoji/` (74 Fluent 3D, MIT, `src/bausteine/Emoji.tsx`) = **nur kleine Akzente**, kein Ersatz für Hauptbilder.
- Figuren/Objekte/Foto-Hintergründe mit Higgsfield **nur nach Freigabe**, danach in `assets/` speichern und wiederverwenden.
- Hintergründe: Nutzer findet sie noch zu schlicht → pro Reel 1–3 Foto/Textur-Hintergründe vorschlagen.
- **Violett ist kein Muss** (Gianluca, 23.12.2026): Objekte und Szenen müssen nicht überall violettes Licht haben, nur weil die Marke Violett enthält. Natürliche Farben/Licht sind erlaubt und oft glaubwürdiger; Violett gezielt als Akzent.
- **Personen nicht nach KI aussehen lassen** (23.12.2026): dokumentarischer Foto-Stil (normale Menschen, echte Hautstruktur, getragene Kleidung, natürliches Licht, 35-mm-Look), kein Model-/Glamour-Look.

## Look-System «Solleva Editorial» (Gianluca, 23.12.2026, gilt ab jetzt)
- Ziel: nicht nach KI aussehen, premium/designt. Festes Setup, pro Reel nur Farben (Look-Karte: Grundton, Tinte, 1 Akzent) und Material tauschen. Details: Skill-Kopie `skill/reel-produktion/SKILL.md`, Abschnitt «Look-System», Analyse `docs/referenzen/ref13-premium.md`.
- Verboten (KI-Signale): Neon-Glow, violetter Dunst, Funken/Bokeh, Hochglanz-Glas, Verlauf ins Schwarze, 3D-Render-Look.
- Pflicht: fotografische Freisteller mit eigenem Schatten auf einer Material-Fläche, Poster-Details, grosses Wort + kleine Untertitelzeile, ≥ 3 Schrift-Objekt-Spiele, 1–2 reine Schrift-Seiten, Wechsel aus dem Baukasten (Rauch, Figuren-Wischer, Schieben, Pendel, Zoom ins Objekt, Schwarzbild), Zoom-Through nur 1–2 × als Signature.

- **Code**: `src/look/editorial.tsx` (Look-Karte `LOOKS`, Foto-Pipeline `Foto` = Duoton Tinte → Papier, `farbig` nur für das eine Akzent-Objekt, `Flaeche`, `Wort`, `Untertitel`, `Details`, `Etikett`, `RauchWechsel`). Material neu erzeugen: `python3 -I tools/look_material.py [papier] [fotos] [rauch]`. Vorlage: `src/reels/silvester/Stiltest2.tsx`.
- Freie Texturen: `assets/texturen/` (Poly Haven, CC0).

### Gelernt aus dem Silvester-Reel (Feedback Gianluca zu v1, 23.12.2026)
- **Gianluca: «gefällt mir von allen bis jetzt am besten»** → `docs/silvester/silvester-reel-final.mp4` ist die neue Messlatte für Look, Humor, Schrift-Objekt-Spiele und Tempo (`src/reels/silvester/Reel.tsx` als Vorlage).
- **Untertitel** 50 px (vorher 40), Oberkante y 1372, zwei Zeilen enden bei y 1488: komplett innerhalb y 250–1550. Nichts fliegt hinter dem Untertitel durch, Objekte enden bei y ≈ 1345.
- **Schlüsselwort muss ganz lesbar sein**: Figuren decken höchstens den Rand, nicht die Buchstaben.
- **Einstieg**: Motiv ab Frame 1 erkennbar, Rauch nach 0,3 s weg, Bewegung läuft sofort, die Hook-Frage steht sofort gross im Bild.
- **Jeder Übergang nur einmal**: Rauch nur Anfang/Ende (Loop), Papier-Riss nur einmal (`src/look/riss.tsx`, Baustein «Riss»).
- Pointen brauchen Zeit («Du nicht.», «Treppe.»); nach dem letzten Wort höchstens ca. 1 s Bild.
- **Stimme nur in echter Stille schneiden**: Pegel messen, Wortzeiten von ElevenLabs liegen bis 0,1 s daneben.
- **Musik gewählt: Kontrabass** (gezupft, Besen, gedämpftes Klavier, 100 BPM, `assets/silvester/musik/a-kontrabass.mp3`): Richtung für trocken-humorvolle Reels. Musik stoppt vor der Pointe.
- Endkarte: Abstand Button ↔ Logo ≥ 80 px, Logo ≥ 130 px hoch, Handle ≥ 44 px.

## Schrift (Wunsch des Nutzers, Reel 05)
- Headlines **modern und fett**: Archivo 900, breit (wdth 112 %), Versalien, Prägung in Solleva-Violett (`titelStil`/`schluesselStil` in `src/reels/r05/Look.tsx`, wie Reel 04 «Filmcrew»). Instrument Serif nur noch für die Wortmarke «Solleva».

## Reel 05 «50 Millisekunden»
- `src/reels/r05/`: `Reel05.tsx` (ganzes Reel), `Look.tsx` (LCD-Stoppuhr, alte Muster-Praxis-Seite, Voronoi-Scherben mit Vorder-/Rückseite, Handy, Schrift), `Stiltest.tsx`, `Storyboard.tsx`
- Timing: `python3 -I tools/r05_timing.py assets/r05/stimme/take1.mp3 --woerter assets/r05/stimme/take1-scribe.json --pause-vor 3=0.5,4=0.6,5=1.0,6=1.2,7=0.3,8=2.0,9=1.5,10=1.0` (schneidet in der Wortlücke)
- Abgabe: Render `R05Reel` (Props `musik`/`stimme`/`effekte`), dann `bash tools/r05_mix.sh vN`
- Sounds neu: `glas-01` (Mixkit 759), `glas-02-zeitlupe-tief`

## Gelernt aus Reel 05 (Feedback Gianluca, gilt ab jetzt)
- **Kamera muss fliessen:** K06 Fluss-Kamera (`src/lib/flussKamera.ts`): eine Bahn über das ganze Reel, Wegpunkte + Minimum-Jerk, Spiral-Zoom um den Fixpunkt, Gauss-Glättung des Bildmittelpunkts (nicht der Bildverschiebung). Keine Kamera-Stösse auf Wörter, keine 0,7-s-Zooms aufs 15-Fache. Tempo/Beschleunigung messen (`kurvenWerte()`).
- **Billig wirkende Code-Objekte vermeiden** (Scherben aus Polygonen, nachgebaute Seiten): lieber echtes Material (Bildschirmaufnahmen der echten Seite, Hero-Film).
- **Website-Showcase-Format** (Ref. 08) funktioniert: Laptop + Handy, echte Seite scrollt im Takt, Zoom-Through durch ein 9:16-Element der Seite, nur Musik.
- **Musik wählt Gianluca in Instagram:** Video ohne Ton liefern; Takt aus einer Bildschirmaufnahme des Instagram-Musik-Editors messen (Spektrogramm, Akzente), Bewegungen auf den Akzenten landen lassen; Vorschau mit Song zum Prüfen.
- Nicht Kunden-Projekte zeigen, wenn es um solleva.ch geht (nachfragen, was gezeigt werden soll).

## Gelernt aus Reel 01 neu «Der graue Pin» (fertig 11.12.2026, sehr gelobt)
- Gelobt: ruhige K06-Kamera, Storyboard mit einer Hauptfigur (grauer Pin) und Bild-Pointe (Statue kommt ins Museum, Sockel hebt sie an), ElevenLabs-Stimme René (Take B), Musik «Museum Light» unter der Stimme (`tools/r01neu_mix.sh`).
- Sounds: keine Klick-Serien, kein Trommel-Knall; schwere Objekte mit ElevenLabs-Sound-Effekten (Prompt vom Assistenten, Nutzer generiert). Bei Feedback nur den genannten Punkt ändern.
- Abgabe: `docs/r01neu/reel01neu-v6.mp4` (mit Musik), `reel01neu-v5.mp4` (ohne Musik). Details in `docs/r01neu/KONZEPT.md`.

## Dynamik-Vorgaben (Gianluca, 03.12.2026)
Referenzen des Nutzers sind die Vorlage, so nah wie möglich daran bauen. Text mit Balance (mal steht er einfach da oder wird geschrieben, auffällige Einflüge nur auf Schlüsselmomenten), Hintergründe leben immer, Info-Animationen (Kreis, Zähler, Diagramm) statt Text, Physik-Momente (Ball fällt und rollt), Vorbild Reel 04 Hook + Szene 2 (Liste aus echten Gegenständen), einfallsreiche Story, nur natürliche basic Sounds. Details im Skill, Abschnitt «Dynamik-Vorgaben».

## Offen
- GPT-Astra (OpenAI) als zweite Meinung: Gianluca startet nächste Woche mit der **API** (Konto platform.openai.com, 10 $ Guthaben, Limit 15 $). Dann: Schlüssel über sicheres Formular (request_credential, Host api.openai.com), «Solleva-Übergabe für Astra» schreiben, erster Test (Hook-Varianten).
- Ratsche erledigt: Favoriten ratsche-18 (rollt aus) und ratsche-19 (gleichmässig).
- Musik (basslastiger Beat ohne Gesang) noch nicht gewählt.
- Tiefere Stimme bei Higgsfield testen (kostet Credits, nur mit Freigabe).
- Collage-Foto-Objekte (Hände, Geräte) via Higgsfield erst nach Freigabe.
