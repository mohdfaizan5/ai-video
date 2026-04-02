import React from "react";
import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { Scene1Intro } from "./Scene1Intro";
import { Scene2Cursor } from "./Scene2Cursor";
import { Scene3Chat } from "./Scene3Chat";
import { Scene4Interactive } from "./Scene4Interactive";
import { Scene5Poll } from "./Scene5Poll";
import { Scene6Kinetic, SceneVelocity, Scene8Outro } from "./Scene6&7";
import { Scene7Zoom } from "./Scene7Zoom";

export const TelegramVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile("bg-music.mp3")} />
      <Series>
        {/* Intro (0:00 - 0:02) -> 2 seconds * 30 fps = 60 frames */}
        <Series.Sequence durationInFrames={50}>
          <Scene1Intro />
        </Series.Sequence>

        {/* Cursor Reveal (0:02 - 0:04) -> 60 frames */}
        <Series.Sequence durationInFrames={70}>
          <Scene2Cursor />
        </Series.Sequence>

        {/* Chat Bubbles (0:04 - 0:05.5) -> ~45 frames */}
        <Series.Sequence durationInFrames={45}>
          <Scene3Chat />
        </Series.Sequence>
        
        {/* Interactive UI (reduced half length) -> 90 frames */}
        <Series.Sequence durationInFrames={40}>
          <Scene4Interactive />
        </Series.Sequence>

        {/* Poll (0:11.5 - 0:15.5) -> 120 frames */}
        <Series.Sequence durationInFrames={68}>
          <Scene5Poll />
        </Series.Sequence>

        {/* Kinetic Cut Chaos (0:15.5 - 0:19.5) -> 120 frames */}
        <Series.Sequence durationInFrames={80}>
          <Scene6Kinetic />
        </Series.Sequence>

        {/* Zoom Call Scene -> 100 frames */}
        <Series.Sequence durationInFrames={100}>
          <Scene7Zoom />
        </Series.Sequence>

        {/* Velocity Scroll -> 60 frames */}
        <Series.Sequence durationInFrames={80}>
          <SceneVelocity />
        </Series.Sequence>

        {/* Outro - Keep video until audio ends (approx end of ~45s track) */}
        <Series.Sequence durationInFrames={780}>
          <Scene8Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

