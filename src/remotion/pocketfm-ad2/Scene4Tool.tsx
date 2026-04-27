import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";

export const Scene4Tool: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgDark, justifyContent: "center", alignItems: "center" }}>
            <h1 style={{ color: POCKETFM_COLORS.bgLight, fontSize: 80, fontFamily: "'Geist', sans-serif" }}>
                UI Mockup...
            </h1>
        </AbsoluteFill>
    );
};