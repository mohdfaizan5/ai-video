import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";

export const Scene3Creators: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgLight, justifyContent: "center", alignItems: "center" }}>
            <h1 style={{ color: POCKETFM_COLORS.bgDark, fontSize: 80, fontFamily: "'Geist', sans-serif" }}>
                Creator Avatars...
            </h1>
        </AbsoluteFill>
    );
};