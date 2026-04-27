import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CONTENT_OSX_SCENE_FRAMES, myStableCorpBrandColors } from "./constants";
import { AnimatedText } from "../../components/AnimatedText";

const phrases = [
  { main: "The world changed.", sub: "" },
  { main: "But", sub: "business infrastructure didn't." },
];

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingIn = spring({
    frame: frame - 2,
    fps,
    config: { damping: 200 },
  });

  const phraseWindow = Math.max(
    12,
    Math.floor((CONTENT_OSX_SCENE_FRAMES.pain - 24) / phrases.length),
  );
  const phraseIndex = Math.min(
    phrases.length - 1,
    Math.floor(Math.max(0, frame - 16) / phraseWindow),
  );
  const phraseFrame = frame - 16 - phraseIndex * phraseWindow;

  const phraseIn = spring({
    frame: phraseFrame,
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const phraseOpacity = interpolate(phraseIn, [0, 0.2, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const phraseRotateX = interpolate(phraseIn, [0, 1], [-82, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const currentPhrase = phrases[phraseIndex];

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 1450,
          display: "flex",
          flexDirection: "column",
          backgroundColor: myStableCorpBrandColors.background,
          gap: 32,
          transform: `translateY(${(1 - headingIn) * 38}px) scale(${0.96 + headingIn * 0.04})`,
          opacity: headingIn,
        }}
      >
        <AnimatedText className={`text-center font-bold`} style={{
          color: myStableCorpBrandColors.text,
          fontFamily: 'CabinetGrotesk',
        }} size="lg" animateIn="wordByWord">
          {currentPhrase.main}
        </AnimatedText>
        {/* <h1 className="text-center"
          style={{
            margin: 0,
            fontSize: 120,
            lineHeight: 1.1,
            letterSpacing: -3,
            color: myStableCorpBrandColors.text,
            fontFamily: 'CabinetGrotesk',
            fontWeight: 700,
          }}
        >
          {currentPhrase.main}
        </h1> */}

        {currentPhrase.sub && (
          <h1 className="text-center"
            style={{
              margin: 0,
              fontSize: 100,
              lineHeight: 1.1,
              letterSpacing: -3,
              color: myStableCorpBrandColors.text,
              fontFamily: 'CabinetGrotesk',
              fontWeight: 700,
              transform: `rotateX(${phraseRotateX}deg) translateY(${(1 - phraseIn) * 24}px)`,
              opacity: phraseOpacity,
              transformOrigin: "center bottom",
            }}
          >
            {currentPhrase.sub}
          </h1>
        )}
        <div className="size-200  rounded-full blur-[220px] absolute -bottom-240 left-80 mx-auto" style={{ backgroundColor: myStableCorpBrandColors.primary }}></div>
      </div>

    </AbsoluteFill>
  );
};
