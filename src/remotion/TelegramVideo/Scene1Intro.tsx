import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TELEGRAM_COLORS } from "./constants";
import { ChatsTeardrop } from "@phosphor-icons/react";

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: TELEGRAM_COLORS.primary, justifyContent: "center", alignItems: "center" }}>
      {frame < 30 ? (
        <div className="flex" style={{ transform: `scale(${scale})`, color: TELEGRAM_COLORS.bgLight }}>
          <ChatsTeardrop weight="duotone"    size={170} />
          <h1  style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: 100, marginTop: 20 }}>
            WhatsDown
          </h1>
        </div>
      ) : (
        <h1 style={{ color: TELEGRAM_COLORS.bgLight, fontSize: 100, fontFamily: "'Inter Tight', sans-serif", fontWeight: "400" }}>
          made
        </h1>
      )}
    </AbsoluteFill>
  );
};
