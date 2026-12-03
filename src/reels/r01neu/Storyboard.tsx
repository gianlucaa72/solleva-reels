// Storyboard Reel 01 neu «Wer steht im Licht?» (ein Frame = ein Schlüsselbild). Keine Credits:
// Higgsfield-Objekte sind Platzhalter (gelb markiert), alte Statuen nur als Stand-in.
import React from "react";
import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { Schriften } from "../../components/Basis";
import { Filmlook } from "../../kamera/welt";
import { SchriftenR04 } from "../r04/Look";
import { SafeZone } from "../r05/Look";
import { asset, farbe, Freigestellt, GlasKarte, kontur, label, Planetenrand, Platzhalter, Schiefer, schluessel, Spot, titel } from "./Look";

const Zeile: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 95, width: 805, textAlign: "center", ...style }}>{children}</div>
);

// Glas-Schachfigur als neutrale Silhouette (Platzhalter für Higgsfield «Glas-Schach»)
const Figur: React.FC<{ x: number; y: number; h: number; koenig?: boolean; licht?: number }> = ({ x, y, h, koenig, licht = 1 }) => (
  <svg viewBox="0 0 100 200" style={{ position: "absolute", left: x, top: y, height: h, overflow: "visible", filter: `drop-shadow(0 0 ${30 * licht}px rgba(169,139,255,${0.6 * licht}))` }}>
    <defs>
      <linearGradient id={`glas${x}`} x1="0" x2="1">
        <stop offset="0" stopColor={`rgba(230,220,255,${0.15 + 0.5 * licht})`} />
        <stop offset=".45" stopColor={`rgba(108,63,212,${0.2 + 0.4 * licht})`} />
        <stop offset="1" stopColor={`rgba(240,230,255,${0.1 + 0.45 * licht})`} />
      </linearGradient>
    </defs>
    <path
      d={koenig
        ? "M46 6h8v8h8v7h-8v10c10 3 16 10 16 20 0 9-6 15-12 19l6 70h10v10H26v-10h10l6-70c-6-4-12-10-12-19 0-10 6-17 16-20V21h-8v-7h8z"
        : "M50 60a17 17 0 1 1 0 .1zM40 92h20l8 58h10v12H22v-12h10z"}
      fill={`url(#glas${x})`}
      stroke={`rgba(240,232,255,${0.3 + 0.5 * licht})`}
      strokeWidth="1.2"
    />
  </svg>
);

const Szene: React.FC<{ nr: number }> = ({ nr }) => {
  switch (nr) {
    case 0: // 1 Hook: Riesenwort-Stapel + Suchfeld als Glaskarte über Planetenrand
      return (
        <AbsoluteFill>
          <Schiefer id="a" hell={0.4} />
          <Planetenrand y={1480} r={1300} />
          <Zeile top={300}><span style={label(38)}>Gerade sucht jemand</span></Zeile>
          <div style={{ position: "absolute", top: 380, left: -60, right: -60, textAlign: "center" }}>
            <div style={{ ...kontur(250), opacity: 0.35 }}>SUCHT</div>
            <div style={{ ...titel(250, 10), ...schluessel(10) }}>SUCHT</div>
            <div style={{ ...kontur(250), opacity: 0.35 }}>SUCHT</div>
          </div>
          <GlasKarte x={150} y={1270} w={780} h={120}>
            <div style={{ position: "absolute", left: 40, top: 34, fontFamily: "Barlow", fontWeight: 700, fontSize: 46, color: farbe.text }}>
              <span style={{ color: farbe.lila }}>⌕</span>&nbsp; genau das, was du machst<span style={{ color: farbe.lila }}>|</span>
            </div>
          </GlasKarte>
          <Zeile top={1420}><span style={label(30)}>… was du machst.</span></Zeile>
        </AbsoluteFill>
      );
    case 1: // 2 Konkurrenz: Glas-Schach, Spot auf die fremde Figur
      return (
        <AbsoluteFill>
          <Schiefer id="b" hell={0.5} />
          <Spot x={360} breite={620} boden={1430} />
          <Figur x={265} y={920} h={520} koenig licht={1} />
          <Figur x={640} y={1110} h={330} licht={0.12} />
          <Zeile top={300}><span style={label(38)}>Und findet:</span></Zeile>
          <Zeile top={370}><div style={titel(96)}>Deine</div><div style={{ ...titel(98), ...schluessel() }}>Konkurrenz.</div></Zeile>
          <Platzhalter x={560} y={950} text="Higgsfield: Glas-Schach (König im Licht, Bauer im Schatten) auf Schiefer" />
        </AbsoluteFill>
      );
    case 2: // 3a Seite 2: Suchseiten blättern weg wie Kalenderblätter (Ref. 10 A)
      return (
        <AbsoluteFill>
          <Schiefer id="c" hell={0.35} />
          <Planetenrand y={1650} r={1400} staerke={0.7} />
          <Zeile top={300}><span style={label(38)}>Du? Irgendwo auf</span></Zeile>
          <div style={{ position: "absolute", left: 190, top: 640, perspective: 1600 }}>
            {[2, 1].map((s) => (
              <div key={s} style={{ position: "absolute", width: 700, height: 820, transformOrigin: "50% 0%", transform: s === 1 ? "rotateX(64deg) rotateZ(-10deg) translateY(-90px)" : "none", opacity: s === 1 ? 0.75 : 1 }}>
                <GlasKarte x={0} y={0} w={700} h={820}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} style={{ position: "absolute", left: 50, top: 150 + i * 120, width: 600 - i * 40, height: 22, borderRadius: 11, background: "rgba(220,210,255,.25)" }} />
                  ))}
                  <div style={{ position: "absolute", right: 40, top: 30, ...titel(s === 2 ? 210 : 120, 6), ...(s === 2 ? schluessel(6) : {}) }}>{s}</div>
                  <div style={{ position: "absolute", left: 50, top: 60, ...label(30) }}>Seite</div>
                </GlasKarte>
              </div>
            ))}
          </div>
          <Zeile top={1500}><span style={label(28)}>Seite 1 fliegt weg (Kalender-Blatt)</span></Zeile>
        </AbsoluteFill>
      );
    case 3: // 3b Kamera kippt nach unten: verloren in den Dünen
      return (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, #120c33 0%, #3a2580 38%, #9a7fe0 52%, #2a1b63 60%, ${farbe.ink} 100%)` }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", left: -300 + i * 120, top: 980 + i * 170, width: 1700, height: 900, borderRadius: "50%", background: `linear-gradient(180deg, rgba(${150 - i * 30},${120 - i * 25},${230 - i * 40},1), ${farbe.ink})`, transform: `rotate(${i % 2 ? -5 : 4}deg)` }} />
          ))}
          <div style={{ position: "absolute", left: 640, top: 830, width: 70, height: 70, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #fff, #a98bff 40%, #4a24a8)", boxShadow: "0 0 50px rgba(169,139,255,.9)" }} />
          <Zeile top={330}><div style={{ ...titel(150), ...schluessel() }}>Seite 2</div></Zeile>
          <Platzhalter x={110} y={1500} text="Higgsfield: violette Dünen in der Dämmerung, kleine Glaskugel weit weg (Ref. 09 Bild 1)" />
        </AbsoluteFill>
      );
    case 4: // 4 Niemand: Split-Screen (einziger harter Bruch), leuchtender Button im Leeren
      return (
        <AbsoluteFill style={{ background: farbe.ink }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, background: "#f3f1fb" }} />
          <Zeile top={330}><span style={{ ...label(38), color: "#3a3466", textShadow: "none" }}>Da klickt fast</span></Zeile>
          <Zeile top={420}><div style={{ ...titel(140), color: farbe.ink, textShadow: "none" }}>Niemand.</div></Zeile>
          <div style={{ position: "absolute", left: 240, top: 1080, width: 600, height: 130, borderRadius: 65, background: "linear-gradient(90deg,#5a32c8,#8a5cff)", boxShadow: "0 0 60px rgba(138,92,255,.8), inset 0 2px 0 rgba(255,255,255,.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Barlow", fontWeight: 700, fontSize: 46, color: "#fff" }}>Anfrage senden</div>
          <div style={{ position: "absolute", left: 300, top: 1290, display: "flex", gap: 2 }}>
            {"…und tschüss".split("").map((c, i) => (
              <span key={i} style={{ fontFamily: "Permanent Marker", fontSize: 64, color: farbe.lila, transform: `translateY(${Math.sin(i * 0.9) * 18}px) rotate(${Math.sin(i * 0.9 + 1) * 8}deg)` }}>{c}</span>
            ))}
          </div>
        </AbsoluteFill>
      );
    case 5: // 5 Arbeit: Bildhauer in Pink-Violett-Licht, Orbit + Makro
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ background: "radial-gradient(90% 70% at 70% 30%, #b45bd6 0%, #5a2aa8 40%, #160c38 75%, #05040d 100%)" }} />
          <Freigestellt src="r01/statue-meissel.webp" x={70} y={560} h={1250} style={{ filter: "sepia(.3) hue-rotate(220deg) saturate(1.8) brightness(.95) drop-shadow(-20px 0 40px rgba(232,137,255,.5))" }} />
          <Zeile top={300}><span style={label(32)}>Dabei machst du richtig</span></Zeile>
          <Zeile top={370}><div style={titel(110)}>gute</div><div style={{ ...titel(150), ...schluessel() }}>Arbeit.</div></Zeile>
          <Platzhalter x={560} y={1350} text="Higgsfield: Bildhauer-Statue NEU in Pink-Violett-Licht (Ref. 09 Bild 3); Kling-Orbit optional" />
        </AbsoluteFill>
      );
    case 6: // 6 Keiner: diagonale Dunkel-Ebene schiebt herein (Ref. 10 A), Licht geht aus
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ background: "radial-gradient(90% 70% at 70% 30%, #b45bd6 0%, #5a2aa8 40%, #160c38 75%, #05040d 100%)", filter: "brightness(.45)" }} />
          <Freigestellt src="r01/statue-meissel.webp" x={70} y={560} h={1250} style={{ filter: "sepia(.3) hue-rotate(220deg) saturate(1.6) brightness(.35) blur(6px)" }} />
          <div style={{ position: "absolute", left: -200, top: 700, width: 1600, height: 1600, background: farbe.ink, transform: "rotate(-18deg)", boxShadow: "0 -6px 40px rgba(169,139,255,.35)" }} />
          <Zeile top={300}><span style={label(32)}>Nur: Im Dunkeln sieht sie</span></Zeile>
          <Zeile top={1010}><div style={kontur(160, "rgba(169,139,255,.8)")}>Keiner.</div></Zeile>
        </AbsoluteFill>
      );
    case 7: // 7 Nicht zufällig: Spot fällt von oben, findet den Glasstein
      return (
        <AbsoluteFill>
          <Schiefer id="d" hell={0.3} />
          <Spot x={540} breite={820} boden={1330} staerke={1.2} />
          <Freigestellt src="r01/glas-kiesel-a.webp" x={330} y={1080} h={420} />
          <Zeile top={300}><span style={label(38)}>Sichtbar wird man</span></Zeile>
          <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ ...kontur(124), opacity: 0.3 }}>nicht</div>
            <div style={{ ...titel(124) }}>nicht</div>
            <div style={{ ...titel(124), ...schluessel() }}>zufällig.</div>
          </div>
        </AbsoluteFill>
      );
    case 8: // 8 SIGNATURE: anheben, Makro + Orbit, einmal Lichtfasern
      return (
        <AbsoluteFill>
          <Schiefer id="e" hell={0.3} />
          <AbsoluteFill style={{ background: "radial-gradient(40% 25% at 50% 52%, rgba(255,240,255,.8), rgba(169,139,255,.45) 40%, transparent 70%)", mixBlendMode: "screen" }} />
          {[...Array(14)].map((_, i) => (
            <div key={i} style={{ position: "absolute", left: 540 - 700, top: 1000, width: 1400, height: 3 + (i % 3), transform: `rotate(${i * 13 - 90}deg) translateX(${(i % 4) * 40}px)`, background: `linear-gradient(90deg, transparent, rgba(${i % 2 ? "143,227,255" : "232,137,255"},.7), transparent)`, filter: "blur(2px)", mixBlendMode: "screen" }} />
          ))}
          <Freigestellt src="r01/glas-kiesel-a.webp" x={190} y={720} h={700} style={{ filter: "drop-shadow(0 60px 80px rgba(108,63,212,.8))" }} />
          <div style={{ position: "absolute", left: 360, top: 1580, width: 360, height: 40, borderRadius: "50%", background: "rgba(0,0,0,.6)", filter: "blur(14px)" }} />
          <Zeile top={300}><span style={{ ...label(42), color: farbe.text }}>Solleva heisst:</span></Zeile>
          <Zeile top={370}><div style={{ ...titel(124), ...schluessel(9) }}>anheben.</div></Zeile>
          <Platzhalter x={110} y={1470} text="Kling optional: Makro + Orbit um den Glasstein, er hebt ab (Ref. 10 C)" />
        </AbsoluteFill>
      );
    default: // 9 Endkarte, danach Flug in den Stein → Loop zum Hook
      return (
        <AbsoluteFill>
          <Schiefer id="f" hell={0.32} />
          <Spot x={540} breite={760} boden={1250} staerke={0.7} />
          <Img src={asset("brand/solleva-logo-hell.png")} style={{ position: "absolute", left: 290, top: 420, width: 500 }} />
          <Zeile top={680}><span style={label(34)}>Heb dich von der Masse ab.</span></Zeile>
          <Freigestellt src="r01/glas-kiesel-b.webp" x={400} y={930} h={280} />
          <div style={{ position: "absolute", left: 250, top: 1290, width: 580, height: 120, borderRadius: 60, background: "linear-gradient(90deg,#5a32c8,#8a5cff)", boxShadow: "0 0 50px rgba(138,92,255,.7)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Barlow", fontWeight: 800, fontSize: 50, color: "#fff" }}>Folge für mehr</div>
          <Zeile top={1440}><span style={label(30)}>@solleva.ch</span></Zeile>
        </AbsoluteFill>
      );
  }
};

const NOTIZ = [
  "1 · HOOK · «SUCHT» ab Frame 0 als Stapel · Suchfeld = Glaskarte · Push → Flug ins Suchfeld",
  "2 · Glas-Schach · Spot auf die Konkurrenz · Kamera gleitet durch 4 Tiefenebenen",
  "3a · «Seite 2»: Seite 1 fliegt weg wie ein Kalenderblatt",
  "3b · Kamera kippt nach unten · verloren in den Dünen · Swoosh",
  "4 · BRUCH (harter Schnitt) · Split-Screen · Button im Leeren · «…und tschüss» wellt",
  "5 · Bildhauer im Pink-Violett-Licht · Orbit + Makro auf den Meissel",
  "6 · diagonale Ebene schiebt Dunkelheit rein · «KEINER» nur als Kontur",
  "7 · Spot fällt von oben · findet den Glasstein",
  "8 · SIGNATURE · Makro + Orbit · Stein hebt ab · 1× Lichtfasern + Bloom",
  "9 · Endkarte ≥ 1,5 s · Schärfe-Zug · Flug in den Stein → Loop",
];

export const R01NeuStoryboard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: farbe.ink }}>
      <Schriften />
      <SchriftenR04 />
      <Szene nr={f} />
      <Filmlook />
      <SafeZone />
      <div style={{ position: "absolute", top: 150, left: 60, right: 60, background: "rgba(5,4,13,.82)", color: farbe.gold, fontFamily: "JetBrains Mono", fontSize: 23, padding: "8px 14px", borderRadius: 8 }}>{NOTIZ[f]}</div>
    </AbsoluteFill>
  );
};
export const R01NEU_STORYBOARD_BILDER = NOTIZ.length;
