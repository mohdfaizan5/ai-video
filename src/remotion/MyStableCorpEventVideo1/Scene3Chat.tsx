import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { myStableCorpBrandColors } from "./constants";

const features = [
  "Incorporate in 48 hours.",
  "Open a real global bank account.",
  "Invoice in stablecoins or fiat.",
  "Stay compliant \u2014 automatically.",
];

export const Scene3Chat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelIn = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill
      style={{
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
          transform: `translateY(${(1 - panelIn) * 56}px) scale(${0.94 + panelIn * 0.06})`,
          opacity: panelIn,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 90,
            fontWeight: 700,
            letterSpacing: -2,
            color: myStableCorpBrandColors.text,
            fontFamily: "CabinetGrotesk",
            textAlign: "center",
          }}
        >
          StableCorp fixes that.
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            marginTop: 32,
          }}
        >
          {features.map((feature, index) => {
            const rowIn = spring({
              frame: frame - 20 - index * 16,
              fps,
              config: { damping: 200 },
            });

            return (
              <div
                key={feature}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  transform: `translateX(${(1 - rowIn) * 60}px) scale(${0.96 + rowIn * 0.04})`,
                  opacity: rowIn,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: myStableCorpBrandColors.primary,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: myStableCorpBrandColors.card,
                    fontSize: 24,
                    fontWeight: 700,
                    fontFamily: "CabinetGrotesk",
                  }}
                >
                  {index + 1}
                </div>
                <span
                  style={{
                    fontSize: 48,
                    fontWeight: 600,
                    letterSpacing: -1,
                    color: myStableCorpBrandColors.text,
                    fontFamily: "CabinetGrotesk",
                  }}
                >
                  {feature}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
