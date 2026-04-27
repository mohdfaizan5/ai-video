import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Img, staticFile } from "remotion";
import { DotPattern } from "../../components/magicui/dot-pattern";
import { ScrollVelocityContainer, ScrollVelocityRow } from "../../components/magicui/scroll-based-velocity";
import { TextAnimate } from "../../components/magicui/text-animate";
import { POCKETFM_COLORS } from "./constants";


export const FinalOutro: React.FC = () => {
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
        backgroundColor: POCKETFM_COLORS.bgDark,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Inter Tight', sans-serif"
      }}
    >
      {frame < 50 ? (
        <div className="flex" style={{ transform: ``, color: POCKETFM_COLORS.bgLight }}>
          {/* <ChatsTeardrop weight="duotone" size={170} /> */}
          <TextAnimate animation="blurIn" delay={10} as="h1" className="text-6xl">
            Your Story | Your Stage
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
          
          <span style={{ fontSize: "90px", fontWeight: 400, color: POCKETFM_COLORS.bgLight }}>made by</span>
          <Img
            src={staticFile("faizan.jpg")}
            style={{ width: "120px", height: "120px", borderRadius: "30px", objectFit: "cover" }}
          />
          <span style={{ fontSize: "90px", fontWeight: 400, color: POCKETFM_COLORS.bgLight }}>Faizan</span>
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