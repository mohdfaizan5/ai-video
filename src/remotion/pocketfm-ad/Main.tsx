import React from "react";
import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { Scene1Map } from "./Scene1Map";
import { Scene2Logo } from "./Scene2Logo";
import { Scene3Creators } from "./Scene3Creators";
import { Scene4Listeners } from "./Scene4Listeners";
import { Scene5Outro } from "./Scene5Outro";
import { FinalOutro } from "./outro";

export const PocketFMAd: React.FC<{ fontFamily?: "Manrope" | "Inter Tight" }> = ({ fontFamily = "Manrope" }) => {
  return (
    <AbsoluteFill style={{ fontFamily: `"${fontFamily}", sans-serif` }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,100..900;1,100..900&family=Manrope:wght@200..800&display=swap');
      `}</style>
      <Audio src={staticFile("yourstory.mp3")} />

      
      <Series>
        {/* 0-8s: Glowing map -> 240 frames */}
        <Series.Sequence durationInFrames={220}>
          <Scene1Map />
        </Series.Sequence>

        {/* 8-10s: Pocket FM logo appears -> 60 frames */}
        <Series.Sequence durationInFrames={60}>
          <Scene2Logo />
        </Series.Sequence>

        {/* 10-26.4s: Intro Studio -> Ramesh -> Priya -> Irfan -> 492 frames */}
        <Series.Sequence durationInFrames={492}>
          <Scene3Creators />
        </Series.Sequence>

        {/* 26.4-36s: Ear icons -> 100M Crowd -> 308 frames */}
        <Series.Sequence durationInFrames={308}>
          <Scene4Listeners />
        </Series.Sequence>

        {/* 36s-40s: Your Story Your Stage -> 120 frames */}
        {/* <Series.Sequence durationInFrames={120}>
          <Scene5Outro />
        </Series.Sequence> */}

        {/* 40s onwards: Logo & CTA -> Let it run until song ends */}
        <Series.Sequence durationInFrames={800}>
          <FinalOutro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};


