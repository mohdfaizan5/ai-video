import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";

export const Scene5Validation: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgLight, justifyContent: "center", alignItems: "center" }}>
            <h1 style={{ color: POCKETFM_COLORS.bgDark, fontSize: 80, fontFamily: "'Geist', sans-serif" }}>
                100,000,000+ Listeners
            </h1>
        </AbsoluteFill>
    );
};