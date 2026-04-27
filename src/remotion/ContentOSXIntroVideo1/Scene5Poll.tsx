import React from "react";
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CONTENT_OSX_COLORS } from "./constants";

const drafts = [
  "Founder POV",
  "Launch teaser",
  "Doc snippet",
  "Pricing answer",
  "Customer quote",
  "Thread opener",
  "Mini case study",
  "CTA variant",
];

export const Scene5Poll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 200 },
  });
  const exit = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 18,
    delay: durationInFrames - 18,
  });

  const presence = Math.max(0, enter - exit);

  const cardsVisible = Math.floor(
    interpolate(frame, [12, 96], [0, drafts.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const blueShift = interpolate(frame, [0, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sceneBackground = interpolateColors(blueShift, [0, 1], ["#141a2c", "#0f4eb8"]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${sceneBackground} 0%, #091228 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 1420,
          transform: `scale(${0.9 + presence * 0.1})`,
          opacity: 0.2 + presence * 0.8,
        }}
      >
        <h2
          style={{
            margin: 0,
            marginBottom: 20,
            color: CONTENT_OSX_COLORS.text,
            fontSize: 60,
            fontWeight: 600,
            letterSpacing: -1.3,
            fontFamily: "'Inter Tight', sans-serif",
          }}
        >
          And build your entire X operating system.
        </h2>

        <div
          style={{
            borderRadius: 30,
            border: "1px solid rgba(255,255,255,0.15)",
            backgroundColor: "rgba(8, 12, 24, 0.45)",
            padding: 24,
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 16,
            boxShadow: "0 26px 80px rgba(0, 0, 0, 0.4)",
          }}
        >
          {drafts.map((draft, index) => {
            const cardIn = spring({
              frame: frame - 12 - index * 8,
              fps,
              config: { damping: 14, stiffness: 190 },
            });

            const filled = index < cardsVisible;

            return (
              <div
                key={draft}
                style={{
                  height: 140,
                  borderRadius: 18,
                  border: "1px solid rgba(255,255,255,0.12)",
                  backgroundColor: filled ? CONTENT_OSX_COLORS.accent : "rgba(151, 163, 190, 0.26)",
                  color: filled ? CONTENT_OSX_COLORS.text : "rgba(229, 235, 255, 0.75)",
                  transform: `scale(${0.84 + cardIn * 0.16})`,
                  opacity: 0.35 + cardIn * 0.65,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "16px 16px 14px",
                }}
              >
                <span
                  style={{
                    fontSize: 20,
                    fontWeight: 600,
                    fontFamily: "'Inter Tight', sans-serif",
                    letterSpacing: -0.1,
                  }}
                >
                  Draft {index + 1}
                </span>
                <span
                  style={{
                    fontSize: 28,
                    lineHeight: 1.06,
                    fontWeight: 500,
                    letterSpacing: -0.7,
                    fontFamily: "'Inter Tight', sans-serif",
                  }}
                >
                  {draft}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
