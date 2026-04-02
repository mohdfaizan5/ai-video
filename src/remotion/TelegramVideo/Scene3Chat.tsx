import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, Sequence, Audio, staticFile } from "remotion";
import { TELEGRAM_COLORS } from "./constants";

export const ChatBubble: React.FC<{
  side: "left" | "right";
  text: React.ReactNode;
  delay: number;
  quote?: string;
}> = ({ side, text, delay, quote }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 120 }, // bouncy overshoot
  });

  const isRight = side === "right";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isRight ? "flex-end" : "flex-start",
        marginBottom: "20px",
        transform: `scale(${entrance}) translateY(${(1 - entrance) * 50}px)`,
        transformOrigin: isRight ? "bottom right" : "bottom left",
      }}
    >
      <div
        style={{
          backgroundColor: isRight ? TELEGRAM_COLORS.primary : TELEGRAM_COLORS.white,
          padding: "20px 30px",
          borderRadius: "30px",
          borderBottomRightRadius: isRight ? "0" : "30px",
          borderBottomLeftRadius: isRight ? "30px" : "0",
          boxShadow: isRight ? "none" : "0 10px 30px rgba(0,0,0,0.05)",
          maxWidth: "400px",
        }}
      >
        {quote && (
          <div
            style={{
              paddingLeft: "15px",
              borderLeft: `4px solid ${TELEGRAM_COLORS.bgDark}`,
              marginBottom: "10px",
              fontSize: "24px",
              color: isRight ? "#fff" : "#666",
            }}
          >
            {quote}
          </div>
        )}
        <p style={{ margin: 0, fontSize: "36px", color: isRight ? "#fff" : "#000", fontFamily: "'Inter Tight', sans-serif" }}>
          {text}
        </p>
      </div>
    </div>
  );
};

export const Scene3Chat: React.FC = () => {
  const messages = [
    { text: "Hey ☕️", side: "left" as const, delay: 0 },
    { text: "Hey!", side: "right" as const, delay: 5 },
    { text: "Coffee sounds great, let's meet at 2.", side: "right" as const, delay: 10, quote: "Hey ☕️" },
    { text: "💖", side: "left" as const, delay: 15, },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.bgLight,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {messages.map((m, i) => (
        <Sequence key={`audio-${i}`} from={Math.max(0, m.delay)} layout="none">
          <Audio src={staticFile("notification-sound.mp3")} volume={0.5} />
        </Sequence>
      ))}
      <div style={{ width: "800px", display: "flex", flexDirection: "column", gap: "20px" }}>
        {messages.map((m, i) => (
          <ChatBubble
            key={`bubble-${i}`}
            side={m.side}
            text={m.text}
            delay={m.delay}
            quote={m.quote}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
