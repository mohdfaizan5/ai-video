import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CONTENT_OSX_COLORS } from "./constants";

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lockupIn = spring({
    frame: frame - 3,
    fps,
    config: { damping: 200 },
  });
  const taglineIn = spring({
    frame: frame - 12,
    fps,
    config: { damping: 200 },
  });

  const logoClip = interpolate(frame, [0, 24], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 30% 10%, #152447 0%, #091126 52%, #03050d 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          transform: `translateY(${(1 - lockupIn) * 34}px) scale(${0.94 + lockupIn * 0.06})`,
          opacity: lockupIn,
        }}
      >
        <div
          style={{
            overflow: "hidden",
            clipPath: `inset(0 ${logoClip}% 0 0)`,
            paddingRight: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Img
              src={staticFile("contentosx logo1.svg")}
              style={{ width: 92, height: 92 }}
            />
            <h1
              style={{
                margin: 0,
                color: CONTENT_OSX_COLORS.text,
                fontSize: 110,
                letterSpacing: -2.4,
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 600,
              }}
            >
              Content OSX.
            </h1>
          </div>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: 64,
            color: CONTENT_OSX_COLORS.accentSoft,
            letterSpacing: -1.2,
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 500,
            transform: `translateY(${(1 - taglineIn) * 22}px)`,
            opacity: taglineIn,
          }}
        >
          Ship faster.
        </p>
      </div>
    </AbsoluteFill>
  );
};
