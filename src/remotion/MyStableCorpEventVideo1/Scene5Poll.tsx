import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { myStableCorpBrandColors } from "./constants";

export const Scene5Poll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: myStableCorpBrandColors.primary,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          transform: `translateY(${(1 - enter) * 40}px) scale(${0.92 + enter * 0.08})`,
          opacity: enter,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 100,
            fontWeight: 700,
            letterSpacing: -3,
            color: myStableCorpBrandColors.background,
            fontFamily: 'CabinetGrotesk', 
            textAlign: "center",
          }}
        >
          Welcome to the
        </h1>
        <h1
          style={{
            margin: 0,
            fontSize: 100,
            fontWeight: 700,
            letterSpacing: -3,
            color: myStableCorpBrandColors.background,
            fontFamily: 'CabinetGrotesk', 
            textAlign: "center",
          }}
        >
          stablecoin economy.
        </h1>
      </div>
    </AbsoluteFill>
  );
};
