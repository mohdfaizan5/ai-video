import React from "react";
import { AbsoluteFill } from "remotion";
import { TELEGRAM_COLORS } from "./constants";
import { AnimatedList } from "../../components/magicui/animated-list";

export const Scene4Interactive: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.bgDark,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          color: TELEGRAM_COLORS.primary,
          fontSize: "80px",
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 900,
          marginBottom: "40px",
        }}
      >
        Smart Bots
      </h1>
      <div style={{ width: "400px" }}>
        <AnimatedList delayFrames={10}>
          {[1, 2, 3].map((b) => (
            <div
              key={b}
              style={{
                width: "100%",
                padding: "20px 40px",
                backgroundColor: TELEGRAM_COLORS.bgLight,
                color: TELEGRAM_COLORS.bgDark,
                fontSize: "40px",
                borderRadius: "20px",
                textAlign: "center",
                fontFamily: "'Inter Tight', sans-serif",
              }}
            >
              /start_bot_{b}
            </div>
          ))}
        </AnimatedList>
      </div>
    </AbsoluteFill>
  );
};
