import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";
import { TextAnimate } from "../../components/magicui/text-animate";

export const Scene2Logo: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const logoScale = spring({
        frame: frame - 10,
        fps,
        config: { damping: 12, stiffness: 150 },
    });

    const logoFade = spring({
        frame: frame - 10,
        fps,
        config: { damping: 20 },
    });

    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgDark, justifyContent: "center", alignItems: "center" }}>
            
            {/* Logo */}
            {/* <div style={{
                position: "absolute",
                transform: `scale(${logoScale}) translateY(-20px)`,
                opacity: logoFade,
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
                <Img src={staticFile("PocketFM.png")} style={{ width: "400px", objectFit: "contain" }} />
            </div> */}

            {/* Text Overlay */}
            <div style={{ position: "absolute", top: "50%", left: "5%", width: "90%", textAlign: "center", transform: "translateY(-50%)" }}>
                <TextAnimate animation="blurIn" as="h1" className="text-8xl font-bold text-white tracking-tight">
                    Until now.
                </TextAnimate>
            </div>
            
        </AbsoluteFill>
    );
};