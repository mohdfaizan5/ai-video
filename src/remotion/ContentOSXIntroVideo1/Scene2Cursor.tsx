import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CONTENT_OSX_COLORS } from "./constants";

export const Scene2Cursor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stopSpring = spring({
    frame: frame - 2,
    fps,
    config: { damping: 9, stiffness: 230, mass: 0.9 },
  });
  const subtitleIn = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
  });

  const flashOpacity = interpolate(frame, [0, 2, 8], [1, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#010205",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundColor: "#ffffff",
          opacity: flashOpacity,
        }}
      />

      <h1
        style={{
          margin: 0,
          fontSize: 280,
          fontWeight: 800,
          letterSpacing: -10,
          color: CONTENT_OSX_COLORS.text,
          fontFamily: "'Inter Tight', sans-serif",
          transform: `scale(${0.2 + stopSpring * 0.95})`,
          textShadow: "0 16px 48px rgba(0, 0, 0, 0.5)",
        }}
      >
        STOP
      </h1>

      <p
        style={{
          marginTop: 20,
          marginBottom: 0,
          fontSize: 74,
          letterSpacing: -1,
          fontWeight: 500,
          color: CONTENT_OSX_COLORS.accentSoft,
          fontFamily: "'Inter Tight', sans-serif",
          opacity: subtitleIn,
          transform: `translateY(${(1 - subtitleIn) * 34}px)`,
        }}
      >
        Stop typing.
      </p>
    </AbsoluteFill>
  );
};