import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Img, staticFile } from "remotion";
import { TELEGRAM_COLORS } from "./constants";
import { DotPattern } from "../../components/magicui/dot-pattern";
import { ScrollVelocityContainer, ScrollVelocityRow } from "../../components/magicui/scroll-based-velocity";
import { TextAnimate } from "../../components/magicui/text-animate";

export const Scene6Kinetic: React.FC = () => {
  const frame = useCurrentFrame();

  // Rapid Cuts: Chat -> Call -> All -> All in one (Every 0.5s = 15 frames)
  const cutIndex = Math.floor(frame / 15);
  const words = ["Chat", "Call", "Fun", "All in one"];
  const word = words[Math.min(cutIndex, words.length - 1)];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.bgDark,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <DotPattern
        width={32}
        height={32}
        cx={2}
        cy={2}
        cr={2}
        className="fill-white/10"
      />
      <h1
        style={{
          fontSize: word === "All in one" ? "90px" : "110px",
          color: TELEGRAM_COLORS.bgLight,
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          letterSpacing: "-2px",
          zIndex: 10,
        }}
      >
        {word}
      </h1>
    </AbsoluteFill>
  );
};

export const SceneVelocity: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div className="relative flex w-full flex-col  items-center justify-center overflow-hidden">
        <ScrollVelocityContainer className="font-bold tracking-[-0.02em]">
          <ScrollVelocityRow baseVelocity={10} direction={1} className="-mb-8">
            <span style={{ fontSize: "90px", paddingRight: "40px", color: TELEGRAM_COLORS.bgDark, fontFamily: "'Inter Tight', sans-serif" }}>FAST · INTERACTIVE · SEAMLESS · ENGAGING · FAST · INTERACTIVE · SEAMLESS · ENGAGING · </span>
          </ScrollVelocityRow>
          <ScrollVelocityRow baseVelocity={10} direction={-1} className="-mb-8">
            <span style={{ fontSize: "90px", paddingRight: "40px", color: TELEGRAM_COLORS.bgLight, fontFamily: "'Inter Tight', sans-serif" }}>MODERN DESIGN · BETTER CONVERSION · KINETIC · MODERN DESIGN · BETTER CONVERSION · KINETIC · </span>
          </ScrollVelocityRow>
          <ScrollVelocityRow baseVelocity={10} direction={1} className="-mb-8">
            <span style={{ fontSize: "90px", paddingRight: "40px", color: TELEGRAM_COLORS.bgDark, fontFamily: "'Inter Tight', sans-serif" }}>FAST · INTERACTIVE · SEAMLESS · ENGAGING · FAST · INTERACTIVE · SEAMLESS · ENGAGING · </span>
          </ScrollVelocityRow>
          <ScrollVelocityRow baseVelocity={10} direction={-1}>
            <span style={{ fontSize: "90px", paddingRight: "40px", color: TELEGRAM_COLORS.bgLight, fontFamily: "'Inter Tight', sans-serif" }}>MODERN DESIGN · BETTER CONVERSION · KINETIC · MODERN DESIGN · BETTER CONVERSION · KINETIC · </span>
          </ScrollVelocityRow>
        </ScrollVelocityContainer>
      </div>
    </AbsoluteFill>
  );
};

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const translateY = interpolate(frame, [0, 20], [50, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.bgDark,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Inter Tight', sans-serif"
      }}
    >
      {frame < 50 ? (
        <div className="flex" style={{ transform: ``, color: TELEGRAM_COLORS.bgLight }}>
          {/* <ChatsTeardrop weight="duotone" size={170} /> */}
          <TextAnimate animation="blurIn" delay={10} as="h1" className="text-6xl">
            AI Ad Making Hackathon
          </TextAnimate>
          {/* <h1 style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: 80, marginTop: 20 }}>
            AI Ad Making Hackathon
          </h1> */}
        </div>
      ) : (
        <div
          style={{
            transform: `translateY(${translateY}px)`,
            opacity,
            display: "flex",
            alignItems: "center",
            gap: "30px",
            zIndex: 10
          }}
        >
          
          <span style={{ fontSize: "90px", fontWeight: 400, color: TELEGRAM_COLORS.bgLight }}>made by</span>
          <Img
            src={staticFile("faizan.jpg")}
            style={{ width: "120px", height: "120px", borderRadius: "30px", objectFit: "cover" }}
          />
          <span style={{ fontSize: "90px", fontWeight: 400, color: TELEGRAM_COLORS.bgLight }}>Faizan</span>
        </div>
      )}
      <DotPattern
        width={32}
        height={32}
        cx={2}
        cy={2}
        cr={2}
        className="fill-white/5"
      />

    </AbsoluteFill>
  );
};
