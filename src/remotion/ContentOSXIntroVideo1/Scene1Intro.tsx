import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CONTENT_OSX_COLORS, CONTENT_OSX_SCENE_FRAMES } from "./constants";

const blockers = ["No Hooks.", "No Threads.", "No Time."];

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
    Math.floor((CONTENT_OSX_SCENE_FRAMES.pain - 24) / blockers.length),
  );
  const phraseIndex = Math.min(
    blockers.length - 1,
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
  const cursorOpacity = frame % 14 < 7 ? 1 : 0;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 20% 20%, #111a35 0%, #060913 52%, #03040b 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 58%)",
        }}
      />

      <div
        style={{
          width: 1450,
          display: "flex",
          flexDirection: "column",
          gap: 32,
          transform: `translateY(${(1 - headingIn) * 38}px) scale(${0.96 + headingIn * 0.04})`,
          opacity: headingIn,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 96,
            lineHeight: 1,
            letterSpacing: -2,
            color: CONTENT_OSX_COLORS.text,
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 600,
          }}
        >
          Staring at a blank timeline?
        </h1>

        <div
          style={{
            height: 160,
            borderRadius: 28,
            border: `1px solid ${CONTENT_OSX_COLORS.slate}`,
            backgroundColor: "rgba(8, 12, 24, 0.82)",
            display: "flex",
            alignItems: "center",
            paddingLeft: 40,
            paddingRight: 40,
            gap: 26,
            perspective: 1000,
          }}
        >
          <span
            style={{
              color: CONTENT_OSX_COLORS.muted,
              fontSize: 36,
              fontWeight: 700,
              fontFamily: "'Inter Tight', sans-serif",
            }}
          >
            X
          </span>

          <span
            style={{
              color: CONTENT_OSX_COLORS.text,
              fontSize: 68,
              letterSpacing: -1,
              fontWeight: 600,
              fontFamily: "'Inter Tight', sans-serif",
              transform: `rotateX(${phraseRotateX}deg) translateY(${(1 - phraseIn) * 24}px)`,
              opacity: phraseOpacity,
              transformOrigin: "center bottom",
            }}
          >
            {blockers[phraseIndex]}
          </span>

          <span
            style={{
              width: 13,
              height: 58,
              borderRadius: 8,
              backgroundColor: CONTENT_OSX_COLORS.accent,
              opacity: cursorOpacity,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
