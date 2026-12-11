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
import { R01NeuStoryboardPin, R01NEU_STORYBOARD_PIN_BILDER } from "./reels/r01neu/StoryboardPin";
import { R02Reel, R02_DAUER } from "./reels/r02/Reel02";
import { R02Stiltest, R02_STILTEST_DAUER } from "./reels/r02/Stiltest";
import { R02Farbprobe, R02Storyboard, R02_FARBPROBE_BILDER, R02_STORYBOARD_BILDER } from "./reels/r02/Storyboard";

export const Root: React.FC = () => (
  <>
    <Composition id="R02Reel" component={R02Reel} durationInFrames={R02_DAUER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ stimme: true, effekte: true }} />
    <Composition id="R02Stiltest" component={R02Stiltest} durationInFrames={R02_STILTEST_DAUER} fps={FPS} width={BREITE} height={HOEHE} defaultProps={{ stimme: true, effekte: true }} />
    <Composition id="R02Farbprobe" component={R02Farbprobe} durationInFrames={R02_FARBPROBE_BILDER} fps={FPS} width={BREITE} height={HOEHE} />
    <Composition id="R02Storyboard" component={R02Storyboard} durationInFrames={R02_STORYBOARD_BILDER} fps={FPS} width={BREITE} height={HOEHE} />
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
    <Composition id="R01NeuStiltest" component={R01NeuStiltest} durationInFrames={R01NEU_STILTEST_DAUER} fps={FPS} width={BREITE} height={HOEHE} />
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
