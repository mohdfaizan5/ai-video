import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { myStableCorpBrandColors } from "./constants";

const offchainItems = [
  "Banks reject you",
  "Compliance is a maze",
  "Your money is stuck",
];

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

  const showOffchain = frame > 40;
  const offIn = spring({
    frame: frame - 50,
    fps,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: myStableCorpBrandColors.primary,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundColor: myStableCorpBrandColors.text,
          opacity: flashOpacity,
        }}
      />

      {showOffchain ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            opacity: offIn,
            transform: `translateY(${(1 - offIn) * 40}px)`,
          }}
        >
          {offchainItems.map((item, i) => (
            <h1
              key={i}
              style={{
                margin: 0,
                fontSize: 80,
                fontWeight: 700,
                letterSpacing: -2,
                color: myStableCorpBrandColors.background,
                fontFamily: "CabinetGrotesk",
              }}
            >
              {item}
            </h1>
          ))}
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 200,
              fontWeight: 800,
              letterSpacing: -10,
              color: myStableCorpBrandColors.background,
              fontFamily: "CabinetGrotesk",
              transform: `scale(${0.2 + stopSpring * 0.95})`,
              textShadow: "0 16px 48px rgba(0, 0, 0, 0.5)",
            }}
          >
            ONCHAIN
          </h1>
          <p
            style={{
              marginTop: 20,
              marginBottom: 0,
              fontSize: 74,
              letterSpacing: -1,
              fontWeight: 500,
              color: myStableCorpBrandColors.card,
              fontFamily: "CabinetGrotesk",
              opacity: subtitleIn,
              transform: `translateY(${(1 - subtitleIn) * 34}px)`,
            }}
          >
            Today, founders earn {"\u2014"}
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};
