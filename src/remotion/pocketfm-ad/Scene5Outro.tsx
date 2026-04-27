import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";
import { TextAnimate } from "../../components/magicui/text-animate";

export const Scene5Outro: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const logoScale = spring({ frame, fps, config: { damping: 10, stiffness: 100 } });
    const buttonPop = spring({ frame: frame - 20, fps, config: { damping: 12 } });

    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgDark, justifyContent: "center", alignItems: "center" }}>
            
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 100, marginBottom: 120 }}>
                {/* Text "Your story. Your stage." */}
                <h1 className="text-9xl font-bold text-white tracking-tight text-center leading-tight">
                    <TextAnimate animation="blurIn" as="span">Your story.</TextAnimate>
                    <br />
                    <TextAnimate animation="blurIn" as="span" delay={30}>Your stage.</TextAnimate>
                </h1>
                
                {/* Logo and CTA */}
                {frame > 30 && (
                    <div style={{ transform: `scale(${logoScale})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 60 }}>
                        <Img src={staticFile("PocketFM.png")} style={{ width: "500px", objectFit: "contain", filter: "drop-shadow(0 0 30px #E52E2D40)" }} />
                        <div style={{
                            backgroundColor: POCKETFM_COLORS.primary,
                            color: POCKETFM_COLORS.white,
                            padding: "40px 100px",
                            borderRadius: "100px",
                            fontSize: "50px",
                            fontWeight: 800,
                            transform: `scale(${buttonPop})`,
                            boxShadow: `0 20px 40px -10px ${POCKETFM_COLORS.primary}80`
                        }}>
                            Start now – link in bio
                        </div>
                    </div>
                )}
            </div>

        </AbsoluteFill>
    );
};