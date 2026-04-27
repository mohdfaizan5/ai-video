import React from "react";
import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { Scene1Intro } from "./Scene1Intro";
import { Scene2Reach } from "./Scene2Reach";
import { Scene3Creators } from "./Scene3Creators";
import { Scene4Tool } from "./Scene4Tool";
import { Scene5Validation } from "./Scene5Validation";
import { Scene6Thrive } from "./Scene6Thrive";
import { Scene7Outro } from "./Scene7Outro";

export const PocketFMAd2: React.FC = () => {
  return (
    <AbsoluteFill>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
      `}</style>
      {/* 21 seconds audio track (VO + BG) -> Name it 'pocketfm-ad2-vo.mp3' */}
      <Audio src={staticFile("pocketfm-ad2-vo.mp3")} volume={1} />

      <Series>
        {/* Scene 1: The Hook (0-3s) -> 90 frames */}
        <Series.Sequence durationInFrames={90}>
          <Scene1Intro />
        </Series.Sequence>

        {/* Scene 2: The Reach (3-6s) -> 90 frames */}
        <Series.Sequence durationInFrames={90}>
          <Scene2Reach />
        </Series.Sequence>

        {/* Scene 3: The Creators (6-9s) -> 90 frames */}
        <Series.Sequence durationInFrames={90}>
          <Scene3Creators />
        </Series.Sequence>

        {/* Scene 4: The Tool (9-13s) -> 120 frames */}
        <Series.Sequence durationInFrames={120}>
          <Scene4Tool />
        </Series.Sequence>

        {/* Scene 5: Validation (13-15s) -> 60 frames */}
        <Series.Sequence durationInFrames={60}>
          <Scene5Validation />
        </Series.Sequence>

        {/* Scene 6: The Thrive (15-18s) -> 90 frames */}
        <Series.Sequence durationInFrames={90}>
          <Scene6Thrive />
        </Series.Sequence>

        {/* Scene 7: Outro (18-21s) -> 90 frames */}
        <Series.Sequence durationInFrames={90}>

          <Scene7Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};


