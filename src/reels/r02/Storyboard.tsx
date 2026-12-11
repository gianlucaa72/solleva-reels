// Storyboard v1 Reel 2 «Vier Schichten» (ein Frame = ein Schlüsselbild). Zeiten geschätzt (noch keine Stimme).
// Referenzen: docs/referenzen/ref13-r02-karten.md (A Stapel, B Bogen, D Flip-Morph / Aufklappen).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { SchriftenR04 } from "../r04/Look";
import { SafeZone } from "../r05/Look";
import {
  Ton, Bahn, Chip, GymSeite, Handy, Karte, KartenArt, KreisDiagramm, KurvenDiagramm, Knopf3D, LogoKachel,
  Kapsel, mono, Platzhalter, r02, Stoppuhr, Welt, wortDunkel, wortHell, zeile,
} from "./Look";

// ---------- Stapel (Ref. A): vorderste Karte gross, dahinter Streifen ----------
const STAPEL = { x: 90, y: 600, w: 900, h: 900, stufe: 70 };
const Stapel: React.FC<{ arten: KartenArt[]; children?: React.ReactNode; vorneTransform?: string; hinterTransform?: string }> = ({ arten, children, vorneTransform, hinterTransform }) => (
  <AbsoluteFill style={{ perspective: 2400 }}>
    {/* Bodenschatten */}
    <div style={{ position: "absolute", left: STAPEL.x + 60, top: STAPEL.y + STAPEL.h - 30, width: STAPEL.w - 120, height: 90, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(40,42,60,.35), transparent)", filter: "blur(10px)" }} />
    {arten.slice(1).map((art, j) => {
      const i = arten.length - 1 - j; // hinterste zuerst zeichnen
      const a = arten[i];
      const s = 1 - i * 0.06;
      return (
        <Karte key={i} art={a} w={STAPEL.w * s} h={STAPEL.h} x={STAPEL.x + (STAPEL.w * (1 - s)) / 2} y={STAPEL.y - STAPEL.stufe * i} transform={hinterTransform}>
          {a === "violett" && <div style={{ position: "absolute", left: 36, top: 14, ...wortDunkel(40, 2) }}>Marke</div>}
          {a === "papier" && <div style={{ position: "absolute", left: 36, top: 14, ...wortHell(40, 2) }}>Struktur</div>}
          {a === "tinte" && <div style={{ position: "absolute", left: 36, top: 14, ...wortDunkel(40, 2) }}>Handlung</div>}
          {a === "glas" && <div style={{ position: "absolute", left: 36, top: 16, ...mono(26), opacity: 0.55 }}>04 · ???</div>}
        </Karte>
      );
    })}
    <Karte art={arten[0]} w={STAPEL.w} h={STAPEL.h} x={STAPEL.x} y={STAPEL.y} transform={vorneTransform}>{children}</Karte>
  </AbsoluteFill>
);

// ---------- Bogen (Ref. B): Karten auf einem Kreisbogen um einen Punkt links ausserhalb ----------
const BOGEN = { px: -420, py: 1150, r: 1060, w: 720, h: 450 };
const BogenKarte: React.FC<{ winkel: number; art: KartenArt; children?: React.ReactNode }> = ({ winkel, art, children }) => {
  const a = (winkel * Math.PI) / 180;
  const cx = BOGEN.px + BOGEN.r * Math.cos(a);
  const cy = BOGEN.py + BOGEN.r * Math.sin(a);
  return (
    <Karte art={art} w={BOGEN.w} h={BOGEN.h} x={cx - BOGEN.w / 2} y={cy - BOGEN.h / 2} transform={`rotate(${winkel + 8}deg) rotateY(-14deg)`}>{children}</Karte>
  );
};
const Bogen: React.FC<{ dreh: number; glasNie?: boolean }> = ({ dreh, glasNie }) => {
  const karten: { art: KartenArt; inhalt: React.ReactNode }[] = [
    { art: "violett", inhalt: <><div style={{ position: "absolute", right: 40, top: 10, ...wortDunkel(330, 8) }}>4</div><div style={{ position: "absolute", left: 40, bottom: 40, ...mono(26, "#fff") }}>01 MARKE</div></> },
    { art: "papier", inhalt: <><GymSeite w={BOGEN.w} h={BOGEN.h * 1.6} /><div style={{ position: "absolute", left: 40, bottom: 30, ...mono(26) }}>02 STRUKTUR</div></> },
    { art: "tinte", inhalt: <><div style={{ position: "absolute", left: 160, top: 170 }}><Knopf3D w={400} text="Probetraining buchen" /></div><div style={{ position: "absolute", left: 40, bottom: 30, ...mono(26, "#fff") }}>03 HANDLUNG</div></> },
    { art: "glas", inhalt: glasNie ? <div style={{ position: "absolute", left: 60, top: 90, ...wortHell(260, 0), color: "rgba(255,255,255,.55)", textShadow: "0 0 2px rgba(255,255,255,.9), 0 2px 0 rgba(20,18,58,.12)" }}>NIE</div> : <div style={{ position: "absolute", left: 40, bottom: 30, ...mono(26), opacity: 0.5 }}>04</div> },
  ];
  return (
    <AbsoluteFill style={{ perspective: 2600 }}>
      {karten.map((k, i) => <BogenKarte key={i} winkel={-33 + i * 22 + dreh} art={k.art}>{k.inhalt}</BogenKarte>).reverse()}
    </AbsoluteFill>
  );
};

const HELLGLAS: React.CSSProperties = { background: "linear-gradient(135deg, rgba(255,255,255,.9), rgba(226,220,255,.72))", boxShadow: "0 0 60px rgba(169,139,255,.35), inset 0 2px 0 #fff" };

const Oben: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 300 }) => (
  <div style={{ position: "absolute", top, left: 95, width: 805 }}>{children}</div>
);

// ---------- Szenen ----------
const Szene: React.FC<{ nr: number; tief?: Ton }> = ({ nr, tief = "nacht" }) => {
  switch (nr) {
    case 0: // Hook: Seite fächert sich in den Bogen, riesige 4
      return (
        <AbsoluteFill>
          <Welt ton="lavendel" licht={0.2} />
          <Bogen dreh={0} />
          <Oben><div style={zeile(54)}>Jede gute Website hat</div><div style={{ ...wortHell(120, 7), marginTop: 6 }}>vier Schichten.</div></Oben>
          <Bahn d="M 880 1650 C 980 1350, 980 900, 860 600" />
        </AbsoluteFill>
      );
    case 1: // «nie»: Bogen dreht weiter, Glaskarte kommt nach vorn
      return (
        <AbsoluteFill>
          <Welt ton="lavendel" licht={0.35} />
          <Bogen dreh={-26} glasNie />
          <Oben><div style={zeile(54)}>Die wichtigste siehst du</div></Oben>
          <Bahn d="M 900 1500 C 1000 1200, 980 900, 900 700" />
        </AbsoluteFill>
      );
    case 2: // Bogen schliesst sich zum Stapel, vorne MARKE
      return (
        <AbsoluteFill>
          <Welt ton="lavendel" licht={0.45} />
          <Stapel arten={["violett", "papier", "tinte", "glas"]}>
            <div style={{ position: "absolute", left: 56, top: 50, ...zeile(46, "rgba(255,255,255,.85)") }}>Eins: die</div>
            <div style={{ position: "absolute", left: 50, top: 110, ...wortDunkel(150, 8) }}>Marke.</div>
            <div style={{ position: "absolute", left: 300, top: 420 }}><LogoKachel s={1} /></div>
          </Stapel>
          <Bahn d="M 300 300 C 200 400, 160 500, 200 560" />
        </AbsoluteFill>
      );
    case 3: // Flip-Morph: Logo-Kachel auf der Kante → Farbkarten
      return (
        <AbsoluteFill>
          <Welt ton="lavendel" licht={0.5} />
          <Stapel arten={["violett", "papier", "tinte", "glas"]}>
            <div style={{ position: "absolute", left: 50, top: 110, ...wortDunkel(150, 8) }}>Marke.</div>
            <div style={{ position: "absolute", left: 300, top: 420, transform: "perspective(1200px) rotateY(78deg)" }}><LogoKachel s={1} /></div>
            <div style={{ position: "absolute", left: 120, top: 830, ...mono(26, "#fff"), opacity: 0.85 }}>↻ dreht auf die Kante · wird zum Farbfächer</div>
          </Stapel>
          <Bahn d="M 330 560 C 420 500, 620 500, 700 560" farbe="rgba(255,255,255,.7)" />
        </AbsoluteFill>
      );
    case 4: // Farbkarten landen, Aa, Foto
      return (
        <AbsoluteFill>
          <Welt ton="lavendel" licht={0.55} />
          <Stapel arten={["violett", "papier", "tinte", "glas"]}>
            <div style={{ position: "absolute", left: 56, top: 50, ...zeile(42, "rgba(255,255,255,.9)") }}>Zwei Farben, zwei Schriften,</div>
            <div style={{ position: "absolute", left: 50, top: 104, ...wortDunkel(96, 6) }}>echte Bilder.</div>
            {[{ c: r02.tinte, t: "60 %", r: -14, x: 60 }, { c: "#F6F5FC", t: "30 %", r: -4, x: 200 }, { c: "#8A62F2", t: "10 %", r: 7, x: 340 }].map((k) => (
              <div key={k.t} style={{ position: "absolute", left: k.x, top: 330, width: 220, height: 300, borderRadius: 22, background: k.c, transform: `rotate(${k.r}deg)`, boxShadow: "0 24px 40px rgba(20,10,60,.4)", padding: 22, ...wortHell(56, 0), color: k.c === "#F6F5FC" ? r02.tinte : "#fff", textShadow: "none" }}>{k.t}</div>
            ))}
            <div style={{ position: "absolute", left: 620, top: 330, width: 220, height: 140, borderRadius: 22, background: "#fff", padding: "14px 22px", boxShadow: "0 24px 40px rgba(20,10,60,.4)", ...wortHell(80, 0), textTransform: "none", textShadow: "none" }}>Aa</div>
            <div style={{ position: "absolute", left: 620, top: 490, width: 220, height: 140, borderRadius: 22, background: "#fff", padding: "10px 22px", boxShadow: "0 24px 40px rgba(20,10,60,.4)", fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 90, color: r02.violett }}>Aa</div>
            <Platzhalter w={760} h={190} text="Higgsfield: Trainer-Foto (echte Bilder), freigestellt" style={{ position: "absolute", left: 70, top: 670 }} />
          </Stapel>
        </AbsoluteFill>
      );
    case 5: // Stapel-Wechsel: Marke fällt weg, Struktur vorne, Stoppuhr
      return (
        <AbsoluteFill>
          <Welt ton="raster" licht={0.6} />
          <Stapel arten={["papier", "tinte", "glas"]}>
            <div style={{ position: "absolute", left: 56, top: 50, ...zeile(46) }}>Zwei:</div>
            <div style={{ position: "absolute", left: 50, top: 104, ...wortHell(108, 7) }}>Struktur.</div>
            <div style={{ position: "absolute", left: 40, top: 300 }}><Stoppuhr d={340} sek={5} anteil={1} /></div>
            {/* Kacheln sortieren sich ins Raster */}
            {[[420, 320], [620, 320], [420, 470], [620, 470], [420, 620], [620, 620]].map(([x, y], i) => (
              <div key={i} style={{ position: "absolute", left: x, top: y, width: 180, height: 130, borderRadius: 18, background: i === 0 ? "linear-gradient(120deg,#3b2a1e,#6b4a2c)" : "rgba(20,18,58,.10)", border: "2px solid rgba(20,18,58,.12)", transform: i === 5 ? "translate(60px,40px) rotate(12deg)" : undefined }} />
            ))}
            <div style={{ position: "absolute", left: 60, top: 800, ...zeile(38) }}>In 5 Sekunden klar, was du anbietest.</div>
          </Stapel>
          {/* fallende Marke-Karte */}
          <Karte art="violett" w={900} h={400} x={90} y={1600} transform="rotate(4deg)"><div style={{ position: "absolute", left: 40, top: 20, ...wortDunkel(70, 4) }}>Marke</div></Karte>
          <Bahn d="M 540 1450 L 540 1700" />
        </AbsoluteFill>
      );
    case 6: // Handlung: grosser 3D-Knopf, Tap
      return (
        <AbsoluteFill>
          <Welt ton="baender" licht={0.65} />
          <Stapel arten={["tinte", "glas"]}>
            <div style={{ position: "absolute", left: 56, top: 50, ...zeile(46, "rgba(255,255,255,.85)") }}>Drei: ein</div>
            <div style={{ position: "absolute", left: 50, top: 104, ...wortDunkel(150, 8) }}>Knopf.</div>
            <div style={{ position: "absolute", left: 90, top: 420 }}><Knopf3D w={720} text="Probetraining buchen" druck={1} /></div>
            <div style={{ position: "absolute", left: 560, top: 470 }}>
              {[0.5, 0.9].map((r) => <div key={r} style={{ position: "absolute", left: -90 * r, top: -90 * r, width: 180 * r, height: 180 * r, borderRadius: "50%", border: `4px solid rgba(255,255,255,${0.8 - r * 0.5})` }} />)}
            </div>
            <div style={{ position: "absolute", left: 60, top: 740, ...zeile(40, "rgba(255,255,255,.8)") }}>Anrufen, buchen, fertig.</div>
          </Stapel>
        </AbsoluteFill>
      );
    case 7: // Flip-Morph: Knopf dreht auf die Kante und kommt als Handy zurück
      return (
        <AbsoluteFill>
          <Welt ton="baender" licht={0.7} phase={1} />
          <Stapel arten={["tinte", "glas"]}>
            <div style={{ position: "absolute", left: 50, top: 104, ...wortDunkel(150, 8), opacity: 0.35 }}>Knopf.</div>
            <div style={{ position: "absolute", left: 300, top: 200 }}>
              <Handy w={300} transform="perspective(1400px) rotateY(-24deg) rotateZ(4deg)">
                <div style={{ position: "absolute", inset: 0, transform: "scale(1)" }}><GymSeite w={265} h={560} /></div>
              </Handy>
            </div>
          </Stapel>
          <Chip text="✓ Termin angefragt" x={560} y={900} dreh={-4} />
          <Bahn d="M 420 1050 C 300 900, 300 700, 420 640" farbe="rgba(255,255,255,.7)" />
        </AbsoluteFill>
      );
    case 8: // «Und vier? Liegt darunter.»: Kamera fährt am Stapel hinunter
      return (
        <AbsoluteFill>
          <Welt ton={tief} licht={0.5} />
          <AbsoluteFill style={{ perspective: 1800 }}>
            {/* drei Karten liegen schräg auf der Glasplatte (Blick von unten-vorne) */}
            <div style={{ position: "absolute", left: 90, top: 560, width: 900, height: 600, transformStyle: "preserve-3d", transform: "rotateX(58deg)" }}>
              <Karte art="tinte" w={900} h={600} y={-160} />
              <Karte art="papier" w={900} h={600} y={-110} />
              <Karte art="violett" w={900} h={600} y={-60} />
              <Karte art="glas" w={900} h={600} y={60} style={{ background: "linear-gradient(135deg, rgba(255,255,255,.65), rgba(190,220,255,.25))" }} />
            </div>
          </AbsoluteFill>
          <Oben><div style={zeile(54, "#fff")}>Und vier? Liegt</div><div style={{ ...wortDunkel(124, 7), marginTop: 4 }}>darunter.</div></Oben>
          <Bahn d="M 540 700 L 540 1250" farbe="rgba(246,245,252,.6)" />
          <div style={{ position: "absolute", left: 95, top: 1440, ...mono(24, "#fff"), opacity: 0.6 }}>Kamera taucht unter den Stapel: es wird Nacht, das Glas leuchtet</div>
        </AbsoluteFill>
      );
    case 9: // Glasplatte als Held, drei Lichtebenen klappen auf
      return (
        <AbsoluteFill>
          <Welt ton={tief} licht={0.6} />
          <AbsoluteFill style={{ perspective: 2000 }}>
            <Karte art="glas" w={900} h={520} x={90} y={1140} transform="rotateX(52deg)" />
            {[
              { y: 980, t: "Ladezeit", inhalt: <><div style={{ width: 420, height: 18, borderRadius: 9, background: "rgba(20,18,58,.12)" }}><div style={{ width: "34%", height: "100%", borderRadius: 9, background: r02.gruen }} /></div><div style={{ ...mono(40), fontWeight: 700 }}>1,0 s</div></> },
              { y: 770, t: "Lokal gefunden", inhalt: <div style={{ ...zeile(40), fontWeight: 800 }}>📍 Gym · Olten <span style={{ color: r02.gold }}>★★★★★</span></div> },
              { y: 560, t: "Datenschutz", inhalt: <div style={{ ...zeile(40), fontWeight: 800 }}>🔒 revDSG ✓</div> },
            ].map((e) => (
              <Karte key={e.t} art="glas" w={760} h={180} x={160} y={e.y} transform="rotateX(18deg)" style={HELLGLAS}>
                <div style={{ position: "absolute", left: 34, top: 18, ...mono(24), opacity: 0.65 }}>{e.t.toUpperCase()}</div>
                <div style={{ position: "absolute", left: 34, top: 72, display: "flex", gap: 30, alignItems: "center" }}>{e.inhalt}</div>
              </Karte>
            ))}
          </AbsoluteFill>
          <Oben><div style={zeile(44, "#fff")}>Schnell laden. Lokal gefunden werden.</div><div style={{ ...wortDunkel(92, 7), marginTop: 6 }}>Datenschutz.</div></Oben>
        </AbsoluteFill>
      );
    case 10: // Diagramm Option A: Kreis 53 %
      return (
        <AbsoluteFill>
          <Welt ton={tief} licht={0.7} />
          <AbsoluteFill style={{ perspective: 2000 }}>
            <Karte art="glas" w={900} h={520} x={90} y={1120} transform="rotateX(52deg)" />
            <Karte art="glas" w={820} h={760} x={130} y={520} transform="rotateX(10deg)" style={HELLGLAS}>
              <div style={{ position: "absolute", left: 40, top: 30, ...mono(26), opacity: 0.7 }}>LADEZEIT · HANDY</div>
              <div style={{ position: "absolute", left: 40, top: 80, width: 740, height: 22, borderRadius: 11, background: "rgba(20,18,58,.12)" }}>
                <div style={{ width: "92%", height: "100%", borderRadius: 11, background: `linear-gradient(90deg, ${r02.gruen} 0 33%, ${r02.rot} 33% 100%)` }} />
              </div>
              <div style={{ position: "absolute", right: 40, top: 120, ...mono(44), fontWeight: 700, color: r02.rot }}>3,2 s</div>
              <div style={{ position: "absolute", left: 220, top: 200 }}><KreisDiagramm d={380} anteil={0.53} text="53 %" /></div>
              <div style={{ position: "absolute", left: 40, top: 610, width: 740, ...zeile(38), fontWeight: 800 }}>springen ab, wenn sie über 3 s lädt.</div>
              <div style={{ position: "absolute", left: 40, top: 680, ...mono(22), opacity: 0.6 }}>Quelle: Google, 2016</div>
            </Karte>
          </AbsoluteFill>
          <Oben><div style={zeile(46, "#fff")}>Lädt sie länger als drei Sekunden,</div><div style={{ ...wortDunkel(84, 6), marginTop: 6 }}>Hälfte weg.</div></Oben>
        </AbsoluteFill>
      );
    case 11: // «Fehlt sie …»: Glasplatte wird herausgezogen, Stapel kippt
      return (
        <AbsoluteFill>
          <Welt ton={tief} licht={0.4} />
          <AbsoluteFill style={{ perspective: 2000 }}>
            <Karte art="glas" w={760} h={220} x={520} y={1200} transform="rotate(-3deg)" />
            <div style={{ position: "absolute", left: 60, top: 640, transformOrigin: "100% 100%", transform: "rotate(-9deg)" }}>
              <Karte art="tinte" w={760} h={540} y={-120} />
              <Karte art="papier" w={760} h={540} y={-60} />
              <Karte art="violett" w={760} h={540} y={0}><div style={{ position: "absolute", left: 230, top: 140 }}><LogoKachel s={0.8} /></div></Karte>
            </div>
          </AbsoluteFill>
          <Bahn d="M 600 1310 L 1000 1310" farbe="rgba(246,245,252,.6)" />
          <Oben><div style={zeile(60, "#fff")}>Fehlt sie …</div></Oben>
          <div style={{ position: "absolute", left: 95, top: 1440, ...mono(24, "#fff"), opacity: 0.6 }}>Signature: Glas gleitet raus · Stapel verliert den Halt</div>
        </AbsoluteFill>
      );
    case 12: // «… fällt alles.»: Kollaps, Stille
      return (
        <AbsoluteFill>
          <Welt ton={tief} licht={0.3} />
          <Karte art="tinte" w={700} h={480} x={-80} y={1120} transform="rotate(-24deg)" />
          <Karte art="papier" w={700} h={480} x={420} y={1180} transform="rotate(17deg)" />
          <Karte art="violett" w={700} h={480} x={150} y={1290} transform="rotate(-6deg)" />
          <div style={{ position: "absolute", left: 160, top: 760, transform: "rotate(-11deg)", ...wortDunkel(220, 9) }}>fällt.</div>
          <Oben><div style={zeile(54, "#fff")}>… fällt alles.</div></Oben>
        </AbsoluteFill>
      );
    case 13: // Schnitt ins Weisse: aus einem Punkt werden 4 Knöpfe (Ref. C)
      return (
        <AbsoluteFill>
          <Welt ton="weiss" />
          <Kapsel text="Marke" y={560} stufe={1} haken />
          <Kapsel text="Struktur" y={720} stufe={1} haken />
          <Kapsel text="Knopf" y={880} stufe={1} haken />
          <Kapsel text="Fundament" y={1040} stufe={0.55} />
          <Bahn d="M 540 1240 L 540 1110" />
          <Oben><div style={zeile(54)}>Erst alle vier</div><div style={{ ...wortHell(104, 7), marginTop: 4 }}>zusammen</div></Oben>
          <div style={{ position: "absolute", left: 95, top: 1440, ...mono(24), opacity: 0.6 }}>Punkt erscheint · zieht sich zur Kapsel · Text tippt · nächster Punkt</div>
        </AbsoluteFill>
      );
    case 14: // Kapseln falten sich ins Handy, Anfragen landen
      return (
        <AbsoluteFill>
          <Welt ton="weiss" />
          <div style={{ position: "absolute", left: 340, top: 640 }}>
            <Handy w={400} transform="perspective(1400px) rotateY(-12deg)">
              <GymSeite w={372} h={780} />
            </Handy>
          </div>
          <Chip text="+ Neue Anfrage" x={110} y={760} dreh={-6} />
          <Chip text="+ Neue Anfrage" x={600} y={1010} dreh={5} />
          <Chip text="+ Neue Anfrage" x={150} y={1260} dreh={-3} />
          <Oben><div style={zeile(50)}>… bringen</div><div style={{ ...wortHell(116, 8), marginTop: 6 }}>Anfragen.</div></Oben>
          <Bahn d="M 540 1700 C 300 1500, 300 1200, 420 1000" />
        </AbsoluteFill>
      );
    default: // Endkarte, danach fächert der Stapel zurück in den Bogen (Loop)
      return (
        <AbsoluteFill>
          <Welt ton="weiss" />
          <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36 }}>
            <div style={{ fontFamily: "Instrument Serif", fontSize: 110, color: r02.tinte }}>Solleva</div>
            <div style={{ padding: "26px 64px", borderRadius: 60, background: r02.tinte, ...zeile(44, "#fff"), fontWeight: 800 }}>Folge für mehr</div>
            <div style={{ ...mono(30), opacity: 0.6 }}>@solleva.ch</div>
          </AbsoluteFill>
          <div style={{ position: "absolute", left: 95, top: 1440, ...mono(24), opacity: 0.6 }}>danach: Karten fächern zurück in den Bogen = Bild 1 (Loop)</div>
        </AbsoluteFill>
      );
  }
};

export const NOTIZ_R02 = [
  "1 · 0,0 s · «vier Schichten» · Bogen (Ref. B) · Lavendel-Licht",
  "2 · 2,5 s · «NIE» · Bogen dreht, Glaskarte vorn",
  "3 · 5,0 s · «Marke» · Bogen schliesst sich zum Stapel (Ref. A)",
  "4 · 5,9 s · Flip-Morph · Logo-Kachel auf der Kante (Ref. D)",
  "5 · 6,6 s · «echte Bilder» · Farbkarten landen, Aa, Foto",
  "6 · 9,7 s · «Struktur» · Welt: Raster läuft · Stoppuhr",
  "7 · 14,2 s · «Knopf» · Welt: Farbbänder (Ref. C) · 3D-Knopf",
  "8 · 15,9 s · Flip-Morph · Knopf wird Handy",
  "9 · 18,0 s · «darunter» · Kamera taucht ab: NACHT",
  "10 · 20,1 s · «Datenschutz» · Lichtebenen aus dem Glas",
  "11 · 23,4 s · «Hälfte weg» · Kreis 53 % (Option A)",
  "12 · 27,0 s · «Fehlt sie …» · Glas gleitet raus",
  "13 · 28,1 s · «fällt alles» · Kollaps ins Dunkle",
  "14 · 29,1 s · «Erst alle vier» · Schnitt ins WEISS: Punkt → 4 Knöpfe (Ref. C)",
  "15 · 30,8 s · «Anfragen» · Knöpfe falten sich ins Handy",
  "16 · 31,7 s · «Folge für mehr» · Endkarte → Bogen (Loop)",
];

export const R02Storyboard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: r02.studio }}>
      <Schriften />
      <SchriftenR04 />
      <Szene nr={f} />
      <Filmlook vignette={0.18} />
      <SafeZone />
      <div style={{ position: "absolute", top: 150, left: 60, right: 60, background: "rgba(20,18,58,.88)", color: "#FFE27A", fontFamily: "JetBrains Mono", fontSize: 25, padding: "8px 14px", borderRadius: 8 }}>{NOTIZ_R02[f]}</div>
    </AbsoluteFill>
  );
};
export const R02_STORYBOARD_BILDER = NOTIZ_R02.length;

/** Farbprobe für den tiefen Teil (Bild 9–13): je Bild eine Variante, Szene 10 (Kreis 53 %) und 12 (fällt) */
const PROBE: { ton: Ton; nr: number; name: string }[] = [
  { ton: "nacht", nr: 10, name: "bisher · Nacht" },
  { ton: "violett", nr: 10, name: "A · Violett satt" },
  { ton: "graphit", nr: 10, name: "B · Graphit mit Spot" },
  { ton: "bernstein", nr: 10, name: "C · Bernstein warm" },
  { ton: "nacht", nr: 12, name: "bisher · Nacht" },
  { ton: "violett", nr: 12, name: "A · Violett satt" },
  { ton: "graphit", nr: 12, name: "B · Graphit mit Spot" },
  { ton: "bernstein", nr: 12, name: "C · Bernstein warm" },
];
export const R02Farbprobe: React.FC = () => {
  const f = useCurrentFrame();
  const p = PROBE[f];
  return (
    <AbsoluteFill>
      <Schriften />
      <SchriftenR04 />
      <Szene nr={p.nr} tief={p.ton} />
      <Filmlook vignette={0.18} />
      <div style={{ position: "absolute", top: 150, left: 60, background: "rgba(20,18,58,.88)", color: "#FFE27A", fontFamily: "JetBrains Mono", fontSize: 34, padding: "8px 16px", borderRadius: 8 }}>{p.name}</div>
    </AbsoluteFill>
  );
};
export const R02_FARBPROBE_BILDER = PROBE.length;
