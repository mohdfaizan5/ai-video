import React from "react";
import { AbsoluteFill } from "remotion";
import { TELEGRAM_COLORS } from "./constants";
import { TypingAnimation } from "../../components/magicui/typing-animation";

export const Scene2Cursor: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.bgDark,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          color: TELEGRAM_COLORS.bgLight,
          fontSize: 90,
        }}
      >
        <span style={{ color: TELEGRAM_COLORS.primary }}>chat with </span>
        <TypingAnimation
          words={["friends", "family", "anyone","colleagues", ]}
          typeSpeed={50}
          deleteSpeed={50}
          pauseDelay={300}
          loop
        />
      </h1>
    </AbsoluteFill>
  );
};