import React from "react";
import { LightLeak } from "@remotion/light-leaks";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Scene1Intro } from "./Scene1Intro";
import { Scene2Cursor } from "./Scene2Cursor";
import { Scene3Chat } from "./Scene3Chat";
import { Scene4Interactive } from "./Scene4Interactive";
import { Scene5Poll } from "./Scene5Poll";
import { Scene8Outro } from "./Scene6&7";
import { CONTENT_OSX_COLORS, CONTENT_OSX_SCENE_FRAMES } from "./constants";

const LIGHT_LEAK_DURATION_IN_FRAMES = 18;

export const ContentOSXIntroVideo1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: CONTENT_OSX_COLORS.ink }}>
      <Audio src={staticFile("bg-music.mp3")} volume={0.14} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.pain}>
          <Scene1Intro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={2} hueShift={8} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.shift}>
          <Scene2Cursor />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={5} hueShift={28} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.ingestion}>
          <Scene3Chat />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={1} hueShift={180} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.brain}>
          <Scene4Interactive />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={7} hueShift={215} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.output}>
          <Scene5Poll />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={LIGHT_LEAK_DURATION_IN_FRAMES}>
          <LightLeak seed={3} hueShift={250} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={CONTENT_OSX_SCENE_FRAMES.outro}>
          <Scene8Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

