import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TELEGRAM_COLORS } from "./constants";

export const CursorLeader: React.FC<{
  text: React.ReactNode;
  fontSize?: number;
}> = ({ text, fontSize = 120 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // The cursor will animate from 0% (left) to 100% (right) of the container.
  // Using typical spring for the typing effect feels "snappy".
  const progress = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 60, mass: 1.5 },
  });

  const widthPercent = interpolate(progress, [0, 1], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        fontSize,
        fontFamily: "sans-serif",
        fontWeight: "bold",
        color: "#000",
      }}
    >
      {/* Hidden baseline text to define size */}
      <span style={{ opacity: 0 }}>{text}</span>

      {/* The revealed text */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${widthPercent}%`,
          overflow: "hidden",
          whiteSpace: "nowrap",
          color: "#000",
        }}
      >
        {text}
      </div>

      {/* The Blue Cursor */}
      <div
        style={{
          position: "absolute",
          top: "-5%", // slight overhang
          left: `${widthPercent}%`,
          width: "6px",
          height: "110%",
          backgroundColor: TELEGRAM_COLORS.primary,
          borderRadius: "3px",
          transform: "translateX(-50%)", // perfectly center it
        }}
      />
    </div>
  );
};
