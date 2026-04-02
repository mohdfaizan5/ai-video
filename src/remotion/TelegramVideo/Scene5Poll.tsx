import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile, Sequence } from "remotion";
import { TELEGRAM_COLORS } from "./constants";
import { CheckCircle } from "@phosphor-icons/react";

const pollOptions = [
  { label: "Interactive Videos", target: 97, color: TELEGRAM_COLORS.primary },
  { label: "More Transitions", target: 45, color: "#666" },
  { label: "Better Easing", target: 12, color: "#444" },
];

export const Scene5Poll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress1 = interpolate(frame, [10, 40], [0, pollOptions[0].target], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const progress2 = interpolate(frame, [15, 45], [0, pollOptions[1].target], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const progress3 = interpolate(frame, [20, 50], [0, pollOptions[2].target], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const progresses = [progress1, progress2, progress3];

  const checkScale = spring({
    frame: frame - 45,
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.bgLight,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Sequence from={10} layout="none">
        <Audio src={staticFile("fishing-rod-whoosh.mp3")} volume={0.8} />
      </Sequence>
      <Sequence from={15} layout="none">
        <Audio src={staticFile("fishing-rod-whoosh.mp3")} volume={0.5} />
      </Sequence>
      <Sequence from={20} layout="none">
        <Audio src={staticFile("fishing-rod-whoosh.mp3")} volume={0.3} />
      </Sequence>

      <Sequence from={45} layout="none">
        <Audio src={staticFile("notification-sound.mp3")} volume={0.6} />
      </Sequence>

      <div
        style={{
          width: "600px",
          backgroundColor: TELEGRAM_COLORS.bgDark,
          borderRadius: "20px",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <h2 style={{ margin: 0, fontSize: "40px", fontFamily: "'Inter Tight', sans-serif", fontWeight: 900, color: TELEGRAM_COLORS.bgLight, paddingBottom: "10px" }}>
          What feature next?
        </h2>

        {pollOptions.map((opt, i) => {
          const p = progresses[i];
          const isTop = i === 0;

          return (
            <div key={opt.label} style={{ position: "relative", height: "60px", backgroundColor: "#222", borderRadius: "10px", overflow: "hidden" }}>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: `${p}%`,
                  backgroundColor: opt.color,
                }}
              />
              <div style={{ position: "absolute", left: "20px", top: "12px", fontSize: "26px", fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, color: p > 20 ? (isTop ? TELEGRAM_COLORS.bgDark : TELEGRAM_COLORS.bgLight) : TELEGRAM_COLORS.bgLight, zIndex: 2, transition: "color 0.1s" }}>
                {opt.label}
              </div>
              <div style={{ position: "absolute", right: "20px", top: "12px", fontSize: "26px", fontFamily: "'Inter Tight', sans-serif", fontWeight: 900, color: p > (opt.target - 15) ? (isTop ? TELEGRAM_COLORS.bgDark : TELEGRAM_COLORS.bgLight) : TELEGRAM_COLORS.bgLight, zIndex: 2, transition: "color 0.1s" }}>
                {Math.floor(p)}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Checkmark pop in overlapping the top poll */}
      <div style={{ position: "absolute", top: "45%", right: "26%", transform: `scale(${checkScale})`, 
      zIndex: 10, 
      // color: "green", 
      // filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.5))"
       }}
       className="text-green-800"
       >
        <CheckCircle weight="fill" size={100} />
      </div>
    </AbsoluteFill>
  );
};
