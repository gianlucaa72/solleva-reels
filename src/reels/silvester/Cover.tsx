// Titelbild zum Silvester-Reel: das Datum trägt den Partyhut, «du» nicht. Wichtiges liegt im 3:4-Ausschnitt (y 240–1680).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Filmlook } from "../../kamera/welt";
import { Details, Flaeche, Foto, Look, schatten, useLook, Wort } from "../../look/editorial";
import { Blatt } from "./Reel";

const FO = (n: string) => `assets/silvester/foto/${n}.webp`;
const Inhalt: React.FC<{ grund: "rot" | "schwarz"; ausschnitt: boolean }> = ({ grund, ausschnitt }) => {
  const l = useLook(), s = 0.79, x = 78, y = 545;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Flaeche f={0} farbe={grund === "rot" ? l.akzent : l.schwarz} licht={grund === "rot" ? 0.1 : 0.05} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 244, overflow: "hidden" }}><div style={{ position: "relative", width: 1080, height: 1920 }}><Details nr="1" links={"SILVESTER\nBLATT"} f={l.hell} /></div></div>
      <Wort x={74} y={282} g={140} b={104} f={l.hell}>DAS DATUM</Wort>
      <Wort x={74} y={410} g={119} b={104} f={l.hell}>ÄNDERT SICH.</Wort>
      <div style={{ position: "absolute", left: x, top: y, width: 820, height: 1130, transformOrigin: "0 0", transform: `rotate(-3deg) scale(${s})`, filter: schatten(1.2) }}>
        {[16, 8].map((v) => <div key={v} style={{ position: "absolute", inset: 0, transform: `translate(${v * 0.7}px,${v}px)`, background: l.papier2, borderBottom: "1px solid rgba(0,0,0,.28)" }} />)}
        <Blatt monat="JANUAR" tag="1" rot name="FREITAG" klein={"NEUJAHR\nWOCHE 53"} />
        <Foto src={FO("partyhut")} farbig x={372} y={185} b={205} hoehe={0.8} style={{ transform: "rotate(9deg)", transformOrigin: "50% 100%" }} />
      </div>
      <Foto src={FO("du-vorne")} x={700} y={600} b={262} hoehe={1.1} />
      <Wort x={70} y={1474} g={200} b={82} f={l.hell} style={{ filter: "drop-shadow(3px 5px 4px rgba(20,8,5,.4))" }}>DU NICHT.</Wort>
      <Filmlook vignette={0.14} />
      {ausschnitt ? <div style={{ position: "absolute", left: 0, top: 240, width: 1080, height: 1440, outline: "4px dashed #0f0", outlineOffset: -4 }} /> : null}
    </AbsoluteFill>
  );
};
export const SilvesterCover: React.FC<{ grund?: "rot" | "schwarz"; ausschnitt?: boolean }> = ({ grund = "rot", ausschnitt = false }) => <Look><Inhalt grund={grund} ausschnitt={ausschnitt} /></Look>;
