// Silvester-Reel, Stiltest v2 im Look «Kalenderrot» (Solleva Editorial). Stimme René Take B ab 5,70 s.
// Szene 3 (Forscher, Kurve, Stempel) → Rauch-Wechsel → Szene 4 (NEUES JAHR → NEUES ICH, Person = I) → harter Schnitt
// → Szene 5 (Schwarz: Klappzahlen 31.12. → 01.01., «DU NICHT.»).
import React from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Bewegungsunschaerfe, Filmlook } from "../../kamera/welt";
import { kurve, tw } from "../../lib/bewegung";
import { flussKamera, kameraCss } from "../../lib/flussKamera";
import { Ton } from "../../lib/kamera";
import { ARCHIVO_BREIT, Details, Etikett, Flaeche, Foto, Look, RauchWechsel, Untertitel, useLook, Wort } from "../../look/editorial";
import { SafeZone } from "../r05/Look";

if (typeof document !== "undefined") {
  const warte = delayRender("Schriften Editorial");
  Promise.all([
    new FontFace("ArchivoE", `url(${staticFile("fonts/archivo-latin-wdth-normal.woff2")})`, { weight: "100 900", stretch: "62% 125%" }),
    new FontFace("BarlowE", `url(${staticFile("fonts/barlow-latin-700-normal.woff2")})`, { weight: "700" }),
    new FontFace("MonoE", `url(${staticFile("fonts/jetbrains-mono-latin-500-normal.woff2")})`),
  ].map(async (s) => document.fonts.add(await s.load()))).then(() => continueRender(warte), () => continueRender(warte));
}

const AB = 5.7; // Startpunkt in der Stimme (s)
export const STILTEST2_DAUER = 320;
const w = (s: number) => Math.round((s - AB) * 30); // Stimmzeit → Frame
const T = {
  fresh: w(7.12), start: w(7.38), effekt: w(7.72), stempel: w(8.02),
  rauch: 87, // Szenenwechsel unter dem Rauch, kurz vor «Ein neues Jahr»
  fuehlt: w(9.6), an: w(10.16), neues: w(10.8), ich: w(11.28),
  problem: w(12.46), datum: w(13.52), klapp: w(13.88), aendert: w(14.16),
  leer: w(15.0), du: w(15.28), nicht: w(15.48),
};
const FO = (n: string) => `assets/silvester/foto/${n}.webp`;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const zufall = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------- Szene 3: Forscher ----------
const KURVE = "M-20 1292C60 1300 120 1274 180 1286 240 1297 300 1270 362 1282L424 868C452 900 484 958 540 990";
/** seite: x-Versatz des Millimeterpapiers (schiebt sich im ganzen Reel von rechts herein), los: Frame, auf dem der Forscher losläuft */
export const S3: React.FC<{ f: number; seite?: number; los?: number; text?: boolean }> = ({ f, seite = 0, los = -14, text = true }) => {
  const l = useLook();
  // Läuft von rechts herein: gleichmässige Schritte, dann abbremsen; ein Schritt = 11 Frames
  const lauf = tw(f, los, 32 - los, 0, 1, (t) => 1 - Math.pow(1 - t, 2.2));
  const x = 618 + (1 - lauf) * 860 - f * 0.22; // kleiner und rechts unten: das Wort bleibt ganz lesbar (v2)
  const tempo = clamp01(1.25 * Math.pow(1 - clamp01((f - los) / (32 - los)), 0.8));
  const schritt = Math.sin(((f - los) / 11) * Math.PI);
  const zeile = (ab: number) => { const e = tw(f, ab - 3, 11, 0, 1, kurve.land); return { transform: `translateY(${(1 - e) * 120}%)` }; };
  const z = (y: number, ab: number, t: string) => (
    <div style={{ position: "absolute", left: 85, top: y - 14, width: 1100, height: 162, overflow: "hidden" }}><Wort x={10} y={14} g={166} f="transparent" style={{ WebkitTextStroke: `2px ${l.tinte}`, opacity: 0.26 * tw(f, -4, 10, 0, 1, kurve.fade) }}>{t}</Wort><Wort x={10} y={14} g={166} style={zeile(ab)}>{t}</Wort></div>
  );
  const flach = tw(f, 2, w(7.12) - 5, 0, 0.44, kurve.linear), sprung = tw(f, T.fresh - 2, 13, 0, 0.56, kurve.heavy);
  const st = tw(f, T.stempel - 4, 4, 0, 1, kurve.raus);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${seite}px)`, filter: seite > 0 ? "drop-shadow(-14px 6px 18px rgba(20,12,8,.4))" : undefined }}>
      <Flaeche f={f} />
      <svg width={1320} height={2160} style={{ position: "absolute", left: -120, top: -120, opacity: 0.55 }}>
        {Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${i * 40} 0V2160`} stroke={l.akzent} strokeWidth={i % 5 ? 1 : 2.4} opacity={0.36} />)}
        {Array.from({ length: 55 }, (_, i) => <path key={i} d={`M0 ${i * 40}H1320`} stroke={l.akzent} strokeWidth={i % 5 ? 1 : 2.4} opacity={0.36} />)}
      </svg>
      <Details nr="3" links={"SCHEMA, KEINE\nMESSWERTE"} rechts={"DAI, MILKMAN & RIIS\nMANAGEMENT SCIENCE 60(10)"} />
      {z(318, T.fresh, "FRESH-")}{z(472, T.start, "START-")}{z(626, T.effekt, "EFFEKT")}
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        <path d="M393 1330V846" stroke={l.tinte} strokeWidth={3} strokeDasharray="8 9" opacity={tw(f, T.fresh - 6, 5, 0, 0.8, kurve.fade)} />
        <path d={KURVE} pathLength={1} fill="none" stroke={l.akzent} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1.2" strokeDashoffset={1 - flach - sprung} style={{ mixBlendMode: "multiply" }} />
        <text x={380} y={1334} textAnchor="end" fontFamily="MonoE" fontSize={26} fill={l.tinte} opacity={tw(f, T.fresh - 6, 5, 0, 1, kurve.fade)}>1. JAN.</text>
      </svg>
      {f >= T.stempel - 4 ? <div style={{ position: "absolute", left: 112, top: 1010, transform: `rotate(-9deg) scale(${1.5 - 0.5 * st})`, opacity: 0.9 * clamp01(st * 2), border: `8px solid ${l.akzent}`, color: l.akzent, ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "100%", fontSize: 58, lineHeight: 1, padding: "12px 20px", mixBlendMode: "multiply", WebkitMaskImage: "url(data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='110'%3E%3Cfilter id='s'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.09' numOctaves='3' seed='8'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 4.9'/%3E%3C/filter%3E%3Crect width='420' height='110' filter='url(%23s)'/%3E%3C/svg%3E)" }}>STUDIE 2014</div> : null}
      </div>
      <Foto src={FO("forscher-doku")} x={x} y={782 - Math.abs(schritt) * 8 * tempo} b={312} hoehe={0.75} style={{ transform: `rotate(${schritt * 1.5 * tempo}deg)`, transformOrigin: "50% 95%" }} />
      {text ? <Untertitel f={f} worte={[["Forschende", w(5.813)], ["nennen", w(6.32)], ["das\n", w(6.64)], ["den", w(6.8)], ["Fresh-Start-Effekt.", w(7.12)]]} /> : null}
    </>
  );
};

// ---------- Szene 4: NEUES JAHR → NEUES ICH ----------
export const Konfetti: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible", filter: "drop-shadow(4px 7px 3px rgba(30,8,4,.38))" }}>
      {Array.from({ length: 44 }, (_, i) => {
        const v = 7.5 + zufall(i) * 6, y = -80 + ((zufall(i + 90) * 2200 + (f - T.rauch) * v) % 2200), sw = Math.sin(f / (9 + zufall(i + 5) * 8) + i);
        return <ellipse key={i} cx={zufall(i + 40) * 1080 + sw * 26} cy={y} rx={13} ry={2.5 + 10 * Math.abs(Math.cos(f / (6 + zufall(i + 7) * 7) + i))} fill={i % 4 ? l.hell : l.tinte} opacity={zufall(i + 40) > 0.12 && zufall(i + 40) < 0.84 ? clamp01((1425 - y) / 70) : 1} transform={`rotate(${sw * 28} ${zufall(i + 40) * 1080 + sw * 26} ${y})`} />;
      })}
    </svg>
  );
};
/** wortAb: Frame, ab dem «NEUES JAHR» erscheint (unter dem Papier-Riss) */
export const S4: React.FC<{ f: number; wortAb?: number }> = ({ f, wortAb = -999 }) => {
  const da = tw(f, wortAb, 4, 0, 1, kurve.fade);
  const l = useLook();
  // Person: steigt auf «fühlt» von unten auf (Anführer), rutscht auf «neues» an den Platz des I
  const auf = tw(f, T.fuehlt - 6, 17, 0, 1, kurve.land), quer = tw(f, T.neues - 1, 15, 0, 1, kurve.heavy);
  const PX = 396 + (100 - 396) * quer, H = 800, B = (H * 541) / 1900, PY = 540 + (1 - auf) * 1500;
  const neigung = -4.5 * Math.sin(Math.PI * quer) + 0.25 * Math.sin(f / 19);
  // Hut: freier Fall, Landung auf «an», Kopf gibt kurz nach
  const hf = f - T.an, fall = hf < 0 ? -0.5 * 2.3 * hf * hf - (1 - auf) * 1500 : 0;
  const prall = hf >= 0 ? Math.exp(-hf / 4.2) * Math.sin(hf * 0.95) : 0;
  const stauch = hf >= 0 ? 1 - 0.022 * Math.exp(-hf / 3) * Math.cos(hf * 0.7) : 1;
  const hutDreh = hf < 0 ? hf * 5.5 : prall * 7 + 3;
  const HB = 112, HH = (HB * 760) / 537;
  // JAHR fällt Buchstabe für Buchstabe, C und H schlagen ein
  const buchst = [0, 3, 1, 4].map((d) => { const t = Math.max(0, f - (T.neues - 10 + d)); return { y: 2.3 * t * t, r: t * [-1.6, 1.1, -0.9, 1.9][[0, 3, 1, 4].indexOf(d)] }; });
  const ein = (ab: number) => { const e = tw(f, ab - 5, 5, 0, 1, kurve.raus); return { opacity: clamp01(e * 2.5), transform: `scale(${1.45 - 0.45 * e}, ${(1.45 - 0.45 * e) * 1.38})`, transformOrigin: "50% 40%" } as React.CSSProperties; };
  const block: React.CSSProperties = { ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "66%", letterSpacing: "-.03em", color: l.hell, position: "absolute" };
  return (
    <>
      <Flaeche f={f} farbe={l.akzent} licht={0.09} />
      <Details nr="4" links={"NEUES JAHR\nGLEICHE GRÖSSE"} f={l.hell} />
      <Wort y={330} g={150} f={l.hell} style={{ opacity: da }}>NEUES</Wort>
      {f < T.neues + 34 ? "JAHR".split("").map((c, i) => <div key={i} style={{ ...block, opacity: da, color: `color-mix(in srgb, #8E1C10 ${Math.round(100 * clamp01(buchst[i].y / 420))}%, ${l.hell})`, left: 92 + [0, 178, 396, 606][i], top: 690, fontSize: 420, transform: `translateY(${buchst[i].y}px) rotate(${buchst[i].r}deg) scaleY(1.38)`, transformOrigin: "50% 40%" }}>{c}</div>) : null}
      {f >= T.ich - 9 ? <div style={{ ...block, left: 346, top: 700, fontSize: 585, ...ein(T.ich - 4) }}>C</div> : null}
      {f >= T.ich - 5 ? <div style={{ ...block, left: 640, top: 700, fontSize: 585, ...ein(T.ich) }}>H</div> : null}
      <Konfetti f={f} />
      <div style={{ position: "absolute", left: PX, top: PY, width: B, height: H, transformOrigin: "50% 100%", transform: `rotate(${neigung}deg) scaleY(${stauch})` }}>
        <Foto src={FO("du-vorne")} x={0} y={0} b={B} hoehe={0.9} />
        <Etikett f={f} ab={T.ich + 9} x={B / 2 - 74} y={196}>NEU</Etikett>
        {hf < -23 ? null : <Foto src={FO("partyhut")} farbig x={B / 2 - HB / 2 + 1} y={30 - HH + fall} b={HB} hoehe={hf < 0 ? 1.2 : 0.32} style={{ transform: `rotate(${hutDreh}deg)`, transformOrigin: "50% 92%" }} />}
      </div>
      <Untertitel f={f} farbe={l.hell} worte={[["Ein", w(8.72)], ["neues", w(8.88)], ["Jahr", w(9.28)], ["fühlt", w(9.6)], ["sich", w(9.84)], ["an\n", w(10.16)], ["wie", w(10.4)], ["ein", w(10.56)], ["neues", w(10.8)], ["Ich.", w(11.28)]]} />
    </>
  );
};

// ---------- Szene 5: Schwarz ----------
const ZH = 240;
const Haelfte: React.FC<{ z: string; oben: boolean; rot: boolean; grad?: number; dunkel?: number }> = ({ z, oben, rot, grad = 0, dunkel = 0 }) => {
  const l = useLook();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, height: ZH / 2 - 2, top: oben ? 0 : ZH / 2 + 2, overflow: "hidden", background: l.hell, borderRadius: oben ? "9px 9px 0 0" : "0 0 9px 9px", transform: `perspective(900px) rotateX(${grad}deg)`, transformOrigin: oben ? "50% 100%" : "50% 0%", backfaceVisibility: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: oben ? 0 : -ZH / 2 - 2, height: ZH, textAlign: "center", ...ARCHIVO_BREIT, fontFamily: "ArchivoE", fontStretch: "88%", fontSize: 236, lineHeight: `${ZH}px`, letterSpacing: "-.04em", color: rot ? l.akzent : l.tinte }}>{z}</div>
      <AbsoluteFill style={{ background: "#0a0806", opacity: dunkel }} />
    </div>
  );
};
const Klappe: React.FC<{ f: number; ab: number; folge: string }> = ({ f, ab, folge }) => {
  // folge = Ziffern, durch die geklappt wird; jede Klappe 5 Frames, letzte Ziffer rot (Feiertag)
  const D = 5, n = folge.length - 1, p = Math.max(0, Math.min(n, (f - ab) / D)), i = Math.min(n - 1, Math.floor(p)), t = p >= n ? 1 : p - i;
  const alt = folge[i], neu = folge[i + 1], rotAlt = false, rotNeu = i + 1 === n;
  const e = t * t; // Schwerkraft
  return (
    <div style={{ position: "relative", width: 176, height: ZH }}>
      <Haelfte z={neu} oben rot={rotNeu} /><Haelfte z={t >= 1 ? neu : alt} oben={false} rot={t >= 1 ? rotNeu : rotAlt} dunkel={t > 0 && t < 1 ? 0.25 * e : 0} />
      {t < 1 && e < 0.5 ? <Haelfte z={alt} oben rot={rotAlt} grad={-180 * e} dunkel={0.5 * e} /> : null}
      {t < 1 && e >= 0.5 ? <Haelfte z={neu} oben={false} rot={rotNeu} grad={180 * (1 - e)} dunkel={0.5 * (1 - e)} /> : null}
    </div>
  );
};
export const S5: React.FC<{ f: number }> = ({ f }) => {
  const l = useLook();
  return (
    <>
      <div style={{ position: "absolute", inset: -120, background: l.schwarz }} />
      {f < T.leer ? (
        <>
          <Details nr="5" links={"KEIN\nBILD"} f="#8d877d" />
          {f < T.datum - 1 ? (
            <>
              <Wort y={760} g={92} f={l.hell}>DAS</Wort>
              {f >= w(12.76) - 1 ? <Wort y={850} g={134} b={108} f={l.hell}>PROBLEM:</Wort> : null}
            </>
          ) : (
            <>
              <Wort y={515} g={122} b={108} f={l.hell}>DAS DATUM</Wort>
              <div style={{ position: "absolute", left: 100, top: 690, display: "flex", gap: 14, alignItems: "flex-end" }}>
                <Klappe f={f} ab={T.klapp} folge="320" /><Klappe f={f} ab={T.klapp + 4} folge="11" /><div style={{ width: 30, height: 30, background: l.hell }} /><Klappe f={f} ab={T.klapp + 2} folge="10" /><Klappe f={f} ab={T.klapp + 6} folge="21" />
              </div>
              {f >= T.aendert ? <Wort y={985} g={100} b={108} f={l.hell}>ÄNDERT <span style={{ opacity: f >= w(14.44) ? 1 : 0 }}>SICH.</span></Wort> : null}
            </>
          )}
          <Untertitel f={f} farbe={l.hell} worte={f < T.datum - 1 ? [["Das", T.problem], ["Problem:", w(12.76)]] : [["Das", w(13.52)], ["Datum", w(13.88)], ["ändert", w(14.16)], ["sich.", w(14.44)]]} />
        </>
      ) : null}
      {f >= T.du ? <Wort x={250} y={760} g={330} f={l.hell}>DU</Wort> : null}
      {f >= T.nicht ? <Wort x={92} y={1040} g={212} f={l.hell}>NICHT.</Wort> : null}
    </>
  );
};

// ---------- Kamera K06: eine Bahn bis zum harten Schnitt, danach neue, ruhige Bahn ----------
export const KAM1 = flussKamera([
  { f: -20, s: 1.0, cx: 548, cy: 960 }, { f: 40, s: 1.02, cx: 540, cy: 945 }, { f: 84, s: 1.05, cx: 548, cy: 930 },
  { f: 122, s: 1.0, cx: 536, cy: 962 }, { f: 172, s: 1.025, cx: 528, cy: 950 }, { f: 215, s: 1.05, cx: 522, cy: 945 },
], 215, { glaettung: 8, drift: 0.004 });
export const KAM2 = flussKamera([{ f: 190, s: 1.0, cx: 540, cy: 960 }, { f: 330, s: 1.03, cx: 530, cy: 955 }], 340, { glaettung: 7, drift: 0.002 });

const Bild: React.FC<{ f: number; szene: number }> = ({ f, szene }) => (
  <AbsoluteFill style={{ transformOrigin: "0 0", transform: kameraCss((szene === 5 ? KAM2 : KAM1).bei(f)) }}>
    {szene === 3 ? <S3 f={f} /> : szene === 4 ? <S4 f={f} /> : <S5 f={f} />}
  </AbsoluteFill>
);

export const SilvesterStiltest2: React.FC<{ rahmen?: boolean }> = ({ rahmen = false }) => {
  const f = useCurrentFrame();
  const szene = f < T.rauch ? 3 : f < T.problem ? 4 : 5;
  const grenze = szene === 3 ? 0 : szene === 4 ? T.rauch : T.problem;
  // Bewegungsunschärfe nur, wo wirklich etwas schnell läuft
  const schnell = (a: number, b: number) => f >= a && f <= b;
  const tempo = schnell(1, 24) || schnell(T.fuehlt - 5, T.fuehlt + 6) || schnell(T.an - 12, T.an - 1) || schnell(T.neues - 1, T.ich + 1) ? 0.04 : 0;
  return (
    <Look>
      <AbsoluteFill style={{ background: "#141210", overflow: "hidden" }}>
        <Bewegungsunschaerfe f={f} tempo={tempo} proben={5} verschluss={0.6} render={(x) => <Bild f={Math.max(grenze, x)} szene={szene} />} />
        <RauchWechsel f={f} schnitt={T.rauch} />
        <Filmlook vignette={szene === 5 ? 0 : 0.16} />
        {rahmen ? <SafeZone /> : null}
        <Audio src={staticFile("assets/silvester/stimme/v2/take-b.mp3")} startFrom={Math.round(AB * 30)} volume={(x) => interpolate(x, [STILTEST2_DAUER - 8, STILTEST2_DAUER - 3], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <Ton nr="papier-01" bei={12} vol={0.16} />
        <Ton nr="neu-rubber-stamp-pressed-1" bei={T.stempel} vol={0.42} />
        <Ton nr="neu-soft-wind-swoosh-lo-3" bei={T.rauch - 6} vol={0.5} />
        <Ton nr="neu-soft-close-air-movem" bei={T.rauch + 8} vol={0.28} />
        <Ton nr="papier-04" bei={T.an} vol={0.3} />
        <Ton nr="neu-quick-air-swoosh-li-1" bei={T.neues + 6} vor={2} vol={0.26} />
        <Ton nr="neu-wooden-knock-on-a-ta-1" bei={T.ich} vol={0.26} max={0.4} />
        <Ton nr="papier-03" bei={T.ich + 9} vol={0.34} />
        <Ton nr="neu-rotary-knob-clicking-4" bei={T.klapp + 9} vol={0.32} />
      </AbsoluteFill>
    </Look>
  );
};
