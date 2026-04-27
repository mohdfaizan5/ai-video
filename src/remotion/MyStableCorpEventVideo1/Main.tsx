import React from "react";
import { LightLeak } from "@remotion/light-leaks";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { FontLoader } from "./FontLoader";
import { Scene1Intro } from "./Scene1Intro";
import { Scene2Cursor } from "./Scene2Cursor";
import { Scene3Chat } from "./Scene3Chat";
import { Scene4Interactive } from "./Scene4Interactive";
import { Scene5Poll } from "./Scene5Poll";
import { Scene8Outro } from "./Scene6&7";
import { CONTENT_OSX_SCENE_FRAMES, myStableCorpBrandColors } from "./constants";

const LIGHT_LEAK_DURATION_IN_FRAMES = 18;

export const MyStableCorpEventVideo1: React.FC = () => {
  return (
    <FontLoader>
      <AbsoluteFill style={
        { backgroundColor: myStableCorpBrandColors.background }
      }>
        <Audio src={staticFile("bg-music.mp3")} volume={0.14} />
        <TransitionSeries>
          <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.pain}>
            <Scene1Intro />
          </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak  seed={2} hueShift={165} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.shift}>
          <Scene2Cursor />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak  seed={51} hueShift={165} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.ingestion}>
          <Scene3Chat />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={21} hueShift={165} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.brain}>
          <Scene4Interactive />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={7} hueShift={165} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.output}>
          <Scene5Poll />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={35} hueShift={165} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.outro}>
          <Scene8Outro />
        </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
    </FontLoader>
  );
};

