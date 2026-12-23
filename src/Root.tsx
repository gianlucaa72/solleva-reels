import React from "react";
import { Composition } from "remotion";
import { BREITE, FPS, HOEHE } from "./brand/solleva";
import { Katalog, KATALOG_DAUER } from "./katalog/Katalog";
import { R04Storyboard } from "./reels/r04/Storyboard";
import { R04Stiltest, STILTEST_DAUER } from "./reels/r04/Stiltest";
import { R04Reel, REEL04_DAUER } from "./reels/r04/Reel04";
import { R04ReelV7, REEL04_V7_DAUER } from "./reels/r04/V7";
import { R04Freigabe } from "./reels/r04/Freigabe";
import { R05Storyboard } from "./reels/r05/Storyboard";
import { R05Stiltest, STILTEST_R05_DAUER } from "./reels/r05/Stiltest";
import { R05Reel, REEL05_DAUER } from "./reels/r05/Reel05";
import { R05Showcase, SHOWCASE_DAUER } from "./reels/r05/Showcase";
import { R05Showcase2, SHOW2_DAUER } from "./reels/r05/Showcase2";
import { R05Cover } from "./reels/r05/Cover";
import { M01Kartenflug, M01_DAUER } from "./motion/M01Kartenflug";
import { M02Typo, M02_DAUER } from "./motion/M02Typo";
import { R01NeuStoryboard, R01NEU_STORYBOARD_BILDER } from "./reels/r01neu/Storyboard";
import { R01NeuStoryboardSchluss, R01NEU_SCHLUSS_BILDER } from "./reels/r01neu/StoryboardSchluss";
import { R01Neu, R01NEU_DAUER } from "./reels/r01neu/Reel01Neu";
import { R01NeuStiltest, R01NEU_STILTEST_DAUER } from "./reels/r01neu/Stiltest";
import { SilvesterStiltest, SILVESTER_STILTEST_DAUER } from "./reels/silvester/Stiltest";
import { SilvesterStoryboardA, SilvesterStoryboardB, SilvesterStoryboardC, SILVESTER_BILDER } from "./reels/silvester/Storyboards";
import { SilvesterEditorial, SILVESTER_EDITORIAL_BILDER } from "./reels/silvester/StoryboardEditorial";
import { SilvesterStiltest2, STILTEST2_DAUER } from "./reels/silvester/Stiltest2";
import { SilvesterReel, SILVESTER_DAUER } from "./reels/silvester/Reel";
import { SilvesterCover } from "./reels/silvester/Cover";
import { R01NeuStoryboardPin, R01NEU_STORYBOARD_PIN_BILDER } from "./reels/r01neu/StoryboardPin";

export const Root: React.FC = () => (
  <>
    <Composition id="R04Freigabe" component={R04Freigabe} durationInFrames={4} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R04HookTest" component={R04Reel} durationInFrames={150} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R04Reel" component={R04Reel} durationInFrames={REEL04_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R04ReelV7" component={R04ReelV7} durationInFrames={REEL04_V7_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R04Stiltest" component={R04Stiltest} durationInFrames={STILTEST_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R04Storyboard" component={R04Storyboard} durationInFrames={9} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="M02Typo" component={M02Typo} durationInFrames={M02_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="M01Kartenflug" component={M01Kartenflug} durationInFrames={M01_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R01NeuStoryboardSchluss" component={R01NeuStoryboardSchluss} durationInFrames={R01NEU_SCHLUSS_BILDER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R01Neu" component={R01Neu} durationInFrames={R01NEU_DAUER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ stimme: true, effekte: true, aufsetzer: "4" as const }} />
    <Composition id="SilvesterStiltest" component={SilvesterStiltest} durationInFrames={SILVESTER_STILTEST_DAUER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ rahmen: false }} />
    <Composition id="R01NeuStiltest" component={R01NeuStiltest} durationInFrames={R01NEU_STILTEST_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="SilvesterCover" component={SilvesterCover} durationInFrames={1} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ grund: "rot" as const, ausschnitt: false }} />
    <Composition id="SilvesterReel" component={SilvesterReel} durationInFrames={SILVESTER_DAUER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ rahmen: false, stimme: true, effekte: true }} />
    <Composition id="SilvesterStiltest2" component={SilvesterStiltest2} durationInFrames={STILTEST2_DAUER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ rahmen: false }} />
    <Composition id="SilvesterEditorial" component={SilvesterEditorial} durationInFrames={SILVESTER_EDITORIAL_BILDER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ palette: "kalenderrot", rahmen: false }} />
    <Composition id="SilvesterStoryboardA" component={SilvesterStoryboardA} durationInFrames={SILVESTER_BILDER.A} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="SilvesterStoryboardB" component={SilvesterStoryboardB} durationInFrames={SILVESTER_BILDER.B} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="SilvesterStoryboardC" component={SilvesterStoryboardC} durationInFrames={SILVESTER_BILDER.C} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R01NeuStoryboardPin" component={R01NeuStoryboardPin} durationInFrames={R01NEU_STORYBOARD_PIN_BILDER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R01NeuStoryboard" component={R01NeuStoryboard} durationInFrames={R01NEU_STORYBOARD_BILDER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R05Storyboard" component={R05Storyboard} durationInFrames={8} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R05Stiltest" component={R05Stiltest} durationInFrames={STILTEST_R05_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R05Reel" component={R05Reel} durationInFrames={REEL05_DAUER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ musik: true, stimme: true, effekte: true }} />
    <Composition id="R05Showcase" component={R05Showcase} durationInFrames={SHOWCASE_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R05Solleva" component={R05Showcase2} durationInFrames={SHOW2_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R05Cover" component={R05Cover} durationInFrames={1} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ raster: false }} />
    <Composition id="Katalog" component={Katalog} durationInFrames={KATALOG_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
  </>
);
