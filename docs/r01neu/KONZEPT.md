# Reel 01 neu «Wer steht im Licht?» (Entwurf, noch nicht freigegeben)

Neubau von Reel 01 «Unsichtbar» (v10, Branch `reel-01-unsichtbar`) nach aktuellem Skill: Fluss-Kamera K06, Zoom-Throughs, Textur-Welten, Archivo 900, dunkel.

## Entscheide (Gianluca, 03.12.2026)
- Look **dunkel** (Schiefer, Glas, Marmor in Violett-/Pinklicht), Referenzen: `docs/referenzen/ref09-r01neu.md`
- Text schärfen, weniger Werbung
- Stimme **René Deutschmann** (ElevenLabs `muSxG4dqYjBCkbpXqbEl`, `eleven_v4`, ein Take + Scribe-Wortzeiten)
- Statuen **neu generieren** im Pink-Violett-Licht
- Musik: Claude wählt, Gianluca prüft
- Offen: Kamera-Referenzen (Clips) vom Nutzer

## Übernehmen aus Reel 01 (keine Credits)
`assets/r01/`: Glas-Kiesel A/B (900 px, freigestellt), Kieselfeld (nur falls passend), alte Statuen nur als Platzhalter.

## Skript-Entwurf v0
| # | Satz | Schlüsselwort | Bild / Welt | Typo-Idee | Übergang |
|---|---|---|---|---|---|
| 1 | Gerade sucht jemand genau das, was du machst. | SUCHT | Riesenwort füllt das Bild, Suchfeld im Dunkeln | Riesenwort angeschnitten → Stapel | Fahrt ins Suchfeld |
| 2 | Und findet: deine Konkurrenz. | KONKURRENZ | Glas-Schach auf Schiefer, Spot auf die fremde Figur | Prägeschrift | Fahrt durch die Glasfigur |
| 3 | Du? Irgendwo auf Seite zwei. | SEITE 2 | violette Dünen, Kugel weit weg | riesige «2» liegt in der Wüste | Gleiten über die Dünen |
| 4 | Da klickt fast niemand. | NIEMAND | leuchtender Button im Leeren; «…und tschüss» | wellende Buchstaben | Split-Screen (harter Bruch) |
| 5 | Dabei machst du richtig gute Arbeit. | ARBEIT | Bildhauer-Statue in Pink-Violett | Gravur im Marmor | Schwenk am Meissel vorbei |
| 6 | Nur: Im Dunkeln sieht sie keiner. | KEINER | Licht geht aus | Wort nur als Kontur | Schwarz |
| 7 | Sichtbar wird man nicht zufällig. | ZUFALL | Spot von oben findet den Glasstein | Wiederholungs-Stapel | – |
| 8 | Solleva heisst: anheben. | ANHEBEN | **Signature**: Stein hebt ab aufs Podest, einmal Lichtfasern | Wortmarke Solleva | Zoom-Through in den Stein |
| 9 | Folge für mehr. | – | Endkarte, Loop zurück zu Satz 1 | wie Hook (Klammer) | Rausfahrt = erstes Bild |

Fakt zu Satz 4 (zu prüfen, Quelle nennen): Backlinko-Analyse von 4 Mio. Google-Suchen, nur ca. 0,6 % klicken auf Seite 2. Im Satz keine Zahl, nur «fast niemand».

## Storyboard v0 (03.12.2026)
`docs/r01neu/storyboard-v0.png` (Composition `R01NeuStoryboard`, 10 Bilder, Safe-Zone-Rahmen). Platzhalter gelb markiert, alte Statue nur Stand-in.

## Kosten-Schätzung Higgsfield (Quote 03.12.2026)
| Auftrag | Modell | Stück | Credits |
|---|---|---|---|
| Schiefer-Textur 9:16 | gpt_image_2_6 | 2 Varianten | 1,5 |
| Glas-Schach (König + Bauer) | gpt_image_2_6 | 2 | 1,5 |
| Violette Dünen + Glaskugel | gpt_image_2_6 | 2 | 1,5 |
| Bildhauer-Statue Pink-Violett-Licht | gpt_image_2_6 | 2 | 1,5 |
| **Bilder total** | | | **6,0** |
| Option Kling: Orbit Glasstein (5 s) | kling3_0 | 2 | 20 |
| Option Kling: Orbit Bildhauer (5 s) | kling3_0 | 2 | 20 |
Freistellen lokal (rembg), keine Credits. Stimme ElevenLabs (René Deutschmann), ein Take, wenige Cent.

## Freigabe (Gianluca, 03.12.2026)
- Skript v0 freigegeben, Storyboard-Richtung ok.
- Kling: **beide Orbits** (Glasstein + Bildhauer, je 2 Varianten, ~40 Credits) + 4 Bilder (~6 Credits).
- Start 04.12.2026 (Higgsfield-Credits erst dann verfügbar).

## Nächste Schritte
1. Stimme René Deutschmann (ElevenLabs, ein Take) + Scribe-Wortzeiten → Zeitleiste
2. Higgsfield: 4 Bilder (je 2 Varianten) → Nutzer wählt → lokal freistellen
3. Kling: Orbit Glasstein + Bildhauer (je 2 Varianten)
4. 5-Sekunden-Stiltest: Hook + Flug ins Suchfeld + Stimme + 3 Swoosh-Kandidaten → Freigabe
5. Ganzes Reel (K06 Fluss-Kamera), Mix, Abgabe, Logbuch

## Stand 03.12.2026 abends
- Motion-Modul M01 Kartenflug v2 (`src/motion/M01Kartenflug.tsx`): Kamera als **eine** durchgehende Kurve, von Gianluca als «definitiv besser» bestätigt. v1 (Phasen aneinandergehängt) ruckelte.
- Offen für morgen: Farbrichtung (Gianluca mag Violett nicht mehr: a neutral Schwarz/Kühlweiss, b Tiefblau, c warm Bernstein; für alle Reels oder nur dieses?), Planet/Hintergrund als Higgsfield-Bild (Freigabe), dann Typo-Modul, Kalenderblätter, Filmcrew-Liste nach gleichem Ablauf.

## Story v1 «Der graue Pin» (04.12.2026, Entscheide Gianluca)
Referenz-Clips sind abgeschlossen (Bausteine M01 Kartenflug, M02 Typo); ab jetzt eigene Story, Referenzen nur noch für Technik/Gefühl.
- **Hauptfigur:** der graue, gestrichelte «Du»-Pin aus M01 (roter Faden durchs ganze Reel). Glas-Schach und Dünen fallen weg: eine Welt (Stadtplan) + das Innere des Pins.
- **Satz 3/4 (Variante c):** Physik-Moment: der Pin kippt über die Kante von Seite 1, fällt auf Seite 2, rollt aus und bleibt liegen. Oben auf Seite 1 wird geklickt, unten passiert nichts.
- **Ende:** Pin wird angehoben und **leuchtet sichtbar**, kein «Platz 1»-Versprechen.
| # | Satz | Bild |
|---|---|---|
| 1 | Gerade sucht jemand genau das, was du machst. | M01: Fahrt in die Glaskarte, Stadtplan |
| 2 | Und findet: deine Konkurrenz. | Pins fallen mit Sternen, grauer «Du»-Pin daneben |
| 3 | Du? Irgendwo auf Seite zwei. | M02: KONKURRENZ-Stapel → SEITE 1 vs SEITE 2; Pin kippt über die Kante, fällt, rollt aus |
| 4 | Da klickt fast niemand. | Seite 1: Cursor klickt; Seite 2: Pin liegt still |
| 5 | Dabei machst du richtig gute Arbeit. | Fahrt in den Pin: drin wird gearbeitet (offen: Bildhauer oder echtes Handwerk) |
| 6 | Nur: Im Dunkeln sieht sie keiner. | Licht geht aus |
| 7 | Sichtbar wird man nicht zufällig. | Lichtkegel sucht und findet den Pin |
| 8 | Solleva heisst: anheben. | Pin wird angehoben, füllt sich mit Licht |
| 9 | Folge für mehr. | Rausfahrt: Pin leuchtet im Stadtplan, Loop zum Anfang |

## Stimme (04.12.)
- ElevenLabs eleven_v4, René Deutschmann, 2 Takes: `assets/r01neu/stimme/take-a.mp3` (19,2 s) und `take-b.mp3` (19,7 s, etwas langsamer).
- Wortzeiten: `take-a-woerter.json`, `take-b-woerter.json`. Regie-Tags wurden **nicht** gesprochen (Pegel und Tonhöhe geprüft; «Du?» steigt von ~100 auf ~270 Hz, danach 0,45 s Pause).
- Szenen-Anker Take A: «Konkurrenz» 4,48 · «Du?» 5,53 · «Seite zwei» 6,76 · «niemand» 8,52 · «Arbeit» 10,72 · «Dunkeln» 12,40 · «Sichtbar» 14,14 · «Solleva» 16,30 · «anheben» 17,40 · «mehr» 19,28.

## Storyboard v1 «Der graue Pin» (04.12.)
Stimme: **Take B** (Wahl Gianluca). `docs/r01neu/storyboard-v1.png`, Composition `R01NeuStoryboardPin` (`src/reels/r01neu/StoryboardPin.tsx`), grosser Pin in `src/reels/r01neu/Pin.tsx`.
Anker Take B: «Und findet» 3,31 · «Konkurrenz» 4,56 · «Du?» 5,61 · «Seite zwei» 6,92 · «niemand» 8,64 · «Dabei» 9,44 · «Arbeit» 10,96 · «Dunkeln» 12,60 · «Sichtbar» 14,40 · «zufällig» 15,48 · «Solleva» 16,48 · «anheben» 17,72 · «Folge» 18,56 · Ende 19,76.
Zu beachten im Bau: M01 dauert heute 3 s, das Label wechselt schon bei ~1 s; im Reel wird M01 auf die Stimme gestreckt (Label-Wechsel auf «Und findet» 3,31 s, Pins fallen ab dort).

## Storyboard-Freigabe + Stiltest v1 (04.12.)
- Freigabe Gianluca: Abfolge passt; Szene 6 **ohne Zahlen**; Szene 7 Flug durch den Pin-Punkt (Bullauge) **ja**.
- Stiltest v1 (`R01NeuStiltest`, `src/reels/r01neu/Stiltest.tsx`, `docs/r01neu/stiltest-v1.mp4`, 5,3 s = Take B 4,20–9,55 s):
  Ende M01 → M02-Stapel auf «Konkurrenz» → harter Schnitt auf «Du?» (Pin taucht mit Feder auf, schwankt) → «Irgendwo»: Seite 1 fällt von oben,
  ihre Kante trifft den Kopf des Pins und stösst ihn hinunter (Physik-Simulation: Schwerkraft, 2 Aufpraller, schaukelt in die Liegelage) →
  «Seite» wird geschrieben → «Da klickt»: Seite 1 wird zur Trefferliste, Cursor klickt zweimal, unten liegt der Pin still.
- Ton: swish-06 (Stapel), klick-04 (Pin taucht auf), papier-05 (Seite 1 landet), swish-03 (Fall), schlag-07 (Aufprall + leiser zweiter), papier-01 (rutscht aus), klick-03 (2 Mausklicks).
- Abweichung zum Storyboard: Pin kippt nicht selbst über die Kante, **Seite 1 stösst ihn hinunter** (liest sich physikalisch sauberer; Bild: die Konkurrenz drückt dich auf Seite 2).

## Ganzes Reel v1 (04.12., Freigabe Stiltest «passt, bau das ganze Reel»)
Composition `R01Neu` (`src/reels/r01neu/Reel01Neu.tsx`, Props `stimme`/`effekte`), 650 Frames = 21,7 s, Render `out/r01neu/reel01neu-v1.mp4`.
| Frames | Stimme | Bild |
|---|---|---|
| 0–135 | Gerade sucht jemand … Und findet | M01 (Pins fallen ab «Und findet» 3,31 s, Label wechselt dort) |
| 135–168 | deine Konkurrenz | M02 Stapel |
| 168–262 | Du? … Seite zwei … klickt fast niemand | Stiltest v1 unverändert |
| 262–306 | Dabei | Flug durch den Pin-Punkt (Bullauge), Bildhauer innen |
| 306–428 | machst du richtig gute Arbeit. Nur: Im Dunkeln sieht sie keiner. | Bildhauer, 2 Meisselschläge mit Splittern, «GUTE ARBEIT.» steigt auf; bei «Dunkeln» Glühbirne aus, «KEINER.» als Kontur |
| 428–464 | Sichtbar wird man | Rausflug aus dem Pin-Punkt auf den dunklen Stadtplan |
| 464–557 | nicht zufällig. Solleva heisst: anheben. | Lichtkegel findet den Pin, «nicht zufällig.» getippt; Kamera fährt an den Pin, er hebt ab und füllt sich mit Licht |
| 557–650 | Folge für mehr. | Rausfahrt (M01-Kamera rückwärts mit Minimum-Jerk) bis zur Glaskarte = erstes Bild; Pin leuchtet; Endkarte, Tipp → «Folge ich ✓» |
Neu in M01: Props `pinsAb`, `labelAb`, `ohneDu`, Helfer `m01Du(bild)`. `Filmlook` hat jetzt `vignette` (Standard 0,42).

## Feedback v1 + neuer Schluss «Museum» (04.12. abends; in v2 umgesetzt)
- Feedback Gianluca: v1 «sehr stark», besonders die ruhige Kamera. Pins kamen zu spät (Loch bis 4 s) → **erledigt**: Pins fallen ab ~1 s, alle 0,4 s (`PINS_AB`/`PINS_TAKT`, Vorschau `docs/r01neu/anfang-v2.mp4`).
- Schluss mit dem leuchtenden Pin zu schwach. Variante «Seite 1 + Klick» (`storyboard-schluss.png`) **abgelehnt**: nicht wieder an einen früheren Ort zurück.
- **Gewählt: Museum** (Farben dürfen von Solleva abweichen: Museumsgrün, Gold, Holz, roter Samt):
  dunkle Werkstatt → «Sichtbar wird man»: Klack, ein Scheinwerfer auf die Statue, Kamera fährt zurück, wir stehen in einer dunklen Museumshalle →
  «nicht zufällig»: klack-klack-klack, weitere Scheinwerfer, Halle mit Besuchern sichtbar → «Solleva heisst: anheben»: Marmorsockel fährt aus dem Boden,
  hebt die Statue, Kamera weiter zurück → «Folge für mehr» als Museumsschild, Tipp → «Folge ich ✓».
- **Freigegeben und generiert** (Higgsfield gpt_image_2_6, 0,75 Credits/Bild, Guthaben 1200): Museumshalle 9:16 (2 Varianten) + gleiche Statue ganze Figur nach Vorlage bildhauer-b (2 Varianten), dann freistellen. ≈ 3–5 Credits.

## v2 (08.12.2026): Museum-Schluss
Bilder: Gianluca wählte Museum A (grüne Halle) und Statue A («beide A»). Statue per Farbschlüssel freigestellt: `assets/r01neu/frei/statue-a.png`.

| Frame | s | Was |
|---|---|---|
| 430 | 14,33 | harter Schnitt im Dunkeln (Werkstatt ist schon fast schwarz) |
| 432 | 14,40 | «Sichtbar»: Klack, ein Spot von oben auf die Statue (Staub im Kegel), Kamera s 1,75 fährt ruhig zurück |
| 459 / 465 / 471 | 15,3–15,7 | «nicht zufällig»: klack-klack-klack, Lampe um Lampe: Besucher links, Besucherin + rote Bank rechts, Tür hinten |
| 492–520 | 16,4–17,3 | «Solleva»: Klack, die ganze Halle wird hell; Decke oben bleibt abgedunkelt für die Schrift |
| 504–546 | 16,8–18,2 | «anheben»: schwarzer Marmorsockel mit Messingtafel «Solleva» kommt aus dem Boden und hebt die Statue um 240 px (minimum jerk), tiefer Schlag beim Einrasten |
| 557 | 18,56 | «Folge»: «FOLGE FÜR MEHR» wird in die Tafel geschrieben, dann «@solleva.ch»; Kamera fährt langsam an die Tafel |
| 606 | 20,2 | Tipp auf die Tafel → «FOLGE ICH ✓», Messing-Glanz; Halt bis 660 (22,0 s) |

Weg: Stadtplan, Rausflug aus dem Pin-Punkt, Lichtkegel-Suche und Endkarten-Knopf. Abgabe: `docs/r01neu/reel01neu-v2.mp4` (−14,0 LUFS, Peak −1,4 dBFS).

## v3 (10.12.2026): Feedback v2
- Statue (mit Sockel und Spot) auf 70 % verkleinert und weiter hinten in die Halle gestellt (Fusspunkt y 1350 statt 1600); Schlussfahrt geht näher an die Messingtafel (s 1,45).
- Sounds: die vier Klicks hintereinander (Lampen + «Solleva») sind weg. Spot: schwerer Scheinwerfer-Schalter (`neu-heavy-studio-light-s-4`); Halle: leises Gemurmel mit Schritten und Hall setzt mit den Lampen ein (`raum-01-museum-halle`, aus Mixkit 365); Sockel: Stein schleift tief (`stein-02-schleifen-tief`, Mixkit 3195) und rastet mit einem Steinschlag ein (`stein-01-sockel-rastet`, Mixkit 3127) statt Trommel-Schlag.
- Schrift: «nicht zufällig.» wird nicht mehr Buchstabe für Buchstabe getippt, sondern blendet Wort für Wort weich ein, synchron zur Stimme; «FOLGE FÜR MEHR» auf der Tafel blendet weich ein statt getippt zu werden. Einflug bleibt nur auf «anheben.».

## v4 (11.12.2026): zurück zu v2, nur der Aufsetzer neu
- Gianluca findet v2 am besten (grosse Statue vorne, Klacks, getippte Schrift). v3-Änderungen (kleinere Statue, Museums-Gemurmel, Steinschleifen, weiche Schrift) sind zurückgenommen; die Sounddateien bleiben im Kit.
- Hörproben Aufsetzer: Runde 1–3 (Stein, Golem-Steinschlag, Holztür, weicher Boom, Mechanik, Stempel, dezenter Aufprall, ohne) gefielen nicht, auch wegen Steinschleifen/Gemurmel im v3-Umfeld.
- v4: «Knall» `schlag-02` (Trommel) ersetzt durch `neu-subtle-epic-impact-1` (dezenter tiefer Aufprall, vol 0,5). Hörprobe im v2-Umfeld: `docs/r01neu/hoerprobe-aufsetzer-v2.mp4` (bisher, 1 dezent, 2 Stempel, 3 Holztür, 4 ohne).

## v5 (11.12.2026): Aufsetzer von ElevenLabs
- Gianluca hat mit meinen Prompts zwei Sounds bei ElevenLabs generiert («Heavy stone settling» 1 und 4). Im Kit als `neu-stein-setzt-sich-1` (Schlag sofort, +4,8 dB) und `neu-stein-setzt-sich-4` (leiser Vorlauf, Schlag bei 0,65 s, +9,3 dB), beide Spitze −1 dBFS.
- Reel unverändert v2/v4, Aufsetzer per Prop `aufsetzer` ("1" oder "4"). **Gewählt: ElevenLabs 4** (Standard). Abgabe: `reel01neu-v5.mp4`; Hörprobe `hoerprobe-aufsetzer-elevenlabs.mp4` (v4 dezent, 1, 4).

**Status 11.12.2026: fertig, von Gianluca freigegeben (v5 mit Aufsetzer ElevenLabs 4).**

## v6 (11.12.2026): Musik «Museum Light»
- Musik von Gianluca bei ElevenLabs gefunden/generiert: `assets/r01neu/musik/museum-light.mp3` (30 s, ≈ 84 BPM, Klavier-Puls + Streicher, Takt ≈ 2,86 s, Schlussakkord ab 23,57 s).
- Mischung mit `bash tools/r01neu_mix.sh v6` auf `reel01neu-v5.mp4`: Schlussakkord auf dem Aufsetzer der Statue (Reel 18,13 s), Taktwechsel auf «Seite zwei», Musik im Dunkeln auf 35 %, mit dem Scheinwerfer zurück, unter der Stimme geduckt (Sidechain), Ausklang unter der Endkarte ausgeglichen. Musik etwa 10–13 dB unter Stimme+Effekten. −14,0 LUFS, Spitze −1,4 dBFS.
- `reel01neu-v5.mp4` bleibt als Fassung ohne Musik (falls die Musik in Instagram gewählt wird).
