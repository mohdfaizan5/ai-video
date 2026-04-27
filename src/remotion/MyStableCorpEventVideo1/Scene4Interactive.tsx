import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { myStableCorpBrandColors } from "./constants";

const sources = ["Incorporation", "Banking", "Payments", "Compliance"];

export const Scene4Interactive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = 24;
  const pulse = spring({
    frame: frame - Math.floor(frame / beat) * beat,
    fps,
    config: { damping: 14, stiffness: 180 },
    durationInFrames: 18,
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 70% 20%, #17254c 0%, #F2F2F0 52%, #FEFDFE 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 1150,
          borderRadius: 34,
          border: `1px solid ${myStableCorpBrandColors.text}`,
          backgroundColor: "rgba(9, 14, 30, 0.9)",
          padding: "42px 52px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          transform: `scale(${1 + pulse * 0.02})`,
          boxShadow: "0 30px 90px rgba(0,0,0,0.45)",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 58,
            lineHeight: 1.06,
            letterSpacing: -1.2,
            fontFamily: "CabinetGrotesk",
            fontWeight: 600,
            color: myStableCorpBrandColors.background,
          }}
        >
          One platform.
        </h2>
        <h2
          style={{
            margin: 0,
            fontSize: 58,
            lineHeight: 1.06,
            letterSpacing: -1.2,
            fontFamily: "CabinetGrotesk",
            fontWeight: 600,
            color: myStableCorpBrandColors.background,
          }}
        >
          Everything you need.
        </h2>

        {sources.map((source, index) => {
          const rowStart = 10 + index * beat;
          const rowIn = spring({
            frame: frame - rowStart,
            fps,
            config: { damping: 200 },
          });
          const checkIn = spring({
            frame: frame - (rowStart + 6),
            fps,
            config: { damping: 12, stiffness: 220 },
          });

          return (
            <div
              key={source}
              style={{
                height: 92,
                borderRadius: 20,
                border: `1px solid ${myStableCorpBrandColors.text}`,
                backgroundColor: "rgba(22, 34, 63, 0.84)",
                display: "flex",
                alignItems: "center",
                paddingLeft: 24,
                paddingRight: 28,
                gap: 20,
                opacity: rowIn,
                transform: `translateX(${(1 - rowIn) * 60}px) scale(${0.96 + rowIn * 0.04})`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  border: `2px solid ${myStableCorpBrandColors.primary}`,
                  backgroundColor: "rgba(12, 30, 22, 0.8)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: myStableCorpBrandColors.primary,
                  fontSize: 30,
                  fontWeight: 700,
                  transform: `scale(${0.2 + checkIn * 0.8})`,
                }}
              >
                {"\u2713"}
              </div>

              <span
                style={{
                  color: myStableCorpBrandColors.background,
                  fontSize: 42,
                  fontWeight: 500,
                  letterSpacing: -0.4,
                  fontFamily: "CabinetGrotesk",
                }}
              >
                {source}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
