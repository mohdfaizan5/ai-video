import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";

export const Scene7Outro: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgLight, justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
            <h1 style={{ color: POCKETFM_COLORS.bgDark, fontSize: 80, fontFamily: "'Geist', sans-serif" }}>
                Logo Reveal...
            </h1>
            <p style={{ fontSize: 50, color: POCKETFM_COLORS.primary, fontFamily: "'Geist', sans-serif" }}>
                studio.pocketfm.com
            </p>
        </AbsoluteFill>
    );
};