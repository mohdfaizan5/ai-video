import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img, staticFile
} from "remotion";
import { myStableCorpBrandColors } from "./constants";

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

  return (
    <AbsoluteFill
      style={{
        backgroundColor: myStableCorpBrandColors.background,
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
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <Img
            src={staticFile("company/mystablecorp/stablecorp-primary.svg")}
            style={{
              width: 120,
              height: 120,
            }}
          />
          <h1
            style={{
              margin: 0,
              color: myStableCorpBrandColors.primary,
              fontSize: 120,
              letterSpacing: -3,
              fontFamily: 'CabinetGrotesk',
              fontWeight: 700,
            }}
          >
            StableCorp
          </h1>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: 48,
            color: myStableCorpBrandColors.text,
            letterSpacing: -1,
            fontFamily: 'CabinetGrotesk',
            fontWeight: 500,
            transform: `translateY(${(1 - taglineIn) * 22}px)`,
            opacity: taglineIn,
          }}
        >
          stablecorp.com
        </p>
      </div>
    </AbsoluteFill>
  );
};
