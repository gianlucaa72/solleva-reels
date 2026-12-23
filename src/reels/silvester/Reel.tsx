// Silvester-Reel «Das Datum ändert sich. Du nicht.» (Look «Kalenderrot», Solleva Editorial).
// Stimme René Take B ab Frame 0, alle Zeiten = Wortzeiten × 30. Szenen 3–5 kommen aus dem Stiltest v2.
import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import { Bewegungsunschaerfe, Filmlook } from "../../kamera/welt";
import { kurve, tw } from "../../lib/bewegung";
import { flussKamera, FlussKamera, kameraCss } from "../../lib/flussKamera";
import { Ton } from "../../lib/kamera";
import { ARCHIVO_BREIT, Details, Flaeche, Foto, Look, schatten, Untertitel, useLook, Wort } from "../../look/editorial";
import { Riss, rissLinie } from "../../look/riss";
import { SafeZone } from "../r05/Look";
import M from "./material.json";
import { KAM1, KAM2, Konfetti, S3, S4, S5 } from "./Stiltest2";

export const SILVESTER_DAUER = 1048; // v2: 34,93 s
// v2: Stimme geschnitten (tools/silvester_stimme_v2.sh): +0,30 s nach «Du nicht.», −0,233 s vor «Echte», +0,667 s nach «Treppe.»
// Alle Szenen rechnen weiter in Frames der Stimme v1; `alt` = neuer Frame → alter Frame, `neu` = umgekehrt (für Töne).
const N = { schaukel: 494, berg: 562, schuhe: 695 };
const alt = (f: number) => (f < 474 ? f : f < N.schaukel ? 474 + (f - 474) * (11 / 20) : f < N.berg ? f - 9 : f < N.schuhe ? f - 2 : f - 22);
const neu = (g: number) => (g < 483 ? g : g < 554 ? g + 9 : g < 673 ? g + 2 : g + 22);
const w = (s: number) => Math.round(s * 30);
const VERSATZ = 171; // Stiltest beginnt bei 5,70 s
const FO = (n: string) => `assets/silvester/foto/${n}.webp`;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const zufall = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
/** Federnde Annäherung (gedämpfte Schwingung) */
const feder = (t: number, hz = 1.6, d = 5) => (t <= 0 ? 0 : 1 - Math.exp((-d * t) / 30) * Math.cos((2 * Math.PI * hz * t) / 30));

// ---------- Schnittliste ----------
const C = { waage: 136, forscher: 160, rot: 258, schwarz: 374, schaukel: 485, berg: 560, schuhe: 673, wecker: 704, dienstag: 733, kleben: 803, ende: 926 };
const RISS = 90; // Kalenderblatt reisst ab
// Szene 3 → 4: das Rasterpapier reisst entlang der roten Kurve, am 1. Januar steil nach oben
const PAPIERRISS = 248;
const LINIE = rissLinie([[-140, 1290], [-20, 1292], [55, 1291], [120, 1283], [180, 1286], [240, 1288], [300, 1280], [362, 1282], [424, 868], [452, 640], [462, 420], [486, 180], [498, -140]]);

// ---------- Kalenderblatt ----------
export const Blatt: React.FC<{ monat: string; tag?: string; name: string; klein?: string; rot?: boolean; children?: React.ReactNode }> = ({ monat, tag, name, klein, rot, children }) => {
  const l = useLook(), c = rot ? l.akzent : l.tinte;
  const zwei = (tag ?? "").length > 1;
  return (
    <div style={{ position: "absolute", inset: 0, background: l.hell }}>
      <Img src={staticFile("assets/look/papier.jpg")} style={{ position: "absolute", width: 820, height: 1130, objectFit: "cover", mixBlendMode: "multiply", opacity: 0.45 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 54, background: l.tinte }} />
      {[180, 620].map((v) => <div key={v} style={{ position: "absolute", left: v, top: 16, width: 22, height: 22, borderRadius: 20, background: l.papier2, boxShadow: "inset 3px 3px 4px rgba(0,0,0,.6)" }} />)}
      <div style={{ position: "absolute", left: 40, right: 40, top: 84, display: "flex", justifyContent: "space-between", alignItems: "baseline", ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "112%", lineHeight: 1, fontSize: 92, color: l.tinte }}><span>{monat}</span><span style={{ fontSize: 40 }}>2027</span></div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 200, height: 4, background: l.tinte }} />
      {tag ? <div style={{ position: "absolute", left: zwei ? -14 : 0, right: 0, top: zwei ? 262 : 215, textAlign: "center", ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: zwei ? "84%" : "118%", fontSize: zwei ? 740 : 860, letterSpacing: "-.06em", color: c }}>{tag}</div> : null}
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 92, height: 4, background: l.tinte }} />
      <div style={{ position: "absolute", left: 40, bottom: 28, ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "112%", lineHeight: 1, fontSize: 46, color: c }}>{name}</div>
      <div style={{ position: "absolute", right: 40, bottom: 30, fontFamily: "MonoE", fontSize: 18, lineHeight: 1.3, textAlign: "right", whiteSpace: "pre", color: l.tinte }}>{klein}</div>
      {children}
    </div>
  );
};
const BLOCK: React.CSSProperties = { position: "absolute", left: 100, top: 300, width: 820, height: 1130 };
const Stapel: React.FC = () => { const l = useLook(); return <div style={{ ...BLOCK, filter: schatten(0.9) }}>{[16, 8].map((v) => <div key={v} style={{ position: "absolute", inset: 0, transform: `translate(${v * 0.6}px,${v}px)`, background: l.papier2, borderBottom: "1px solid rgba(0,0,0,.28)" }} />)}</div>; };
/** Blatt, das auf Frame `riss` abgerissen wird: unten anheben, dann mit Schwung zur Seite und nach oben weg (nie durch den Untertitel). */
const Abriss: React.FC<{ f: number; riss: number; seite?: number; heben?: number; g?: number; children: React.ReactNode }> = ({ f, riss, seite = 1, heben = 7, g = 1.95, children }) => {
  const h = tw(f, riss - heben, heben, 0, 1, kurve.heavy), t = Math.max(0, f - riss);
  const x = seite * g * 1.5 * t * t, y = -g * 1.05 * t * t - h * 55, dr = seite * (0.5 * t + 0.02 * t * t);
  if (Math.abs(x) > 1900) return null;
  return (
    <div style={{ ...BLOCK, transformOrigin: "50% 0%", transform: `translate(${x}px, ${y}px) perspective(1500px) rotateX(${h * 6}deg) rotateZ(${dr + seite * h * 1.2}deg)`, filter: h > 0 ? schatten(0.5 + 1.6 * h) : "drop-shadow(1px 2px 2px rgba(20,12,8,.3))" }}>{children}</div>
  );
};

// ---------- Szene 1: Menschen strömen auf die rote 1 · Szene 2a: Suchfeld auf dem Blatt darunter ----------
type P = { x: number; y: number; t: number; vx: number; vy: number; bild: number; spiegel: boolean; dauer: number };
const MENGE: P[] = (() => {
  const inEins = (x: number, y: number) => (x > 398 && x < 532 && y > 330 && y < 930) || (y > 385 && y < 500 && x > 290 && x < 420) || (y > 830 && y < 935 && x > 268 && x < 655);
  const orte: { x: number; y: number; s: number; innen: boolean }[] = [];
  for (let i = 0; i < 16000 && orte.length < 118; i++) {
    const x = 50 + zufall(i) * 720, y = 300 + zufall(i + 0.37) * 720, innen = inEins(x, y);
    if (!innen && zufall(i + 0.71) > 0.012) continue;
    if (orte.every((o) => Math.hypot((o.x - x) * 1.0, (o.y - y) * 1.25) > (innen && o.innen ? 40 : 100))) orte.push({ x, y, s: i, innen });
  }
  return orte.map((o, i) => {
    const frueh = i % 6 === 0; // steht schon da, wenn der Rauch abzieht
    const links = zufall(i + 7) > 0.5 ? Math.PI : 0, wi = links + (links ? 1 : -1) * (zufall(i + 13) * 0.62 - 0.08), weit = 780 + zufall(i + 3) * 260;
    return { x: o.x, y: o.y, t: frueh ? -99 : -20 + zufall(i + 11) * 72, dauer: 30 + zufall(i + 5) * 14, vx: Math.cos(wi) * weit, vy: Math.sin(wi) * weit, bild: Math.floor(zufall(i + 2) * 8), spiegel: zufall(i + 9) > 0.5 };
  }).sort((a, b) => a.y - b.y);
})();
const Menge: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0, filter: "url(#look-foto)" }}>
    {MENGE.map((p, i) => {
      if (f < p.t) return null;
      const e = p.t < -90 ? 1 : tw(f, p.t, p.dauer, 0, 1, (t) => 1 - Math.pow(1 - t, 1.9)), geht = clamp01((1 - e) * 5);
      const h = 104, b = (h * M.menschen[p.bild][0]) / 230, bob = Math.abs(Math.sin((f + i * 3) * 0.55)) * 7 * geht, wipp = Math.sin((f + i * 3) * 0.55) * 3.5 * geht + Math.sin(f / 23 + i) * 0.7;
      return (
        <div key={i} style={{ position: "absolute", left: p.x + p.vx * (1 - e) - b / 2, top: p.y + p.vy * (1 - e) - h, width: b, height: h }}>
          <div style={{ position: "absolute", left: b * 0.12, top: h * 0.78, width: b * 1.05, height: h * 0.27, background: "radial-gradient(closest-side, rgba(0,0,0,.55), rgba(0,0,0,0))" }} />
          <Img src={staticFile(FO(`mensch-${p.bild}`))} style={{ position: "absolute", width: b, height: h, top: -bob, transform: `rotate(${wipp}deg) scaleX(${p.spiegel ? -1 : 1})` }} />
        </div>
      );
    })}
  </div>
);
const Hand: React.FC<{ f: number; ab: number; x: number; y: number; b?: number; weg?: number; dreh?: number }> = ({ f, ab, x, y, b = 360, weg = 9999, dreh = 0 }) => {
  // Daumenspitze liegt auf (x, y); drückt auf Frame `ab`
  const e = tw(f, ab - 12, 11, 0, 1, kurve.land), r = tw(f, weg, 9, 0, 1, kurve.raus), d = f >= ab && f < ab + 5 ? 0.965 : 1;
  if (e <= 0 || r >= 1) return null;
  const v = 1 - e + r;
  return <Foto src={FO("hand-drueckt")} x={x - b * 0.075 + v * 420} y={y - b * 0.075 + v * 560} b={b} hoehe={0.5 + v} style={{ transform: `rotate(${dreh + v * 9}deg) scale(${d})`, transformOrigin: "7% 7%" }} />;
};
const Lupe: React.FC<{ g: number }> = ({ g }) => { const l = useLook(); return <svg width={g} viewBox="0 0 40 40"><circle cx={16} cy={16} r={12} fill="none" stroke={l.tinte} strokeWidth={5} /><path d="M25 25 37 37" stroke={l.tinte} strokeWidth={5} /></svg>; };
const TIPP = 121, DRUCK = 132;
const Suche: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), n = Math.max(0, Math.min(4, Math.floor((f - TIPP) / 2) + 1)), zu = f < TIPP;
  const drueck = f >= DRUCK ? 0.97 + 0.03 * tw(f, DRUCK + 2, 5, 0, 1) : 1, ring = clamp01((f - DRUCK) / 12);
  return (
    <div style={{ position: "absolute", inset: 0, background: l.hell }}>
      <Img src={staticFile("assets/look/papier.jpg")} style={{ position: "absolute", width: 820, height: 1130, objectFit: "cover", mixBlendMode: "multiply", opacity: 0.45 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 54, background: l.tinte }} />
      {[180, 620].map((v) => <div key={v} style={{ position: "absolute", left: v, top: 16, width: 22, height: 22, borderRadius: 20, background: l.papier2, boxShadow: "inset 3px 3px 4px rgba(0,0,0,.6)" }} />)}
      <Wort x={40} y={104} g={113}>DASSELBE</Wort>
      {f >= w(3.6) - 2 ? <Wort x={40} y={214} g={186} b={116}>WORT.</Wort> : null}
      <div style={{ position: "absolute", left: 40, right: 40, top: 452, height: 144, borderRadius: 72, border: `5px solid ${l.tinte}`, boxSizing: "border-box", background: "#FCF9F3", display: "flex", alignItems: "center", gap: 26, padding: "0 36px", fontFamily: "BarlowE", fontWeight: 700, fontSize: 72, color: l.tinte, transform: `scale(${drueck})`, boxShadow: "3px 5px 8px rgba(20,12,8,.2)" }}>
        <Lupe g={54} />
        {zu ? <div style={{ display: "flex", gap: 10 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 34, height: 58, background: l.tinte, opacity: f > 96 + i * 3 ? 1 : 0 }} />)}</div> : <span>{"Diät".slice(0, n)}</span>}
        <div style={{ width: 5, height: 78, background: l.akzent, marginLeft: -14, opacity: Math.floor(f / 7) % 2 && zu ? 0.15 : 1 }} />
        <div style={{ position: "absolute", right: 26, top: 21, width: 92, height: 92, borderRadius: 50, background: l.akzent }}><div style={{ position: "absolute", left: 22, top: 22 }}><svg width={48} viewBox="0 0 40 40"><path d="M6 20H32M21 8 33 20 21 32" fill="none" stroke={l.hell} strokeWidth={5.5} /></svg></div></div>
        {ring > 0 && ring < 1 ? <div style={{ position: "absolute", right: 72 - (46 + ring * 70), top: 67 - (46 + ring * 70), width: 2 * (46 + ring * 70), height: 2 * (46 + ring * 70), borderRadius: "50%", border: `5px solid ${l.akzent}`, opacity: 1 - ring, boxSizing: "border-box" }} /> : null}
      </div>
      {["diät ab morgen", "diät ab montag", "diät ohne sport", "diät mit fondue"].map((t, i) => {
        const e = tw(f, TIPP + 2 + i * 2, 5, 0, 1);
        return <div key={t} style={{ position: "absolute", left: 76, right: 76, top: 634 + i * 92, height: 90, borderBottom: `2px solid ${l.papier2}`, display: "flex", alignItems: "center", gap: 26, fontFamily: "BarlowE", fontWeight: 700, fontSize: 46, color: l.tinte, opacity: e, transform: `translateY(${(1 - e) * -18}px)` }}><Lupe g={32} />{t}</div>;
      })}
      <div style={{ position: "absolute", left: 40, bottom: 34, fontFamily: "MonoE", fontSize: 18, color: l.tinte }}>SUCHE, 1. JANUAR</div>
    </div>
  );
};
/** Kalenderblock verkleinert zeigen: oben bei y, Massstab s (Untertitel bleibt frei) */
const Block: React.FC<{ y: number; s: number; children: React.ReactNode }> = ({ y, s, children }) => <div style={{ position: "absolute", inset: 0, transformOrigin: "504px 300px", transform: `translateY(${y - 300}px) scale(${s})` }}>{children}</div>;
const S12: React.FC<{ f: number }> = ({ f }) => (
  <>
    <Flaeche f={f} farbe={useLook().papier2} licht={0.3} />
    <Details nr={f < RISS + 8 ? "1" : "2"} links={"SILVESTER\nBLATT"} />
        <Block y={476} s={0.755}>
      <Stapel />
      <div style={BLOCK}><Suche f={f} /></div>
      <Hand f={f} ab={DRUCK} x={842} y={826} b={480} />
      <Abriss f={f} riss={RISS} heben={5} g={4.6} seite={-1}><Blatt monat="JANUAR" tag="1" rot name="FREITAG" klein={"NEUJAHR\nWOCHE 53"} /><Menge f={f} /></Abriss>
    </Block>
    <Wort y={276} g={98} b={79}>WAS GOOGELN AM</Wort><Wort y={366} g={98} b={79}>1. JANUAR ALLE?</Wort>
    <Untertitel f={f} worte={f < RISS + 1 ? [["Am", 7], ["ersten", 11], ["Januar", w(0.72)], ["googeln\n", w(1.2)], ["plötzlich", w(1.56)], ["viel", w(2.16)], ["mehr", w(2.45)], ["Menschen", w(2.64)]] : [["dasselbe", w(3.09)], ["Wort.", w(3.6)]]} />
  </>
);

// ---------- Szene 2b: DIÄT wird dünner und steht auf der Waage ----------
const S2b: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), t = f - C.waage, stufe = Math.min(3, Math.floor(Math.max(0, t - 1) / 4));
  const ziel = [150, 96, 48, 10], g0 = stufe ? ziel[stufe - 1] : 0, ab = 1 + stufe * 4;
  const zeiger = g0 + (ziel[stufe] - g0) * feder(t - ab, 3.2, 8);
  const WX = 200, WY = 912, WB = 590, WH = (WB * M.waage[1]) / M.waage[0], druck = 5 * Math.exp(-(t - ab) / 3);
  return (
    <>
      <Flaeche f={f} />
      <Details nr="2" links={"DIÄT, DIE\n(SUBST., KURZ)"} />
      <Foto src={FO("zeigerwaage")} x={WX} y={WY + druck} b={WB} hoehe={1} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}><g transform={`translate(${WX + WB * 0.498} ${WY + druck + WH * 0.708}) rotate(${zeiger})`}><path d="M0 18V-66" stroke={l.akzent} strokeWidth={8} strokeLinecap="round" /><circle r={11} fill={l.akzent} /></g></svg>
      {[125, 100, 80, 62].map((b, i) => {
        if (i > stufe) return null;
        const e = tw(t, i * 4, 4, 0, 1, kurve.land), neu = i === stufe;
        return <Wort key={i} x={0} y={[285, 455, 625, 797][i] + (i === 3 ? druck : 0)} g={190} b={b} f={i === 3 ? l.akzent : l.tinte} style={{ width: 1000, textAlign: "center", opacity: neu ? 1 : [0.15, 0.32, 0.58, 1][i], transform: `translateY(${(1 - e) * -90}px)` }}>DIÄT.</Wort>;
      })}
      <Untertitel f={f} worte={[["Diät.", C.waage]]} />
    </>
  );
};

// ---------- Szene 6: Schaukel ----------
const S6: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), t = f - C.schaukel, WEG = w(18.04);
  const theta = 15 * Math.exp(-t / 34) * Math.cos((t / 44) * 2 * Math.PI + 0.5); // Grad, Periode 1,5 s, klingt aus
  const cx = 610, oben = -725, SB = 420, SH = (SB * M.schaukel[1]) / M.schaukel[0], sitz = (SB * M.sitzOben) / M.schaukel[0];
  const u = Math.max(0, f - WEG + 2), HB = 168, HH = (HB * 760) / 537;
  const schrift = (ab: number, bis: number, k: React.ReactNode) => (f >= ab - 1 && f < bis ? k : null);
  const fall = tw(f, WEG - 3, 6, 0, 1, kurve.raus);
  return (
    <>
      <div style={{ position: "absolute", left: -120, top: -120, width: 1320, height: 2160, background: l.papier2, overflow: "hidden" }}>
        <Img src={staticFile("assets/texturen/sichtbeton.jpg")} style={{ position: "absolute", width: 1320, height: 2160, objectFit: "cover", filter: "grayscale(1) sepia(.16) contrast(1.02) brightness(1.62)" }} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(100% 65% at ${24 + 8 * Math.sin(f / 60)}% 10%, rgba(255,255,255,.24), rgba(255,255,255,0) 60%), radial-gradient(120% 80% at 88% 100%, rgba(20,15,10,.32), rgba(20,15,10,0) 60%)` }} />
      </div>
      <Details nr="6" links={"SCHWUNG,\nDER (SUBST.)"} />
      {schrift(w(16.64), w(17.36), <><Wort y={330} g={150}>EIN PAAR</Wort>{f >= w(16.96) - 1 ? <Wort y={466} g={150}>WOCHEN</Wort> : null}</>)}
      {schrift(w(17.64), 9999, <Wort y={330} g={140} style={{ opacity: 1 - 0.72 * tw(f, WEG, 10, 0, 1, kurve.fade) }}>SCHWUNG</Wort>)}
      <div style={{ position: "absolute", left: cx - SB / 2, top: oben, width: SB, height: SH, transformOrigin: "50% 0", transform: `rotate(${theta}deg)` }}>
        <Foto src={FO("schaukel")} x={0} y={0} b={SB} hoehe={1.15} />
        <Foto src={FO("partyhut")} farbig x={SB / 2 - HB / 2 + 5.5 * u} y={sitz - HH + 14 - 9 * u * (u < 5 ? 1 : 0) + (u >= 5 ? -45 + 1.9 * (u - 5) * (u - 5) : 0)} b={HB} hoehe={u ? 1.1 : 0.4} style={{ transform: `rotate(${(u ? 7 * u : -theta * 0.25)}deg)`, transformOrigin: "50% 85%" }} />
      </div>
      {f >= WEG - 3 ? <Wort y={1128} g={198} f={l.akzent} style={{ transformOrigin: "0% 100%", transform: `translateY(${(1 - fall) * -260}px) rotate(${5 * feder(f - WEG - 3, 2.2, 7)}deg)`, opacity: clamp01(fall * 4) }}>WEG.</Wort> : null}
      <Untertitel f={f} worte={[["Und", w(16.32)], ["nach", w(16.48)], ["ein", w(16.64)], ["paar", w(16.76)], ["Wochen\n", w(16.96)], ["ist", w(17.36)], ["der", w(17.52)], ["Schwung", w(17.64)], ["weg.", WEG]]} />
    </>
  );
};

// ---------- Szene 7: Gipfel wird Treppe ----------
const BERG_Y = 700, UNTEN = 1345, SW = 160, stufenY = (i: number) => 1255 - i * 80;
const S7: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), GIPFEL = w(20.28), SCHNITT = 629, TREPPE = w(21.64);
  const auf = tw(f, C.berg - 5, 15, 0, 1, kurve.land), fahne = tw(f, GIPFEL - 2, 6, 0, 1, kurve.raus);
  const u = Math.max(0, f - SCHNITT), zittern = f > GIPFEL + 4 ? 4 * Math.exp(-(f - GIPFEL - 4) / 5) * Math.sin((f - GIPFEL) * 1.6) : 0;
  // Person steigt Stufe um Stufe (Pose: hinterer Fuss auf Stufe k, vorderer auf k + 1)
  const START = 643, TAKT = 11, k = Math.min(4, 1 + Math.max(0, f - START) / TAKT), kk = Math.floor(k), hop = kurve.heavy(Math.min(1, (k - kk) * 1.25)), pos = Math.min(4, kk + hop);
  const PH = 480, PB = (PH * M.stufe[0]) / M.stufe[1], ein = tw(f, START - 7, 7, 0, 1, kurve.land);
  return (
    <>
      <Flaeche f={f} />
      <Details nr="7" links={f < SCHNITT ? "TAFEL VII\nALPEN" : "TAFEL VII\nZERLEGT"} />
      {f >= w(19.12) - 2 && f < w(20.04) - 1 ? <><Wort y={345} g={104}>ECHTE</Wort><Wort y={443} g={104} b={96}>VERÄNDERUNG</Wort></> : null}
      {f >= w(20.04) - 1 && f < SCHNITT ? <><Wort y={330} g={140}>KEIN</Wort>{f >= GIPFEL - 1 ? <Wort y={462} g={190} b={104}>GIPFEL.</Wort> : null}</> : null}
      {f >= w(21.12) - 2 ? <Wort y={325} g={104}>SIE IST</Wort> : null}
      {f >= w(21.44) - 1 ? <Wort y={420} g={104}>EINE</Wort> : null}
      {f >= TREPPE - 2 ? <Wort y={517} g={134} b={82} f={l.akzent}>TREPPE.</Wort> : null}
      {f >= GIPFEL - 2 ? (
        <svg width={150} height={175} style={{ position: "absolute", left: M.gipfel[0] - 5 + u * 9, top: BERG_Y - 158 - (1 - fahne) * 500 + (u ? 1.8 * u * u - 14 * u : 0), overflow: "visible", filter: schatten(0.35), transform: `rotate(${zittern + u * 9}deg)`, transformOrigin: "6px 175px" }}>
          <path d="M6 175V0" stroke={l.tinte} strokeWidth={7} /><path d={`M8 4C50-12 80 ${22 + 6 * Math.sin(f / 4)} 138 ${6 + 5 * Math.sin(f / 5)}V78C80 94 50 60 8 78z`} fill={l.akzent} />
          <text x={30} y={58} fontFamily="ArchivoE" fontWeight={900} fontSize={44} fill={l.hell}>1.1.</text>
        </svg>
      ) : null}
      <div style={{ position: "absolute", left: 0, top: (1 - auf) * 900, width: 1080, height: 1920 }}>
        {f < SCHNITT ? (
          <div style={{ position: "absolute", left: 60, top: 0, width: 960, height: UNTEN, filter: schatten(0.9) }}><div style={{ position: "absolute", inset: 0, overflow: "hidden" }}><Img src={staticFile(FO("matterhorn"))} style={{ position: "absolute", left: -60, top: BERG_Y, width: 1080, filter: "url(#look-foto)" }} /></div></div>
        ) : Array.from({ length: 6 }, (_, i) => {
          const e = tw(f, SCHNITT + [5, 3, 0, 1, 4, 6][i], 13, 0, 1, kurve.heavy), top = stufenY(i), shift = (top - 6 - (BERG_Y + M.grat[i])) * e, clip = 640 + (top - 640) * e;
          return (
            <div key={i} style={{ position: "absolute", left: 60 + i * SW, top: 0, width: SW - 5 * clamp01(u / 3), height: UNTEN, filter: schatten(0.5) }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: clip, bottom: 0, overflow: "hidden" }}><Img src={staticFile(FO("matterhorn"))} style={{ position: "absolute", left: -60 - i * SW, top: BERG_Y + shift - clip, width: 1080, filter: "url(#look-foto)" }} /></div>
              <div style={{ position: "absolute", left: 0, right: 0, top, height: 9, background: l.hell, opacity: clamp01(e * 4 - 3) }} />
            </div>
          );
        })}
      </div>
      {f >= START - 7 ? <Foto src={FO("du-stufe")} x={60 + pos * SW + 34 - (1 - ein) * 420} y={stufenY(pos) - PH + 4 - Math.sin(Math.PI * (pos - Math.floor(pos))) * 24} b={PB} hoehe={0.55} style={{ transform: `rotate(${3 * Math.sin(Math.PI * (pos - Math.floor(pos)))}deg)`, transformOrigin: "50% 100%", opacity: clamp01(ein * 3) }} /> : null}
      <Untertitel f={f} worte={f < SCHNITT ? [["Echte", w(18.8)], ["Veränderung\n", w(19.12)], ["ist", w(19.84)], ["kein", w(20.04)], ["Gipfel.", GIPFEL]] : [["Sie", w(21.12)], ["ist", w(21.28)], ["eine", w(21.44)], ["Treppe.", TREPPE]]} />
    </>
  );
};

// ---------- Szene 8: Schuhe · Wecker · Dienstag ----------
const Material: React.FC<{ src: string; hell: number; css?: string }> = ({ src, hell, css }) => (
  <div style={{ position: "absolute", left: -60, top: -60, width: 1200, height: 2040, overflow: "hidden" }}><Img src={staticFile(src)} style={{ position: "absolute", width: 1200, height: 2040, objectFit: "cover", filter: `grayscale(1) sepia(.16) brightness(${hell})`, transform: css }} /></div>
);
const S8a: React.FC<{ f: number }> = ({ f }) => {
  const e = tw(f, C.schuhe - 2, 8, 0, 1, kurve.raus), n = Math.max(0, f - C.schuhe - 6), st = 1 - 0.03 * Math.exp(-n / 3) * Math.cos(n * 0.9) * (n > 0 ? 1 : 0), l = useLook();
  return (
    <>
      <Material src="assets/r04/higgsfield/welt-terrazzo-b.png" hell={1.1} css="scale(1.25)" /><AbsoluteFill style={{ background: l.papier, opacity: 0.25 }} />
      <Details nr="8" links={"JEDEN TAG\n1 VON 3"} />
      <Wort y={345} g={180}>KLEINE</Wort>{f >= w(22.8) - 1 ? <Wort y={505} g={134} b={106}>SCHRITTE.</Wort> : null}
      <Foto src={FO("laufschuhe")} x={95} y={632 - (1 - e) * 460} b={820} hoehe={1.05 + 2 * (1 - e)} style={{ transform: `rotate(${-6 - 9 * (1 - e)}deg) scaleY(${st})`, transformOrigin: "50% 100%" }} />
      <Untertitel f={f} worte={[["Kleine", w(22.46)], ["Schritte.", w(22.8)]]} />
    </>
  );
};
const S8b: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), t = f - C.wecker, z = Math.exp(-t / 9);
  return (
    <>
      <Material src="assets/r04/higgsfield/welt-filmset-a.png" hell={0.5} css="scale(2.3) translate(-20px,60px)" />
      <Details nr="8" f={l.hell} links={"JEDEN TAG\n2 VON 3"} />
      <Wort y={345} g={204} f={l.hell}>JEDEN</Wort>{f >= w(23.84) - 1 ? <Wort y={530} g={290} f={l.hell}>TAG.</Wort> : null}
      <Foto src={FO("wecker-kaffee-v2")} x={110 + Math.sin(t * 2.9) * 7 * z} y={690 - Math.abs(Math.sin(t * 2.3)) * 9 * z} b={735} hoehe={1} style={{ transform: `rotate(${Math.sin(t * 2.6) * 1.6 * z}deg)`, transformOrigin: "30% 100%" }} />
      <Untertitel f={f} farbe={l.hell} worte={[["Jeden", w(23.52)], ["Tag.", w(23.84)]]} />
    </>
  );
};
const S8c: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), H = w(25.84) + 3;
  const a = tw(f, H, 4, 0, 0.28, kurve.linear), b = tw(f, H + 4, 6, 0, 0.72, kurve.land);
  return (
    <>
      <Flaeche f={f} farbe={l.papier2} licht={0.3} /><Details nr="8" links={"JEDEN TAG\n3 VON 3"} /><Block y={286} s={0.925}><Stapel />
      <div style={{ ...BLOCK }}>
        <Blatt monat="FEBRUAR" tag="23" name="DIENSTAG" klein={"KEIN FEIERTAG\nWOCHE 8"} />
        <svg width={820} height={1130} style={{ position: "absolute", overflow: "visible", mixBlendMode: "multiply" }}><path d="M150 650C200 700 250 800 292 910 360 700 520 440 800 260" pathLength={1} fill="none" stroke={l.akzent} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1.2" strokeDashoffset={1 - a - b} opacity={a > 0 ? 0.93 : 0} /></svg>
      </div>
      <Abriss f={f} riss={753} seite={1} heben={3} g={4.6}><Blatt monat="FEBRUAR" tag="22" name="MONTAG" klein={"WOCHE 8"} /></Abriss>
      <Abriss f={f} riss={746} seite={-1} heben={3} g={4.6}><Blatt monat="FEBRUAR" tag="21" rot name="SONNTAG" klein={"WOCHE 7"} /></Abriss>
      <Abriss f={f} riss={739} seite={1} heben={3} g={4.6}><Blatt monat="FEBRUAR" tag="20" name="SAMSTAG" klein={"WOCHE 7"} /></Abriss>
      </Block>
      <Untertitel f={f} worte={[["Auch", w(24.48)], ["an", w(24.68)], ["einem", w(24.8)], ["ganz\n", w(25.08)], ["normalen", w(25.52)], ["Dienstag.", w(25.84)]]} />
    </>
  );
};

// ---------- Szene 9: Dranbleiben ----------
const ZACK = "polygon(0 0,2% 12%,0 25%,2% 38%,0 50%,2% 62%,0 75%,2% 88%,0 100%,100% 100%,98% 88%,100% 75%,98% 62%,100% 50%,98% 38%,100% 25%,98% 12%,100% 0)";
const Band: React.FC<{ f: number; ab: number; x: number; y: number; r: number }> = ({ f, ab, x, y, r }) => {
  const e = tw(f, ab - 3, 3, 0, 1, kurve.raus);
  return f < ab - 3 ? null : <div style={{ position: "absolute", left: x, top: y, width: 190, height: 62, filter: "drop-shadow(2px 3px 2px rgba(20,12,8,.3))", transform: `rotate(${r}deg) scale(${1.5 - 0.5 * e})`, opacity: e }}><div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, rgba(255,255,255,.16), rgba(255,255,255,0) 30%, rgba(0,0,0,.08) 70%, rgba(255,255,255,.1)), ${useLook().akzent}`, opacity: 0.94, clipPath: ZACK }} /></div>;
};
const S9: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), DR = w(29.09), BL = DR + 9, LOS = w(29.88) - 2, HAND = w(30.24) + 1, KAL = w(27.28) + 4;
  const ein = (ab: number) => { const e = tw(f, ab - 4, 4, 0, 1, kurve.raus); return { e, css: `scale(${1.35 - 0.35 * e})` }; };
  const d = ein(DR), b = ein(BL);
  const haengt = 5 * feder(f - LOS, 1.5, 4.5) * (f < HAND ? 1 : 1 - tw(f, HAND - 1, 3, 0, 1, kurve.whip));
  const streifen: React.CSSProperties = { position: "absolute", background: `url(${staticFile("assets/look/papier.jpg")})`, backgroundBlendMode: "multiply", backgroundColor: "#FBF8F1", padding: "26px 32px 30px", ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "108%", color: l.tinte };
  const klein = (t: string, ab: number, k: number) => <span key={k} style={{ opacity: tw(f, ab - 2, 4, 0, 1, kurve.fade) }}>{t} </span>;
  return (
    <>
      <Flaeche f={f} /><Details nr="9" links={"HÄLT NUR\nMIT DRUCK"} />
      {f >= KAL - 4 ? (() => {
        // Kalenderblatt vom 1. Januar mit Partyhut: angeklebt, wandert mit dem Satz klein nach oben rechts
        const e = tw(f, KAL - 4, 5, 0, 1, kurve.raus), k = tw(f, DR - 9, 11, 0, 1, kurve.heavy), g = (0.405 - 0.19 * k) * (1.5 - 0.5 * e);
        return (
          <div style={{ position: "absolute", left: 575 + 108 * k, top: 868 - 566 * k, width: 820, height: 1130, transformOrigin: "0 0", transform: `scale(${g}) rotate(${5 - 2 * k + 0.4 * Math.sin(f / 15)}deg)`, opacity: clamp01(e * 3), filter: schatten(1.3) }}>
            <Blatt monat="JANUAR" tag="1" rot name="FREITAG" klein={"NEUJAHR\nWOCHE 53"} />
            <Foto src={FO("partyhut")} farbig x={610} y={-190} b={260} hoehe={0.9} style={{ transform: `rotate(${17 + 1.2 * Math.sin(f / 12)}deg)`, transformOrigin: "50% 100%" }} />
            <div style={{ position: "absolute", left: -70, top: -30, width: 420, height: 135, transform: "rotate(-24deg)", background: l.akzent, opacity: 0.94, clipPath: ZACK }} />
          </div>
        );
      })() : null}
      <div style={{ position: "absolute", left: 95, top: 345, ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "110%", fontSize: 128, lineHeight: 1.0, color: l.tinte, transformOrigin: "0 0", transform: `translateY(${-48 * tw(f, DR - 9, 11, 0, 1, kurve.heavy)}px) scale(${1 - 0.66 * tw(f, DR - 9, 11, 0, 1, kurve.heavy)})` }}>
        {klein("DER ERSTE", 805, 0)}<br /><span style={{ color: l.akzent }}>{klein("JANUAR", w(27.28), 2)}</span><br />{klein("KANN EIN", w(27.76), 3)}<br />{klein("ANFANG", w(28.16), 4)}<br />{klein("SEIN.", w(28.56), 5)}
      </div>
      {f >= DR - 4 ? <div style={{ position: "absolute", left: 95, top: 592, transform: d.css, opacity: clamp01(d.e * 3), filter: schatten(0.45 + 1.5 * (1 - d.e)) }}><div style={{ ...streifen, position: "relative", fontSize: 214 }}>DRAN-</div></div> : null}
      {f >= BL - 4 ? (
        <div style={{ position: "absolute", left: 95, top: 822, transformOrigin: "4% 30%", transform: `rotate(${2.5 + haengt}deg) ${b.css}`, opacity: clamp01(b.e * 3), filter: schatten(0.45 + 1.5 * (1 - b.e) + haengt * 0.12) }}>
          <div style={{ ...streifen, position: "relative", fontSize: 150 }}>BLEIBEN</div>
          <Band f={f} ab={BL + 4} x={660} y={-6} r={28} />
        </div>
      ) : null}
      <Band f={f} ab={DR + 3} x={52} y={570} r={-34} /><Band f={f} ab={DR + 5} x={742} y={576} r={31} /><Band f={f} ab={BL + 2} x={44} y={816} r={-28} />
      {f >= w(29.88) - 1 ? <Wort y={1092} g={120} b={106}>MUSST DU</Wort> : null}{f >= w(30.24) - 1 ? <Wort y={1200} g={142} b={106} f={l.akzent}>SELBST.</Wort> : null}
      <Hand f={f} ab={HAND} x={815} y={909} b={400} />
      <Untertitel f={f} worte={f < DR - 2 ? [["Der", 805], ["erste", w(26.96)], ["Januar\n", w(27.28)], ["kann", w(27.76)], ["ein", w(27.92)], ["Anfang", w(28.16)], ["sein.", w(28.56)]] : [["Dranbleiben", DR], ["musst", w(29.88)], ["du", w(30.08)], ["selbst.", w(30.24)]]} />
    </>
  );
};

// ---------- Endkarte ----------
const HANG = (x: number) => 760 + (x * 390) / 1080, WINKEL = (Math.atan2(390, 1080) * 180) / Math.PI;
const SE: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook(), KLICK = w(31.6), GUTEN = w(32.0), RUTSCH = w(32.28);
  const gefolgt = f >= KLICK, squish = f >= KLICK && f < KLICK + 3 ? 0.94 : 1, ring = clamp01((f - KLICK) / 14);
  // Person rutscht aus: Füsse nach vorne, Körper kippt nach hinten, dann den Hang hinunter
  const u = Math.max(0, f - RUTSCH + 3), sx = 0.95 * u * u, kipp = -46 * kurve.land(Math.min(1, u / 9)), px = 745 + sx, PH = 540, PB = (PH * 541) / 1900;
  // Hut bleibt kurz in der Luft, fällt auf den Hang und rutscht nach
  const HB = 78, HH = (HB * 760) / 537, hx0 = 745, hy0 = HANG(745) - PH + 20;
  const v = Math.max(0, u - 5), fallY = 1.7 * v * v, aufHang = HANG(hx0 + 0) - 16, liegt = hy0 + fallY >= aufHang, tL = Math.sqrt(Math.max(0, aufHang - hy0) / 1.7), g = Math.max(0, v - tL), hx = hx0 + 172 * (1 - Math.exp(-g / 13)) + g * 0.1;
  const text = tw(f, RUTSCH - 1, 11, 0, 1, (t) => 1 - Math.pow(1 - t, 3));
  const gu = tw(f, GUTEN - 2, 6, 0, 1, kurve.land);
  return (
    <>
      <Flaeche f={f} farbe={l.akzent} licht={0.09} />
      <Konfetti f={f - 700} />
      <Details nr="E" f={l.hell} links={"BIS NÄCHSTES\nJAHR"} />
      {f >= GUTEN - 2 ? <Wort y={330} g={158} f={l.hell} b={110} style={{ opacity: gu, transform: `translateX(${(1 - gu) * -60}px)` }}>GUTEN</Wort> : null}
      {f >= RUTSCH - 1 ? <div style={{ position: "absolute", left: 0, top: 760, transformOrigin: "0 0", transform: `rotate(${WINKEL}deg)` }}><div style={{ position: "absolute", left: 78 - (1 - text) * 1150, top: -134, ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "104%", fontSize: 150, color: l.hell }}>RUTSCH!</div></div> : null}
      {sx < 900 ? <div style={{ position: "absolute", left: px - PB / 2, top: HANG(px) - PH + 14, width: PB, height: PH, transformOrigin: "50% 98%", transform: `rotate(${kipp + (u ? 0 : 0.5 * Math.sin(f / 17))}deg)` }}><Foto src={FO("du-vorne")} x={0} y={0} b={PB} hoehe={0.7} /></div> : null}
      <div style={{ position: "absolute", inset: "-120px", filter: "drop-shadow(-3px -8px 11px rgba(20,8,5,.38))" }}><div style={{ position: "absolute", inset: 0, clipPath: `polygon(0 ${HANG(-120) + 120}px, 100% ${HANG(1200) + 120}px, 100% 100%, 0 100%)` }}><div style={{ position: "absolute", left: 120, top: 120 }}><Flaeche f={f} /></div></div></div>
      <Foto src={FO("partyhut")} farbig x={hx - HB / 2} y={(liegt ? HANG(hx) - 12 : hy0 + fallY) - HH} b={HB * (liegt ? 1.5 : 1)} hoehe={0.4} style={{ transform: `translate(${liegt ? -HB * 0.25 : 0}px, ${liegt ? -HH * 0.5 : 0}px) rotate(${liegt ? WINKEL : v * 3}deg)`, transformOrigin: "50% 100%" }} />
      <Wort y={1108} g={86} b={108} style={{ lineHeight: 0.98, whiteSpace: "pre" }}>{"FOLGE\nFÜR MEHR."}</Wort>
      <div style={{ position: "absolute", left: 95, top: 1300, minWidth: 300, textAlign: "center", boxSizing: "border-box", background: gefolgt ? l.tinte : l.akzent, color: l.hell, fontFamily: "BarlowE", fontWeight: 700, fontSize: 48, lineHeight: 1.1, padding: "22px 40px", borderRadius: 14, transform: `scale(${squish})`, filter: schatten(0.45) }}>{gefolgt ? "Folge ich ✓" : "Folgen"}</div>
      {ring > 0 && ring < 1 ? <div style={{ position: "absolute", left: 290 - ring * 120, top: 1350 - ring * 120, width: ring * 240, height: ring * 240, borderRadius: "50%", border: `5px solid ${l.tinte}`, boxSizing: "border-box", opacity: 1 - ring }} /> : null}
      <Img src={staticFile("assets/brand/solleva-logo-fuer-hell.png")} style={{ position: "absolute", left: 474, top: 1262, height: 134 }} />
      <div style={{ position: "absolute", left: 484, top: 1400, fontFamily: "MonoE", fontSize: 44, color: l.tinte }}>@solleva.ch</div>
      <Hand f={f} ab={KLICK} x={285} y={1364} b={450} dreh={38} weg={KLICK + 10} />
    </>
  );
};

// ---------- Kamera: pro ungeschnittenem Abschnitt eine ruhige K06-Bahn ----------
const ruhig = (a: number, b: number, s0 = 1.0, s1 = 1.035, dx = -10, dy = -12): FlussKamera => { const k = flussKamera([{ f: 0, s: s0, cx: 540, cy: 960 }, { f: b - a, s: s1, cx: 540 + dx, cy: 960 + dy }], b - a + 4, { glaettung: 7, drift: 0.004 }); return { ...k, bei: (f) => k.bei(f - a) }; };
const K12 = flussKamera([{ f: -20, s: 1.03, cx: 536, cy: 950 }, { f: 45, s: 1.01, cx: 538, cy: 955 }, { f: 86, s: 1.0, cx: 540, cy: 960 }, { f: 145, s: 1.03, cx: 528, cy: 948 }], 150, { glaettung: 8, drift: 0.003 });
const K2B = ruhig(C.waage, 176, 1.0, 1.02), K6 = ruhig(C.schaukel, C.berg, 1.0, 1.03, -6, 10), K7 = flussKamera([{ f: 540, s: 1.0, cx: 540, cy: 960 }, { f: 620, s: 1.035, cx: 525, cy: 940 }, { f: 680, s: 1.0, cx: 538, cy: 956 }], 700, { glaettung: 9, drift: 0.0005 });
const K8A = ruhig(C.schuhe, C.wecker, 1.0, 1.02), K8B = ruhig(C.wecker, C.dienstag, 1.0, 1.02, 8), K8C = ruhig(C.dienstag, C.kleben, 1.0, 1.03), K9 = ruhig(C.kleben, C.ende, 1.0, 1.035, -14, 14), KE = ruhig(C.ende - 10, SILVESTER_DAUER, 1.0, 1.02, -6, 8);
const Kam: React.FC<{ k: FlussKamera; f: number; children: React.ReactNode }> = ({ k, f, children }) => <AbsoluteFill style={{ transformOrigin: "0 0", transform: kameraCss(k.bei(f)) }}>{children}</AbsoluteFill>;

const Szenen: React.FC<{ f: number; F: number }> = ({ f: xn, F: Fn }) => {
  // Loop: die letzten Frames zeigen unter dem Rauch schon den Kalender (Zeit −4 … −1)
  if (Fn >= SILVESTER_DAUER - 4) return <Kam k={K12} f={xn - SILVESTER_DAUER}><S12 f={xn - SILVESTER_DAUER} /></Kam>;
  if (Fn >= N.berg && Fn < N.schuhe) { const f = Math.max(C.berg, xn - 2); return <Kam k={K7} f={f}><S7 f={f} /></Kam>; }
  const F = alt(Fn) + 1e-6, x = Fn === N.schaukel || Fn === N.schuhe ? alt(Fn) : alt(xn);
  // F = Bild-Frame (entscheidet über die Szene), x = Teilframe für die Bewegungsunschärfe
  const ab = (g: number) => Math.max(g, x);
  if (F < C.waage) return <Kam k={K12} f={x}><S12 f={x} /></Kam>;
  if (F < C.forscher + 18) {
    const f = ab(C.waage), los = tw(f, C.forscher, 15, 1240, 0, kurve.heavy);
    return <>{F < C.forscher + 16 ? <Kam k={K2B} f={f}><S2b f={f} /></Kam> : null}{F >= C.forscher - 6 ? <Kam k={KAM1.bei ? { ...KAM1, bei: (g) => KAM1.bei(g - VERSATZ) } : KAM1} f={f}><S3 f={f - VERSATZ} seite={los} los={-22} /></Kam> : null}</>;
  }
  if (F >= PAPIERRISS && F < PAPIERRISS + 20) {
    const f = Math.max(PAPIERRISS, x) - VERSATZ;
    return <Kam k={KAM1} f={f}><Riss f={x} ab={PAPIERRISS} linie={LINIE} seite={<S3 f={f} los={-22} text={false} />} darunter={<S4 f={f} wortAb={PAPIERRISS + 12 - VERSATZ} />} />{F < PAPIERRISS + 9 ? <Untertitel f={f} worte={[["Forschende", 0], ["nennen", 0], ["das\n", 0], ["den", 0], ["Fresh-Start-Effekt.", 0]]} /> : null}</Kam>;
  }
  if (F < C.rot) { const f = x - VERSATZ; return <Kam k={KAM1} f={f}><S3 f={f} los={-22} /></Kam>; }
  if (F < C.schwarz) { const f = ab(C.rot) - VERSATZ; return <Kam k={KAM1} f={f}><S4 f={f} /></Kam>; }
  if (F < C.schaukel) { const f = ab(C.schwarz) - VERSATZ; return <Kam k={KAM2} f={f}><S5 f={f} /></Kam>; }
  if (F < C.schuhe) { const f = ab(C.schaukel); return <Kam k={K6} f={f}><S6 f={f} /></Kam>; }
  if (F < C.wecker) { const f = ab(C.schuhe); return <Kam k={K8A} f={f}><S8a f={f} /></Kam>; }
  if (F < C.dienstag) { const f = ab(C.wecker); return <Kam k={K8B} f={f}><S8b f={f} /></Kam>; }
  if (F < C.kleben) { const f = ab(C.dienstag); return <Kam k={K8C} f={f}><S8c f={f} /></Kam>; }
  const f = ab(C.kleben), r = tw(f, C.ende - 6, 13, 0, 1, kurve.heavy);
  // Endkarte schiebt die Klebe-Seite nach links weg
  return <>{r < 1 ? <AbsoluteFill style={{ transform: `translateX(${-1080 * r}px)` }}><Kam k={K9} f={f}><S9 f={f} /></Kam></AbsoluteFill> : null}{r > 0 ? <AbsoluteFill style={{ transform: `translateX(${1080 * (1 - r)}px)`, overflow: "hidden" }}><Kam k={KE} f={f}><SE f={f} /></Kam></AbsoluteFill> : null}</>;
};

// Schnelle Stellen (von, bis) → Bewegungsunschärfe
const SCHNELL: [number, number][] = [[0, 20], [RISS, RISS + 20], [C.waage, C.waage + 15], [C.forscher - 4, 192], [PAPIERRISS + 11, PAPIERRISS + 20], [283, 296], [293, 304], [323, 339], [C.schaukel, 545], [545, 556], [C.berg, 578], [605, 611], [629, 668], [C.schuhe, C.schuhe + 7], [C.wecker, C.wecker + 14], [736, 768], [868, 886], [895, 908], [C.ende - 6, C.ende + 7], [936, 949], [958, 992]];

/** Rauch nur am Anfang und am Ende: steigt in den letzten 17 Frames auf, wird dünn, der Kalender scheint durch; nach 0,27 s weg. */
const RauchLoop: React.FC<{ f: number }> = ({ f }) => {
  const e = f - SILVESTER_DAUER;
  const [i, o] = e >= -17 ? [Math.min(18, Math.max(0, (e + 17) * 1.3)), e < -4 ? 1 : 1 - 0.13 * (e + 5)] : f < 8 ? [19 + f * 2, 0.46 * Math.pow(1 - f / 8, 0.8)] : [0, 0];
  return o > 0 ? <Img src={staticFile(`assets/look/rauch-wechsel/r-${String(Math.round(i)).padStart(2, "0")}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o }} /> : null;
};

export const SilvesterReel: React.FC<{ rahmen?: boolean; stimme?: boolean; effekte?: boolean }> = ({ rahmen = false, stimme = true, effekte = true }) => {
  const f = useCurrentFrame();
  const tempo = SCHNELL.some(([a, b]) => alt(f) > a && alt(f) <= b) ? (f > PAPIERRISS + 10 && f < PAPIERRISS + 20 ? 0.06 : 0.04) : 0;
  const dunkel = f >= C.schwarz && f < N.schaukel;
  return (
    <Look>
      <AbsoluteFill style={{ background: "#141210", overflow: "hidden" }}>
        <Bewegungsunschaerfe f={f} tempo={tempo} proben={f > PAPIERRISS + 10 && f < PAPIERRISS + 20 ? 9 : 5} verschluss={f > PAPIERRISS + 10 && f < PAPIERRISS + 20 ? 0.5 : 0.6} render={(x) => <Szenen f={x} F={f} />} />
        <RauchLoop f={f} />
        <Filmlook vignette={dunkel ? 0 : 0.16} />
        {rahmen ? <SafeZone /> : null}
        {stimme ? <Audio src={staticFile("assets/silvester/stimme/v2/take-b-schnitt-v2.wav")} /> : null}
        {effekte ? (
          <>
            <Ton nr="neu-soft-close-air-movem" bei={neu(6)} vol={0.3} />
            <Ton nr="neu-paper-tearing-quickl-2" bei={neu(RISS)} vol={0.42} />
            <Ton nr="tippen-01" bei={neu(TIPP)} ab={3.05} max={0.3} vol={0.34} />
            <Ton nr="klick-04" bei={neu(DRUCK)} vol={0.4} />
            <Ton nr="neu-subtle-mechanical-ra-3" bei={neu(C.waage + 10)} vol={0.24} />
            <Ton nr="papier-01" bei={neu(C.forscher + 8)} vol={0.3} />
            <Ton nr="neu-rubber-stamp-pressed-1" bei={neu(w(8.02))} vol={0.42} />
            <Ton nr="neu-paper-tearing-quickl-3" bei={neu(PAPIERRISS)} ab={0.19} max={0.7} vol={0.5} />
            <Ton nr="papier-01" bei={neu(PAPIERRISS + 14)} vol={0.22} />
            <Ton nr="papier-04" bei={neu(w(10.16))} vol={0.3} />
            <Ton nr="neu-quick-air-swoosh-li-1" bei={neu(w(10.8) + 6)} vor={2} vol={0.26} />
            <Ton nr="neu-wooden-knock-on-a-ta-1" bei={neu(w(11.28))} vol={0.26} max={0.4} />
            <Ton nr="papier-03" bei={neu(w(11.28) + 9)} vol={0.34} />
            <Ton nr="neu-rotary-knob-clicking-4" bei={neu(w(13.88) + 9)} vol={0.32} />
            <Ton nr="neu-heavy-cloth-swoosh-1" bei={neu(C.schaukel + 10)} vol={0.16} />
            <Ton nr="papier-05" bei={neu(w(18.04) + 12)} vol={0.3} />
            <Ton nr="neu-wooden-knock-on-a-ta-2" bei={neu(w(20.28) + 4)} vol={0.24} max={0.4} />
            <Ton nr="papier-04" bei={neu(629)} vol={0.4} />
            <Ton nr="neu-stein-setzt-sich-4" bei={neu(646)} vol={0.3} max={1.1} />
            <Ton nr="neu-body-check-into-wood-3" bei={neu(C.schuhe + 6)} vol={0.12} max={0.4} />
            <Ton nr="neu-small-brass-bell-abo-1" bei={neu(C.wecker + 1)} vol={0.14} max={0.8} />
            <Ton nr="papier-04" bei={neu(739)} vol={0.26} />
            <Ton nr="neu-paper-page-flip-qui-3" bei={neu(746)} vol={0.26} />
            <Ton nr="neu-paper-tearing-quickl-3" bei={neu(753)} vol={0.28} max={0.6} />
            <Ton nr="neu-thick-felt-tip-marke-1" bei={neu(w(25.84) + 9)} vol={0.42} />
            <Ton nr="papier-02" bei={neu(w(29.09))} vol={0.26} />
            <Ton nr="papier-03" bei={neu(w(29.09) + 9)} vol={0.24} />
            <Ton nr="neu-wooden-knock-on-a-ta-1" bei={neu(w(30.24) + 1)} vol={0.2} max={0.35} />
            <Ton nr="neu-quick-air-swoosh-li-2" bei={neu(C.ende + 1)} vor={2} vol={0.24} />
            <Ton nr="klick-04" bei={neu(w(31.6))} vol={0.42} />
            <Ton nr="neu-soft-wind-swoosh-lo-4" bei={neu(w(32.28) + 5)} vol={0.4} />
            <Ton nr="neu-soft-close-air-movem" bei={SILVESTER_DAUER - 12} vol={0.3} max={0.55} />
          </>
        ) : null}
      </AbsoluteFill>
    </Look>
  );
};
