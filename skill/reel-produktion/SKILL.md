---
name: reel-produktion
description: "Fester Ablauf für hochwertige Kurzvideos (Instagram-Reels, YouTube Shorts, TikTok) für Solleva, giani.hockey, Lieblingsfund und Kunden, inkl. Sound-Design-Regeln."
---

# Reel-Produktion: so machen wir unsere Videos

Ziel: Jedes Video erzeugt beim Nutzer und bei den Zuschauern einen WOW-Effekt, und zwar über **mehrere kurze Korrekturrunden mit konkreten Notizen** (Entscheid Nutzer 03.12.2026: auch Profis brauchen ~6 Versionen; lieber schnell iterieren als beim ersten Wurf auf Nummer sicher gehen). Der Nutzer gibt sich nicht mit 60 % zufrieden. Grundlage sind Referenzen, die wirklich funktionieren (Zane Hoyer «ChatGPT vs Claude Motion Graphics», City Chicken, Amazon, EarnEdits «Buffett»/«Batman») und die Referenzen, die der Nutzer pro Reel mitbringt. Das Rezept:

> **Erst verstehen, dann bauen. Die Referenzen werden zerlegt und als Steckbrief bestätigt, bevor etwas animiert wird. Die Stimme gibt den Takt vor. Jeder Satz ist ein klarer Moment mit einem echten Bild. Eine Kamera, ein Look. Credits fliessen erst, wenn ein 5-Sekunden-Stiltest überzeugt.**

Warum dieser Ablauf: Beim ersten Solleva-Reel wurden Referenzen geliefert, aber nur teilweise umgesetzt. Ergebnis «gut, aber nicht überragend». Ursache war nicht das Werkzeug, sondern dass ohne bestätigte Analyse direkt das ganze Reel gebaut wurde. Claude sieht Videos nur als Einzelbilder und hört keinen Ton. Was der Nutzer an einer Referenz liebt, muss deshalb **ausgesprochen, zerlegt und bestätigt** werden; jedes Klangurteil holt Claude beim Nutzer ab.

Was wir NICHT mehr machen (hat sich als «cool, aber nicht überzeugend» erwiesen): direkt das ganze Reel bauen, ohne dass Steckbrief und Stiltest freigegeben sind; Referenzen nur «ungefähr» umsetzen; ein Film ohne Stimme; eine Einstellung über 5 s; 15 s dieselbe dunkle Farbe; Effekt-Sammlungen (Lens Flares, Lichtfasern, Glow überall); **Render-Looks, die nach KI aussehen** (Neon-Glas, violetter Dunst, Funkenregen, Hochglanz, Ref. 13); Musik, die niemand ausgewählt hat; Folien mit Text statt Bildern; Smiley-Emojis als Bildersatz; futuristische/synthetische Soundeffekte; 14 Szenen in 47 s («am Ende kommt man nicht mehr nach»).

**Arbeitsteilung (Hybrid):**
- **Code (Remotion/React, TypeScript) baut Claude:** Kamera, Ebenen, Typografie, UI- und Website-Demos, Übergänge, Captions, exaktes Timing, Markenfarben.
- **Higgsfield liefert:** freigestellte Objekte und Figuren, Textur-Hintergründe, Animationen von Figuren/Karten (Kling), Stimme, Musik-Varianten, Soundeffekte. Nie für exakten Text oder UI; Text kommt immer als Code-Ebene darüber.
- **Echtes Material vor generiertem:** eigene Aufnahmen und Illustrationen des Nutzers (z. B. Hockey-Clips, Screenshots, eigene Karten-Illustrationen) haben Vorrang.
- Ein Schnittprogramm (DaVinci Resolve oder CapCut) braucht es nur, wenn der Nutzer selbst feinjustieren will.

## Baukasten: Repository `gianlucaa72/solleva-reels` (zuerst laden!)
Jede Reel-Sitzung beginnt mit: Repo anhängen (`add_repo`), klonen, `npm install`, `CLAUDE.md`, `LOGBUCH.md` und `docs/referenzen/` lesen. Dort liegen:
- **Marken-Kern** `src/brand/solleva.ts` (Farben, Stimmungen S1–S4, Schriften), **Kurven** `src/lib/bewegung.ts` (`landung()` für Landungen, `overshoot()` nur für Pop-Eingänge), **Ton** `src/lib/kamera.tsx` (`<Ton nr=… bei=… />`)
- **Kamera K01** `src/kamera/welt.tsx` (Ebenen mit Tiefe, Zoom-Through, Bewegungsunschärfe, Filmlook), **Lupe K02** (Reel «Spielautomat» v3–v5)
- **Stil-Rezepte**: R01 Halbton-Collage `src/stil/halbton.tsx` (Hintergründe H1–H8, Typografie T01–T13), R02 Papiertheater (Entwurf)
- **Welten** W01–W07, **Übergänge** U01–U21, **Texteffekte** X01–X20, **Bausteine** B01/B06/B07/B08 Walze/E02/U13/P01, Cursor C01, Endkarte E01
- **Karten** `assets/cards/` (2:3, austauschbare Walzen-Symbole), **Assets** pro Reel in `assets/<reel>/`
- **Sound-Kit** `sounds/` (Mixkit + selbst erzeugt) mit Hit-Zeiten in `sounds.json`, Hörprobe `sounds/hoerprobe.html`
- **Katalog** `src/katalog/Katalog.tsx` (alle Bausteine mit Nummer und Ton)
- Vorlage für ein ganzes Reel mit K01: `src/reels/spielautomat/v5/Voll5.tsx`

Erst Bausteine und Assets aus dem Baukasten nehmen; Neues nur ergänzen und mit Nummer in Katalog + `CLAUDE.md` aufnehmen.

## Content-Strategie (Vorgabe des Nutzers, gilt für jedes Reel)
**Ausgangslage:** Bisherige Reels 100–250 Aufrufe, weil sie wie Werbung wirkten («Ich mache Websites»). Ziel: **zuerst Reichweite durch Unterhaltung/Neugier, dann Vertrauen, erst dann Verkauf.**
1. **Themen breit**: Websites, Social Media, Marketing, Psychologie des Klickens, digitaler Erfolg von Firmen. Website ist **ein** Thema unter vielen.
2. **Formate wechseln** (Content-Säulen): Fallgeschichte · Vergleich (A gegen B, Mythos gegen Wahrheit) · Tipp/Hack · Hinter den Kulissen · **Psychologie/Wissen** (z. B. «Dein Daumen ist an einem Spielautomaten» – Dopamin) · Lokal/KMU.
3. **Die Story trägt alles**: Hook in Sekunde 1, Spannung, Twist, Auflösung (Story-Bauplan). Erst die Story, dann Bilder und Effekte.
4. **Bildlich denken**: Jeder Satz hat ein starkes, wörtliches Bild (Gehirn, Marmorbüste, Zirkuskanone, Joker-Karte …), keine Listen auf Folien.
5. **Nichts von der Stange**: jedes Reel anders in Format, Stil-Rezept, Erzählweise (Logbuch prüfen).
6. **Solleva dezent als Absender**: Standard-CTA **«Folge für mehr»**, kein Verkaufsgespräch.
7. **Erzähler**: Ich-Form (Gianluca) **oder neutraler Erzähler** (wie Buffett-/Batman-Reels), je nach Thema.
8. **Fakten**: recherchieren, Quellen im Freigabe-Paket nennen; nichts Unbelegtes behaupten, keine erfundenen Zahlen. Zuspitzungen als solche kennzeichnen. Keine Markenlogos/Marken-Assets nachbauen; Firmen nur im Text/Ton nennen. Referenzen werden im **Stil** nachgebaut, nie 1:1 (keine fremden Figuren wie Batman).

## Stil-DNA (gilt für jedes Reel)
1. **Eine durchgehende Kamera (K01)**: alle Szenen liegen in einer Welt; die Kamera ist eine einzige Scale/Translate-Animation über die ganze Timeline. Ebenen mit Tiefe: Hintergrund 0,3 · Hauptobjekt 1,0 · Text 1,1 · Vordergrund 1,6 → Parallax.
2. **Übergänge aus dem Wechsel-Baukasten** (Look-System, Punkt 5): Rauch-Wisch, Figuren-Wischer, Schieben, Pendel, Zoom ins Objekt, Schwarzbild, harter Schnitt auf dem Satzanfang. **Zoom-Through** (nächste Szene in einem 9:16-Fenster eines Schlüsselobjekts, Fahrt 0,7 s, cubic-bezier(0.65,0,0.15,1), Bewegungsunschärfe) nur 1–2 × als Signature.
3. **Kamera fliesst (Feedback Reel 05):** eine durchgehende Bahn mit Minimum-Jerk und Glättung (K06 `src/lib/flussKamera.ts`), keine ruckartigen Zooms und keine Stösse auf Wörter. **Nichts steht still, aber nichts schiesst Text aus dem Bild**: Drift 100 → 104 %, 2–4 px seitlich; **Kamera-Stoss (3 %) auf jedes Schlüsselwort**; 1–2 kleine Schwenks pro Szene; Objekte mit Idle (Schweben, Wackeln, rieselnder Sand). Idle vor jeder Fahrt auf 0 ausblenden (sonst trifft die Kamera das Fenster nicht).
4. **Alle 0,3–0,6 s ein Ereignis** (Wort, Objekt, Stoss), gleiche Szene max. ~2,5–3 s.
5. **Pro Satz eine neue Welt**: anderer Hintergrund-Typ, jeder Hintergrund bewegt sich (Strahlen drehen, Tapete schwenkt, Punkte atmen, Spirale dreht). Hintergründe mit **echter Textur** (Material-Foto, wörtlich zum Satz), nicht flach im Code und nicht als gerenderter 3D-Raum.
6. **Wörtliche Bilder**: jedes Bild illustriert das gesprochene Wort. **Hauptbilder sind fotografische Objekte/Figuren** (freigestellt, Prompt-Kern aus dem Look-System, durch die Farb-Pipeline). Emojis nur als kleine Akzente; **keine Smiley-Gesichter**, auch nicht als Platzhalter – Gefühle über echte Motive (gähnende Marmorbüste statt schlafender Smiley).
7. **Schrift modern und fett** (Wunsch Nutzer, Reel 05): Headlines Archivo 900 breit in Versalien mit Prägung; Serifen nur als Wortmarke. **Typografie nie kopieren**: jede Szene eine eigene Schrift-Idee (z. B. Erpresser, Etikett, Lotterie-Los, Riso, Raster-Wort, Sprechblase, Stempel, Handschrift, Prägeband, Schlagzeile, Kreistext, Wiederholungs-Stapel, Karteikarte). Dieselbe Idee höchstens zweimal (Hook und CTA als Klammer).
8. **Filmlook als feste Ebene über allem** (nicht von der Kamera bewegt): Korn, Vignette, 1–2 % Flackern.
9. **Look-System statt Stil-Rezepte** (Entscheid Nutzer 23.12.2026): Standard ist «Solleva Editorial» (oben), pro Reel nur Farben und Material tauschen. Ältere Rezepte (R01 Halbton-Collage, R02 Papiertheater) bleiben als Varianten innerhalb des Systems. Fest für alle Reels gelten nur Kamera, Tempo/Länge, Sounds, Lesezeit, Safe Zone, CTA.

## Look-System «Solleva Editorial» (Gianluca, 23.12.2026, Ref. 13: gilt für jedes Reel)
Ziel: Man soll nicht sehen, dass die Bilder generiert sind; das Reel wirkt designt und premium. Das Setup ist **immer gleich**, pro Reel werden nur die **Farben** (und das passende Bildmaterial zum Thema) getauscht. Kein festes Stil-Rezept nötig, das System ist unser eigener Stil. Analyse und Bögen: `docs/referenzen/ref13-premium.md`.

**Warum unsere Bilder nach KI aussahen:** Render-Look (Neon-Kanten, Glow, Funken/Bokeh, glänzendes Glas, violetter Dunst, Verlauf ins Schwarze), alles in derselben Leuchtfarbe, Objekte schweben in einem 3D-Nichts. Die Referenzen arbeiten mit Fotos, Stichen, Stoff, Papier, Holz, wenigen Farben und echten Schatten.

**1. Feste Ebenen (immer gleich, von hinten nach vorne)**
1. **Fläche**: Material, das wörtlich zum Satz gehört (Papier, Stoff, Wand, Himmel, Markenstreifen, Tafel), flächig wie ein Poster, nicht als 3D-Raum. Lebt leise (Licht driftet, Korn, leichter Schwenk).
2. **Poster-Details** (Pflicht, klein, 2–4 pro Szene): feine Rahmenlinien, Kreisbögen, Nummer im Kreis, Kleingedrucktes (Mono 14–18 px), Datumszeile, Stempel, Registermarken. Sie machen aus «generiert» «designt».
3. **Grosses Wort** (Schlüsselwort, Archivo 900 Versalien oder Wiederholungs-Stapel), darf hinter dem Objekt liegen.
4. **Hauptobjekt/Figur**: Foto-Freisteller mit harter, sauberer Kante und **eigenem Schatten auf der Fläche** (Kontaktschatten + weicher Schlagschatten, Richtung pro Reel gleich). Liegt auf der Ebene wie eine Collage.
5. **Akzente**: Etikett/Klebeband auf dem Wort, Zahl auf einer Tafel, kleines Zweitbild (Foto-Kachel in der Ecke).
6. **Untertitelzeile**: ganzer Satz klein (Barlow 700, 50 px, Oberkante y ≈ 1372, komplett in y 250–1550; Feedback Silvester-Reel) unter dem grossen Wort, Wort für Wort auf der Stimme. Zwei Textebenen: gross = Schlüsselwort, klein = Satz.
7. **Filmlook**: Korn, leichte Vignette (nicht von der Kamera bewegt).

**2. Farben (das Einzige, was pro Reel wechselt)** → eine Look-Karte pro Reel in `KONZEPT.md`:
- **Grundton** (Fläche, 1–2 Nuancen), **Tinte** (Schrift/Schatten), **eine Akzentfarbe** (nur für das Wichtigste: Kreis, Etikett, Schlüsselwort, ein Objekt). Mehr Farben nur, wenn die Szene wörtlich eine Farbwelt ist (z. B. Markenstreifen).
- Beispiele: Grau/Weiss + Rot (Editorial), Sepia/Braun + Gold (Geschichte), Papier + Violett (Solleva), Nacht-Blau + Warmweiss (Silvester-Nacht). Violett ist kein Muss.
- **Farb-Pipeline für alle Bilder** (`src/look/`): jedes generierte Bild wird im Code in die Palette gezogen (entsättigen bzw. Duoton auf Grundton/Tinte, Tonkurve, Korn); nur das Akzent-Objekt darf Farbe behalten. Darum passen Bilder aus verschiedenen Quellen zusammen, und ein Farbwechsel ändert das ganze Reel.

**3. Bildmaterial (Higgsfield-Prompt-Kern, immer gleich)**
- Fotografisch statt gerendert: «documentary photograph / archival photo / studio product photo on plain seamless background / black and white engraving», natürliches Licht, echte Texturen, getragene Gegenstände, normale Menschen (Personen dokumentarisch, nicht Model).
- Immer anhängen: «no glow, no neon, no bokeh, no sparkles, no lens flare, not 3D render, not CGI, realistic materials». Objekte mit `background: transparent`, danach Kante prüfen (keine Säume, keine Halos), Schatten macht der Code.
- Hintergründe/Flächen als Material-Foto (Papier, Stoff, Wand) ohne Objekte; Szenen mit Raum (Atelier, Galeriewand) nur als ruhige Bühne.
- Jedes Bild prüfen: Hände, Gesichter, Kanten, kein KI-Text, kein Plastik-Glanz. Im Zweifel Stich-/Halbton-Look statt Foto (verzeiht mehr).

**4. Bild-Ideen (Story → Bild)**
- Pro Satz **3 Bild-Ideen** aufschreiben und die konkreteste und überraschendste wählen: Alltagsgegenstand, Person, Ort, Jahr, Material statt Symbol. (Ref.: Angst → Maler an der Staffelei; Alter → Klappzahlen vor der Brust; Aufmerksamkeit → Auge als Pendel.)
- **Mindestens 3 Schrift-Objekt-Spiele pro Reel**: Objekt ersetzt einen Buchstaben, Objekt deckt das Wort halb, Wort hinter dem Kopf, Etikett klebt auf dem Wort, Zahl auf einem Gegenstand.
- **Balance**: zwischendurch eine Seite nur mit Schrift (Schwarz oder Fläche), mindestens 1–2 pro Reel.
- Eine Figur oder ein Objekt kann durch das Reel führen.

**5. Wechsel-Baukasten (pro Reel 2–3 davon, nicht alle)**
- **Rauch/Wolken-Wisch** (echtes Footage als Ebene, `assets/footage/`), **Figuren-Wischer** (Person läuft durchs Bild und deckt es), **Schieben mit Unschärfe** (neue Szene schiebt die alte weg, Richtung = Bewegung der letzten Szene), **Pendel/Einschwung** (Objekt schwingt am Faden oder Nagel ins Bild), **Zoom ins Objekt bis Unschärfe**, **Papier-Riss** entlang einer Linie im Bild (`src/look/riss.tsx`, höchstens einmal), **Schwarzbild mit Schrift** (Bruch), **harter Schnitt auf dem Satzanfang**, wenn das neue Bild ihn trägt.
- **Zoom-Through** nur noch 1–2 × pro Reel als Signature, nicht als Standard.
- Physik statt Effekt: schieben, pendeln, fallen, kleben, laufen, umblättern.

**6. Kontrolle «sieht es nach KI aus?»** (vor jedem Stiltest, Kontaktbogen ansehen)
- Gibt es Glow, Funken, Bokeh, Neon, Verlauf ins Schwarze, Hochglanz? → raus.
- Mehr als Grundton + Tinte + 1 Akzent sichtbar (ohne Grund)? → in die Pipeline.
- Schwebt ein Objekt ohne Schatten im Nichts? → auf eine Fläche legen, Schatten.
- Fehlen Poster-Details, Untertitelzeile, Schrift-Objekt-Spiel? → ergänzen.

## Dynamik-Vorgaben (Gianluca, 03.12.2026: «neues Level», gilt für jedes Reel)
**Oberste Regel: Die Referenzen des Nutzers sind die Vorlage.** So nah wie möglich an dem bauen, was in der Referenz zu sehen ist (Timing, Bewegung, Look), nicht eigene Interpretation. Abweichungen nur begründet und im Freigabe-Paket genannt.
Ziel: so flüssig und lebendig, dass man kaum erkennt, ob es KI ist. Die Story wird **in animierten Bildern verkauft**, nicht auf Folien.
- **Text mit Balance**: Variation heisst nicht «jedes Mal fancy». Ruhige Arten (steht schon da, wird geschrieben, blendet weich ein) und auffällige Arten (fliegt aus der Tiefe, Buchstaben-Kaskade, Masken-Wisch, fällt und federt, wird von einem Objekt hereingetragen) mischen; auffällige nur auf Schlüsselmomente. Nie dieselbe Art zweimal hintereinander, aber auch nie nur noch die neue Art.
- **Hintergründe leben** (auch wenn das Bild statisch ist): Licht driftet, Staub/Partikel schweben, Textur schwenkt mit Parallax, Glanz wandert, Nebel atmet. Kein Hintergrund steht still.
- **Info-Animationen statt Text**: Kreis schliesst sich, Zähler zählt hoch, Diagramm zeichnet sich, Balken füllen sich, Häkchen setzt sich, Liste stapelt sich.
- **Physik und Objekt-Momente**: Ball fällt, prallt, rollt ins Bild und wird zum Übergang; Gegenstände landen mit Gewicht; Karten werden angepinnt. Pro Reel mindestens 2 solche Momente.
- **Vorbild Reel 04 «Filmcrew»** (vom Nutzer gelobt): Hook, der sofort steht, und Szene 2, in der echte Gegenstände nacheinander aufgelistet werden (Schreibmaschine, Karten angepinnt), jeder mit eigenem natürlichem Geräusch.
- **Storytelling einfallsreich**: eine Figur oder ein Objekt, das durch die Geschichte führt; Twist; Bild trägt die Pointe.
- **Sounds basic und hochwertig**: nur natürliche Geräusche (Papier, Holz, Mechanik, Luft, Stoff, Glas), nie futuristisch/synthetisch. Sanfter Luft-Swoosh bei Weltwechseln.
- **Referenzen messen statt schätzen**: Timing und Kurven der Referenz vermessen, eigene Kopie gleich filmen und vergleichen, nachbessern bis es passt (Werkzeug-Idee: Skill «reanimate», noch nicht installiert).

## Lesbarkeit, Safe Zone, Loop (gilt immer, Feedback «Spielautomat» v4)
- **Instagram-Safe-Zone**: alles Wichtige in **x 60–940, y 250–1550** (rechts Buttons, unten Caption). Weil die Kamera zoomt, Text mit Reserve setzen: **x 95–900, y ≥ 300**. Kein wichtiges Element unter die rechten Buttons.
- **Hook**: das Schlüsselwort steht **bis spätestens 0,8 s gross im Bild** (nicht erst, wenn es gesprochen wird; dann nur noch ein Puls). Hook-Etiketten ≥ 58 px.
- **Lesezeit**: Text baut sich synchron zur Stimme auf und bleibt ≥ 1,5 s ganz stehen (≥ 0,3 s pro Wort). Pro Bild höchstens ca. 8 Wörter.
- **Übersicht**: oben Text, Mitte EIN Hauptobjekt, höchstens 2–3 Akzente.
- **Keine leeren Papierflächen > 0,2 s**: Papier/Label wächst mit dem Text oder ist von Anfang an gefüllt; noch nicht gesprochene Wörter als Kontur vorzeigen.
- **Kontrast**: auf hellen Hintergründen dunkle Schrift auf hellem Label; nie hellgraue Schrift auf hellem Grund.
- **Keine halb angeschnittenen, unscharfen Deko-Elemente am Rand**: ganz ins Bild und scharf, oder weg.
- **Loop-Ende**: Endkarte geht raus, der erste Hintergrund blendet deckungsgleich ein (letzter ≈ erster Frame, messen).

## Länge und Tempo (Feedback «Spielautomat» v2 → v3)
- **Zielmass 30–35 s, höchstens 8–9 Szenen.** Lieber Sätze zusammenlegen als Szenen stapeln.
- Gleiche Motive nicht in mehreren Szenen hintereinander → zusammenlegen und innerhalb der Szene mit Kamera-Schwenk weiterführen.
- Stimme darf 3–5 % schneller laufen (`atempo`), wenn das Reel sonst zu lang wird.

## Story-Bauplan (Vorlage)
1. **Hook** mit konkreter Szene oder Widerspruch (0–1 s) · 2. **Vergleich**, der sie fühlbar macht · 3. **Twist** («Aber …») · 4. **Erklärung/Spannung** · 5. **Rätsel** («Warum?») · 6. **Beweis/Muster** · 7. **Übertrag auf den Zuschauer** · 8. **CTA**. Pro Reel ein **Humor-/Bruch-Moment** und ein **Signature-Moment** (z. B. Joker knallt aus der Walze, lacht, Kamera fährt durch die Münze).

## Abwechslung (damit es nach 3–4 Reels nicht langweilig wird)
- Fester Kern: Kamera K01, Stimme, Endkarte/CTA, Safe Zone, Sound-Haltung, Qualität.
- Wechselt pro Reel: **Format**, **Look-Karte (Farben)**, **Materialien**, **Schlüsselobjekte für die Zoom-Throughs**, **Hintergrund-Typen**, **Typografie-Ideen**, **Hook-Typ**, **Musik-Richtung**.
- Vor jedem Reel `LOGBUCH.md` lesen: Kombination der letzten 3 Reels nicht wiederholen; **pro Reel mindestens ein neues Element**. Nach Abgabe Logbuch-Zeile ergänzen.

## Sound-Haltung (Feedback «Spielautomat» v2)
- **Minimal und teuer, nichts Futuristisches**: nur natürliche Geräusche (Papier, Schreibmaschine, Holz, Mechanik, Luft, Favoriten ratsche-18/19), wenige Ereignisse, leise unter der Stimme.
- Gemessen synthetisch/tonal und darum meiden: ratsche-09/10 (Arcade), klick-01/02 (UI), pop-*, glitzer-*, glitch-*, riser-02/04, downlifter-02, schlag-01/03/04/06 (Sinus/Synth).
- **Swish/Whoosh 1–3 Frames VOR** der Bewegung, **Klick/Schlag exakt** auf Landung/Einrasten; Zoom-Through → Luft-Whoosh; Lupe → swish-06 auf die Landung.
- Charakter-Sounds (z. B. «dreckiges Joker-Lachen») gezielt einsetzen: generieren (Higgsfield Mirelo, ~0,75 Credits) oder Mixkit; **zentral und laut genug** (etwa so laut wie die Stimme), Einsatz genau auf den sichtbaren Moment, unter der Stimme nur leicht leiser.
- Neue Favoriten oder Ausschlüsse des Nutzers in `sounds/README.md` und `CLAUDE.md` nachführen.
- **Gelernt aus Reel 01 neu**: keine Serie gleicher Klicks (4 Lichtschalter-Klacks hintereinander störten); kein Trommel-Knall als «Landung» (schlag-02 klingt nach Drum). Schwere Objekte, die sich setzen: Sound gezielt bei **ElevenLabs Sound-Effekte** mit englischem Prompt generieren lassen (z. B. «heavy marble pedestal settling into place, soft low stone thud, short and controlled, no rumble, museum reverb»), mehrere Varianten, Nutzer wählt. Gewählt: `neu-stein-setzt-sich-4`. Steinschleifen und Museums-Gemurmel gefielen nicht.
- **Nicht überkorrigieren**: Bei Sound-Feedback nur den genannten Moment tauschen; eine Fassung mit vielen Änderungen auf einmal (v3) wurde verworfen, v2 + neuer Aufsetzer gewann. Alternativen als kurze **Hörprobe-Clips im Kontext** zeigen (Reel-Ausschnitt, Variante als Schrift im Bild), nicht als lose Dateien.
- **Musik unter Stimme** (Reel 01 neu, Track «Museum Light» von ElevenLabs): Struktur messen (Spektrogramm, Takt, Wechsel), markanten Wechsel (z. B. Schlussakkord) auf den Höhepunkt legen, im dunklen/stillen Moment auf ~35 % absenken, Sidechain-Ducking auf die Stimme, Musik ~10–13 dB unter Stimme+Effekten, eingebautes Ausblenden des Tracks am Schluss ausgleichen. Vorlage: `tools/r01neu_mix.sh`.

Zusätzlich gilt immer der Skill **motion-design** (Kurven Land/Heavy/Whip, ein Anführer pro Moment, Ausgänge schneller als Eingänge, Standbilder leben weiter).

## Aus Zanes «Premium Animations» übernommen (Nov. 2026)
Original-Prompts unverändert im Repo: `docs/referenzen/zane-premium-animations-prompts.md`. Von dort gilt bei uns nur, was zu Remotion + Higgsfield + 1080×1920 passt:

**Motion-Zahlen (ergänzen `motion-design`)**
- **Springs**: schwere Objekte f 0,9–1,2 Hz, Dämpfung 0,55–0,8; UI-Pops f 2,0–2,6 Hz, Dämpfung 0,38–0,5 (sichtbarer Overshoot). Pop-in: Scale 0,3–0,6 → 1, Opacity in 0,2 s, Blur 10 → 0 px, kleine Setz-Rotation.
- **Text**: pro Wort/Buchstabe 0,4–0,6 em aufsteigen, Blur 8–22 px → 0, ease-out-expo ca. 0,9 s, Staffelung 30–90 ms. Ausgänge spiegelverkehrt mit Blur, kürzer als Eingänge. Dieselbe Text-Bewegung nie zweimal hintereinander.
- **Interaktion**: bei UI-/Website-/CTA-Szenen mindestens eine Berührung pro Szene: Cursor oder Touch-Kreis drückt (Squish), Ripple-Ring, UI antwortet sichtbar (Button-Zustand, Schalter, Herz mit Partikeln, Karte wischt weg). Endkarte: «Folgen» → «Folge ich ✓».
- **Lebendige UI**: Zähler zählen hoch, Balken füllen sich mit wanderndem Glanz, Wellenformen laufen.
- **Nichts tot**: Idle als Summe langsamer Sinus statt gleichmässigem Wackeln; Filmkorn pro Frame versetzen; Laufschrift-Hintergründe.
- **Takt pro Szene**: Das Wichtigste landet in den ersten 0,2–0,6 s, Zweitdetails folgen gestaffelt. Nie ein leeres Bild abwarten.
- **Signature-Detail** pro Szene erfinden (Licht läuft durch Glas, Muster pulsiert vom Einschlag aus, Teile sortieren sich selbst, Material wechselt die Farbe beim Drehen).
- **Übergänge als Match-Cuts, nie Crossfade zwischen Unverwandtem**: Iris durch das Loch eines Rings, Push in den Handy-Bildschirm, Whip-Pan mit waagrechter Unschärfe (Spitze am Schnitt), Tap-Ripple flutet zu Schwarz, Bloom zu Weiss. Jeder Wechsel übernimmt die Bewegungsrichtung der letzten Szene.
- **Bewegungsunschärfe nach Tempo**: 1 Probe bei langsamen Szenen, bis 6–7 bei schnellen (spart Renderzeit; die 6 Proben nur dort, wo es zählt).

**Sound-Design (gilt für unsere Reels und für fremde Videos, die der Nutzer hochlädt)**
- **Zuerst ansehen, dann wählen.** Das ganze Video mit Original-Ton prüfen, jeden Effekt anhören (Hit-Zeit aus `sounds.json`), nicht nach Dateinamen raten. Effekte sind eine Bibliothek, keine Checkliste. Was der Originalton schon trägt, bleibt unberührt.
- **Geste einmal vertonen**: bewegen sich mehrere Elemente als eine Bewegung, gibt es einen Sound, nicht einen pro Element.
- **Nach dem Bild synchronisieren, nicht nach Dateianfang**: Klick auf dem Frame, auf dem der Knopf einrastet; Whoosh schwillt durch die schnellste Phase; Schlag dort, wo die Bewegung stoppt oder trifft. Gleitet ein Titel rein, überschiesst und setzt sich: ein weicher Swish durch die Fahrt, ein kleiner Tick beim Setzen nur, wenn die Landung dadurch besser wirkt. Links/rechts nur, wenn die Bewegung im Bild es hergibt.
- **Pegel einzeln und leise starten**: Stimme/Musik sind die Lautstärke-Referenz; jeden Effekt erst so weit anheben, bis die Bewegung lesbar ist. Ein heller Klick kann die Stimme durchschneiden, auch wenn der Pegel klein wirkt. Maskiert ein Effekt ein Wort: Effekt kürzen, weicher machen oder streichen, nie die Stimme absenken. Den ganzen Ton nie nur für einen Deko-Effekt absenken. Der stärkste Akzent gehört dem wichtigsten Moment, ruhige Stellen bleiben ruhig.
- **Kontrolle**: Mix mit dem Original bei gleicher Lautstärke vergleichen («lauter» ist nicht «besser»); bei leiser Wiedergabe muss die Sprache gut verständlich sein; prüfen auf Clipping, doppelte Hits, abrupte Tails, Versatz. **True Peak ≤ −1 dBTP**, nicht komprimieren, nur um lauter zu werden.
- **Zusatzdatei**: neben dem Video eine **Effekt-Spur als WAV** in voller Länge, ab 0:00 ausgerichtet, Stille zwischen den Cues bleibt (`<name>-effekte.wav`).
- **Erfolgstest**: Effekte stumm → die Bewegung verliert Gewicht oder Klarheit; Effekte an → man bemerkt die Bewegung mehr als die Sounds.

**Variante «Talking-Head-Reel» (nur für Kunden mit eigenem Gesprächsvideo, nicht Standard)**
- Zuerst Datei prüfen (Auflösung, fps, Länge, Tonspuren, statische Kamera), Frames ansehen. **Transkript mit Wortzeiten**; fehlt ein Sprach-Tool, Transkript/SRT beim Nutzer holen, Wörter nie raten. Aus dem Transkript Hook, Kernpunkte, Zahlen, Schnittstellen (Satzenden) bestimmen und den Schnittplan schreiben: welches gesprochene Wort löst welchen grossen Moment aus.
- **Shot-Typen im Wechsel, 2–3 s, Schnitt auf Satzenden**: (A) riesiges Schlüsselwort **hinter** der Person (nur ein Teil eines Buchstabens verdeckt, weiches Rim-Licht in Markenfarbe); (B) 3D-Ring/Band im Orbit, hinten und vorne an der Person vorbei (Objekt in Vorder-/Hinterhälfte teilen), kleiner Chip fährt mit; (C) Punch-In auf ausserzentrale Position, Wort im freien Raum daneben, leicht hinter dem Haar; (D) Vollbild-3D-B-Roll, Ton läuft weiter, ein Objekt steht für die Aussage (Sanduhr = Zeit, Knoten = Automatisierung, Schloss = Sicherheit); (E) Endkarte mit Cursor-Klick.
- **Ebenenreihenfolge**: Plate → Elemente dahinter (Wort, Glow, 3D-Rückseite) → Freisteller → 3D-Vorderseite → Overlays → Captions.
- **Freisteller**: Personen-Segmentierung, falls verfügbar; sonst GrabCut mit Lage-Vorgaben, Maske vom Vorbild-Frame, grösste Fläche, Löcher füllen, Kante leicht nach innen, zeitliche Glättung, Guided Filter für Haare. Kante über mehrere Frames hineingezoomt prüfen: kein Flackern, kein dunkler Saum.
- **Captions**: eine Zeile, klein, weiss, fett, harter Schlagschatten (kein Weichzeichner-Kasten), immer an derselben Stelle über der Bedienzone, Wort für Wort auf den Wortzeiten.
- Das **Original-Audio des Kunden kommt unverändert zurück** ins fertige Video. Kein Klang wird ersetzt.

**Zusätzliche Kontrolle vor dem Voll-Render**
- Jede Szene in Viertelauflösung alle ca. 0,4 s als Kontaktbogen prüfen (Timing, Bildaufbau, Wechsel). Danach Ausschnitte in voller Auflösung für Kanten, Textschärfe und Material.
- Clip erst unter Temp-Namen schreiben und nach Erfolg umbenennen (wieder aufsetzbar). Danach mit `ffprobe` und Frames rund um jeden Übergang prüfen.

**Bewusst nicht übernommen**: 3840×2160 als Standard (wir liefern 1080×1920), die Playwright/Software-WebGL-Pipeline und 3D-Objekte aus eigenem Code (wir bauen mit Remotion, Objekte kommen von Higgsfield), vier Phasen mit sechs 4K-Frames (wir haben Steckbrief + Stiltest), Szenen von 5–6,5 s (bei uns 2,5–3 s). Als optionales Stil-Rezept für Produkt-/Software-Themen (z. B. Solleva-Website-Promo) bleibt der **3D-Glas-SaaS-Look** von Zane möglich: Near-Black mit einer Markenfarbe, Glas-UI-Karten, ein 3D-Held pro Szene, ein Satz Titel, kein Fliesstext.

**Pflicht-Freigaben (sonst ohne Rückfrage durcharbeiten):**
1. Freigabe-Paket (Steckbrief + Skript + Storyboard), Schritt 3
2. Stimmwahl beim ersten Video eines Kanals, Schritt 4
3. 5-Sekunden-Stiltest, Schritt 5
4. **Jede Higgsfield-Generierung mit Kosten** (Bilder, Videos, Musik, Sounds): Kosten vorher mit `estimate_*` nennen, Freigabe abwarten.

---

## Ablauf (immer in dieser Reihenfolge)

### 1. Brief und Referenz-Intake (eine Nachricht, nur nachfragen, was fehlt)
Typischer Start: «Heute machen wir ein Reel über X.» Dann gemeinsam klären:
- **Kanal:** Solleva, giani.hockey, Lieblingsfund oder Kunde → bestimmt den Basis-Steckbrief (unten).
- **Eine Botschaft** in einem Satz, **Zielgruppe**, **CTA** (Standard Solleva: «Folge für mehr»).
- **Länge:** 30–35 s, höchstens 8–9 Szenen.
- Hat der Nutzer kein Thema: 3–5 Ideen aus verschiedenen Content-Säulen vorschlagen (mit Hook-Satz und Signature-Moment), eine empfehlen.

**Referenzen: drei Bausteine** (Upload-Limit des Nutzers: 30 MB pro Datei)
1. **Pinterest-Bilder für den Look** (5–10 Stück): Hintergründe, Farben, Schriften, Licht, Objekte.
2. **2–3 kurze Clips für die Bewegung:** 5–15 s, nur der Teil, der packt, **1080p, mit Ton, MP4**, jeder Clip einzeln. **Keine 480p-Aufnahmen.**
3. **Sound als Titel, Link oder Clip:** Tempo und Energie. Musik kann Claude auch als Varianten generieren (Schritt 8).

**Die vier Fragen pro Clip** (Stichworte reichen):
1. **Was genau?** Zeitangabe + Stelle, z. B. «0:04, wie der Text reinkommt».
2. **Wie fühlt es sich an?** z. B. edel, verspielt, hart, ruhig, schnell, teuer.
3. **Was übernehmen?** nur die Übergänge / den ganzen Look / nur die Schrift / den Rhythmus.
4. **Was NICHT übernehmen?** z. B. «zu hektisch», «Farben passen nicht zu uns».

Fehlen Referenzen: mit dem Basis-Steckbrief und den bereits analysierten Referenzen (`docs/referenzen/`) arbeiten und das im Freigabe-Paket klar sagen. Kann der Nutzer einen Stil nicht benennen: Stil benennen und Suchbegriffe für Pinterest vorschlagen (z. B. «halftone collage», «vintage collage animation»).

### 2. Referenz-Analyse (Claude, ohne Rückfrage)
- **Einzelbilder:** rund um jede genannte Stelle 15–30 Bilder pro Sekunde (`ffmpeg -ss T-0.5 -t 1.5 -i clip.mp4 -vf fps=24,scale=540:-1 f_%03d.png`), dazu ein Kontaktbogen des ganzen Clips (4 fps, `tile`). Alle Bilder ansehen.
- **Szenenwechsel messen:** `select='gt(scene,0.3)',showinfo` (findet nichts → die Referenz verbindet alles über Bewegung).
- **Übergänge bestimmen:** Art (Zoom-Through, Push, Match-Cut, Maske, Lupe, Objekt-Wischer), **Dauer in Frames**, Easing, Reihenfolge der Bewegungen.
- **Look:** Farbpalette als Hex, Hintergrund-Aufbau (Textur, Ebenen, Licht), Formsprache.
- **Schrift:** Klasse und Merkmale bestimmen, nächste freie Entsprechung (Google Fonts/Fontshare) wählen. Nicht behaupten, die Originalschrift sicher zu kennen.
- **Ton (Claude hört nicht):** Tempo (BPM), Tonart, Energieverlauf, harmonisch/perkussiv, Lautheit messen (librosa/ffmpeg) und gegen die Schnittliste legen. Klangcharakter aus der Beschreibung des Nutzers übernehmen, nie erfinden.
- **Bildquelle erkennen**: Sieht eine Referenz nach KI-Bild aus (glatt, verwaschene Details, inkonsistente Rahmen), dann Rahmen/Text/Etiketten im Code bauen, einen Prompt-Kern für alle Objekte verwenden und jedes Bild prüfen (Hände, Ränder, kein KI-Text).
- Analyse als `docs/referenzen/refNN-<name>.md` speichern (Tabelle «Zeit → Bild/Übergang» + «Gesehen → so setze ich es um»).

### 3. Freigabe-Paket: Steckbrief + Skript + Storyboard (Pflicht-Freigabe)
Alles in **einer** Nachricht.

**a) Stil-Steckbrief**: Stil-Rezept, Farben (Hex), Hintergrund-Typ pro Szene, Typografie-Idee pro Szene, Schlüsselobjekt pro Zoom-Through, Sound-Momente, Herkunft jeder Szene (Code / Higgsfield / Material des Nutzers). **Pro Referenz-Notiz eine Zeile «Gesehen → so setze ich es um».** Widerspricht eine Referenz dem Kanal-Steckbrief: ausdrücklich nachfragen.

**b) Skript** (eine Zeile = ein Moment)

```
#  | Satz                                         | Schlüsselwort | Bild / Typografie        | Zoom-Through in …   | Quelle
1  | Dein Daumen zieht gerade an einem Spielautomaten. | Spielautomaten | Hand zieht Handy-Hebel, Erpresserbrief | Handy-Bildschirm | Higgsfield + Code
```

Regeln:
- **8–11 Sätze in höchstens 8–9 Szenen**, je 4–9 Wörter.
- **Satz 1 = Hook** in der ersten Sekunde, Schlüsselwort bis 0,8 s im Bild. Kein Logo am Anfang.
- **Pro Satz genau ein Schlüsselwort.** Ein Humor-/Bruch-Moment, ein Signature-Moment (markieren).
- **Letzter Satz = CTA** «Folge für mehr», Endkarte ≥ 1,5 s, danach Loop zum ersten Bild.
- Du-Form zum Zuschauer, Schweizer «ss», keine erfundenen Zahlen/Rankings/Kundennamen. Fakten mit Quelle (z. B. Dopamin = Erwartung/«wanting», Vorhersagefehler, Ungewissheit).

**c) Storyboard als Standbilder**: pro Szene ein gerendertes Schlüsselbild (Remotion `still`, ohne Credits) als Kontaktbogen, mit Safe-Zone-Rahmen. Higgsfield-Objekte als neutrale Platzhalter-Silhouetten (keine Smileys) mit Prompt-Entwurf. **Kosten-Schätzung** für alle geplanten Generierungen.

**Erst nach Freigabe weiter.** Korrekturen hier kosten nichts.

### 4. KI-Voiceover (Higgsfield)
- Engine `text2speech_v2`, Variante `elevenlabs`. **Solleva-Stimme: «Andre»** (voice_id `f1e8226e-2248-4d5f-b43c-0a79e9949dbf`, preset). Bei neuen Kanälen 3 Proben zur Wahl.
- Kosten vorher nennen (ca. 0,15 Credits pro Satz). **Jeder Satz als eigene Datei** (Batch).
- Stille vorne/hinten wegschneiden, auf −16 LUFS normalisieren; Wortgrenzen per Hüllkurve (10 ms) messen. Pausen ~0,2–0,3 s, nach dem Hook eine kurze Lesepause, am Schluss ~1,6–2 s Halt.
- Alle Zeiten in **einer** Zeitleiste (Frames bei 30 fps, Wortmarken pro Satz). Jeder visuelle Beat sitzt auf einem gesprochenen Wort.

### 5. 5-Sekunden-Stiltest (Pflicht-Freigabe, erst hier fliessen Credits)
- Vorher die Kontrolle «sieht es nach KI aus?» (Look-System, Punkt 6) am Kontaktbogen machen.
- Nur den Hook bzw. Signature-Moment fertig bauen: Kamera, Hintergrund, Objekt, Typografie, erster Zoom-Through, Stimme, Sounds.
- Higgsfield **nur für diese Szene**; lieber 2 Varianten als 1 blind.
- Als MP4 abgeben + Kontrollbilder. Frage: «Hat das den WOW-Effekt? Was fehlt noch?» Nur bei Ja das ganze Reel bauen.

### 6. Ganzes Reel bauen
- Bei Collage/filmisch mit durchgehender Kamera **eine Version** (der Stiltest ersetzt den A/B-Vergleich). Bei UI-/Website-Themen bleibt **A «Interaktive UI im ganzen Bild»** (Cursor treibt die Story, durchgehende Arbeitsfläche, Ende im grossen CTA-Button) gegen **B «Text oben + Karte»** mit Best-of-Schnitt Standard.
- Objekte und Hintergründe für alle Szenen in **einem** Durchgang generieren (höchstens 8 Higgsfield-Aufträge gleichzeitig, sonst 429), Objekte freistellen, in `assets/<reel>/` speichern.
- **Zoom-Through bauen**: Fenster (9:16) vollständig innerhalb des sichtbaren Portal-Ausschnitts (bei runden Portalen: Ecken im Kreis); freie Formen (Herz, Tropfen) als SVG-Maske, nicht CSS `path()`; Hintergründe der eingebetteten Szene gross genug (Rand mit gespiegelter Textur), damit nie Leerfläche aufblitzt. Bildabweichung am Wechsel messen (≈ letzter Zoom-Schritt).
- **Animierte Figuren/Karten** (z. B. Joker lacht, flippt Münze): Startbild auf 9:16-Fläche setzen (Kling kann nur 16:9/9:16/1:1), 2 Varianten generieren, beste wählen, Kartenbereich ausschneiden, Tempo anpassen und als **Bildfolge** einbauen (läuft so auch in Portalen und mit Bewegungsunschärfe synchron). Endbild = Quellframe, der dem letzten Clip-Frame entspricht; Zielobjekt im Endbild neu vermessen.
- **Karten-Walzen**: Symbole sind Bilder in `assets/cards/` (2:3); Walzenfeld im Format 2:3.

### 7. Kontrolle während des Baus
- Kontrollbilder an jeder Szene, jedem Wechsel und jedem Textaufbau rendern (`REMOTION_UNSCHAERFE=1` für schnelle Stills ohne Dateiänderung), **mit Safe-Zone-Rahmen** überlagern, als Kontaktbogen ansehen.
- Prüfen: Text in der Zone, keine leeren Flächen, Kontrast, keine Lücken/Sprünge beim Wechsel, kein Objekt verschwindet für einen Frame (`landung()` statt `overshoot()`).

### 8. Sound und Musik
**Effekte:** jeden Sound auf seinen Hit vermessen (`sounds.json`) und exakt platzieren; nie zwei wichtige gleichzeitig; Lautstärken deutlich unter der Stimme (ausser bewusste Charakter-Sounds). Dazu die Regeln «Sound-Design» im Abschnitt «Aus Zanes Premium Animations übernommen» (Geste einmal vertonen, Pegel einzeln, Kontrolle).

**Musik:**
- Hat der Nutzer einen Song/eine Lizenz: diesen verwenden. Sonst **3 Varianten** generieren (Higgsfield ElevenLabs Music, instrumental, ~5 Credits pro 36 s), Richtung aus einer Referenz ableiten (Tempo, Tonart, Energieverlauf messen), z. B. «Jahrmarkt-Hip-Hop», «Noir-Jazz», «Kino-Puls». Jede Variante unter das fertige Reel mischen und dem Nutzer zur Wahl schicken. Gewählte Richtung in `CLAUDE.md` festhalten (Spielautomat: «Kino-Puls», 103 BPM, d-Moll, Streicher/Klavier, kein klassischer Beat).
- Musik ~10 dB unter der Stimme, **Sidechain-Ducking** auf die Stimme, kurzes Fade-in, 0,8 s Fade-out. Immer auch eine Fassung **ohne Musik** abgeben.
- Claude hört nicht: Klangurteil immer beim Nutzer abholen.

**Mix:** Stimme klar oben, Gesamt **−14 LUFS**, Peak ≤ −1 dBFS, nachmessen (ebur128). Keine ungewollte Stille.

### 9. Rendern und abgeben
- **Video:** 1080×1920, 30 fps, H.264, **yuv420p TV-Range** (Remotion liefert oft `yuvj420p`/Full-Range → `scale=in_range=full:out_range=tv,format=yuv420p`; auch nach Ton-Austausch mit `-c:v copy` prüfen!), CRF 18–20, AAC 48 kHz.
- **Fassungen** in `out/abgabe/`: `<name>-vN.mp4` (mit Musik), `-klein.mp4` (zum Verschicken), `-ohne-musik.mp4`, `-effekte.wav` (nur Effekte, volle Länge ab 0:00, Stille dazwischen), dazu **Übersicht mit einem Frame pro Sekunde und Safe-Zone-Rahmen** (`-uebersicht.png`).
- Nur Ton geändert: Ton-Spur mit `--codec=wav` rendern und unter das bestehende Bild legen, statt das Bild neu zu rendern.
- **Bericht an den Nutzer**: was umgesetzt wurde (pro Feedback-Punkt), was bewusst anders/weggelassen wurde und warum, verbrauchte Credits (mit `transactions` gegenprüfen), Messwerte (Lautheit, Peak, Loop-Abweichung), was nur als Standbild geprüft und was nicht gehört wurde.
- Code, Assets und Logbuch auf den Reel-Branch committen und pushen; am Schluss auf Wunsch Pull Request nach `main`.

### 10. Selbstprüfung vor jeder Abgabe (messen, nicht schätzen)
- Jede Referenz-Notiz und jeder Feedback-Punkt umgesetzt oder begründet weggelassen.
- Länge 30–35 s, höchstens 8–9 Szenen; Hook-Wort bis 0,8 s; CTA ≥ 1,5 s; Loop letzter ≈ erster Frame.
- Jeder Satz hat genau einen Moment auf einem bestimmten Wort; neues Ereignis mindestens alle 2 s.
- Alle Texte in x 95–900 / y ≥ 300 (Safe-Zone-Übersicht), keine leere Papierfläche > 0,2 s, Kontrast ok, keine halb angeschnittenen Deko-Elemente.
- Jeder Zoom-Through ohne Aufblitzen des Objektrands, Wechsel-Abweichung ≈ letzter Zoom-Schritt.
- Keine Smileys, kein KI-Text in generierten Bildern, keine erfundenen Fakten.
- Ton: −14 LUFS ±1, Peak ≤ −1 dBTP, nur natürliche Effekte, nie zwei wichtige Sounds gleichzeitig.
- motion-design-Prüfliste abgehakt.

### 11. Feedback-Runden
- Feedback als nummerierte Liste übernehmen, nur das Genannte ändern, Stimm-Timing bleibt fix (Ausnahme: Kürzen auf Wunsch).
- **Mehrere kurze Runden** (3–4 sind normal): pro Runde wenige konkrete Notizen («Whoosh leiser», «Ende einen Beat länger», «Übergang 3 fixen»), schnell umsetzen, Ausschnitt statt ganzes Reel zeigen. Bei Geschmacksfragen 2 Varianten zeigen statt raten.
- Was der Nutzer korrigiert, als dauerhafte Regel in `CLAUDE.md` und in die Skill-Kopie `skill/reel-produktion/SKILL.md` zurückschreiben; im Logbuch vermerken.

---

## Stil-Steckbriefe (Basis pro Kanal)

**Solleva** (Webdesign, Olten/Aarau)
- Basis-Look «hell, ruhig, violett»: Papier #F6F5FC, Lavendel #ECE6FF, Staubgrau #EEEDF3, Nacht #070A24 (Kontrast/CTA), Tinte #14123A, Grau #6E6C92 / #D5D1E9 / #E4E1F3, Akzent Violett #6C3FD4, Lavendel-Akzent #A98BFF, Cyan #8FE3FF (nur auf Nacht), Gold #F2C46D (Sterne).
- Stil-Rezepte für Abwechslung: **R01 Halbton-Collage** (Papier #ECE9E2, Schwarz #121212, Rot #D7232B, Gelb #FFD21F, Violett #6C3FD4; Halbton-Ausschnitte mit weissem Papierrand, gerissenes Papier, Textur-Hintergründe; vom Nutzer gut befunden), **R02 Papiertheater** (Entwurf). Violett bleibt als Verbindung zur Marke.
- Schrift: Barlow 800, Instrument Serif kursiv (Schlüsselwörter), JetBrains Mono (Etiketten); in Rezepten zusätzlich Rye, IM Fell, Caveat.
- Endkarte: Solleva-Logo, «@solleva.ch», CTA **«Folge für mehr»**, Claim «Heb dich von der Masse ab.»
- Stimme: Andre. Ich-Form oder neutraler Erzähler.

**giani.hockey** (Hockey, persönlich)
- Noch festzulegen (Pinterest-Referenzen). Vorschlag: Eis-Weiss + eine Teamfarbe + Schwarz, sportliche Condensed-Sans, Motive Scoreboard, Taktiktafel, Puck, Statistik. Echte Hockey-Aufnahmen haben Vorrang.

**Lieblingsfund** (Geschenkideen, Pinterest/Amazon)
- Creme #FBF3EA, Sand #F6EDE3, Terracotta #C2694B/#A4523A, Gold #F2C46D, Salbei #8C9A7E, Tinte #3A2A22; Fraunces italic + DM Sans.
- Immer «Anzeige | Affiliate-Link», keine festen Preise.

---

## Technik-Notizen (Cloud-Umgebung)
- Remotion: eigene Dateien, kein Wizard. Browser `/opt/pw-browsers/chromium_headless_shell-*/…/chrome-headless-shell` in `remotion.config.ts`, `setDelayRenderTimeoutInMilliseconds(240000)`. Schriften lokal als woff2 in `public/fonts/` (`@fontsource/*` via npm; Google-Fonts-CDN ist blockiert).
- Bewegungsunschärfe = Sub-Frame-Mittelung (6 Proben); ganzes Reel rendert ca. 30 min. Schnelle Stills: `REMOTION_UNSCHAERFE=1`. Bei starkem Zoom teure Filter (weisser Papierrand) vereinfachen; dritte Portal-Ebene erst rendern, wenn die Fahrt in die zweite läuft.
- Lange Renders im Hintergrund starten (`run_in_background`) und erst danach weiterarbeiten; Status in einer Log-Datei.
- Higgsfield: Downloads von `d8j0ntlcm91z4.cloudfront.net`. **`upload.higgsfield.ai` ist gesperrt** → eigene Bilder ins (öffentliche) Repo pushen und per `media_import_url` mit `raw.githubusercontent.com/<owner>/<repo>/<commit>/<pfad>` importieren (Nutzer darauf hinweisen, dass das Repo öffentlich ist). Höchstens 8 Aufträge gleichzeitig. Bilder: `gpt_image_2_6` (Objekte 0,25–0,5, Texturen 2k ~1 Credit), Freistellen `remove_background`, Video `kling3_0` (5 s pro ~8,75), Musik `elevenlabs_music_v2_5`, Sounds `mirelo_text_to_audio`, Stimme `text2speech_v2`.
- Higgsfield-Referenzbild ohne Upload: die **job_id einer früheren Generierung** als Referenz-Medium angeben. Wörter wie «old master paintings» lösen falschen NSFW-Alarm aus → «landscape oil paintings», «fully dressed visitors».
- Mixkit-Sounds: Suchseiten unter `mixkit.co/free-sound-effects/<begriff>/`, Dateien unter `assets.mixkit.co/active_storage/sfx/<id>/<id>-preview.mp3`.
- Analyse: ffmpeg (Frames, `tile`, Szenen, `ebur128`, `silencedetect`), Python/Pillow/numpy, librosa (Tempo, Tonart, Grundton). Uploads des Nutzers in eigenem Ordner ablegen, nur lesen.
- Subagenten nur auf Wunsch des Nutzers; dann diesen Skill vollständig in den Auftrag kopieren.