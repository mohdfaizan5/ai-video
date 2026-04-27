import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";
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
    <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgLight, justifyContent: "center", alignItems: "center" }}>
      {frame < 30 ? (
        <div className="flex items-center" style={{ transform: `scale(${scale})`, color: POCKETFM_COLORS.bgLight }}>
          {/* <AbsoluteFill> */}
            <Img className="size-52" src={staticFile("PocketFM.png")} />
          {/* </AbsoluteFill> */}
          {/* <h1 style={{color:POCKETFM_COLORS.bgDark, fontFamily: "'Geist', sans-serif", fontWeight: 500, fontSize: 100, marginTop: 20 }}>
            PocketFM
          </h1> */}
        </div>
      ) : (
        <h1 style={{ color: POCKETFM_COLORS.bgDark, fontSize: 100, fontFamily: "'Geist', sans-serif", fontWeight: "400" }}>
          made
        </h1>
      )
      }
    </AbsoluteFill >
  );
};



