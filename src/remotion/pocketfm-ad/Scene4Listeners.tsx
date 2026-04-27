import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";
import { Headphones, Users } from "@phosphor-icons/react";
import { TextAnimate } from "../../components/magicui/text-animate";

export const Scene4Listeners: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const earPop = spring({ frame: frame - 10, fps, config: { damping: 14 } });
    
    // Multipliers for ears
    const crowdOpacity = interpolate(frame, [30, 158], [0, 1], { extrapolateRight: "clamp" });
    const gridScale = spring({ frame: frame - 30, fps, config: { damping: 20 } });
    
    const countUp = interpolate(frame, [168, 228], [0, 100], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.primary, overflow: "hidden" }}>
            
            {/* Background Ear Grid cascade -> 26-29s (0-90 frames) */}
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: crowdOpacity, transform: `scale(${1 + (1 - gridScale) * 0.5})` }} className="opacity-10 grid grid-cols-6 grid-rows-14 gap-x-12 gap-y-12 place-items-center p-12">
                {Array.from({ length: 84 }).map((_, i) => {
                    const row = Math.floor(i / 6);
                    const col = i % 6;
                    const pop = spring({ frame: frame - 30 - (row * 2 + col), fps, config: { damping: 15 } });
                    return (
                        <Headphones weight="fill" color={POCKETFM_COLORS.white} size={110} style={{ transform: `scale(${pop})`, opacity: 0.5 }}  key={i}/>
                    );
                })}
            </div>

            {/* Stage 1 Text: Millions Listen */}
            {frame < 158 && (
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                    <div style={{ transform: `scale(${earPop})`, marginBottom: "60px", backgroundColor: "white", padding: 50, borderRadius: "50%", color: POCKETFM_COLORS.primary, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}>
                        <Headphones weight="fill" size={160} />
                    </div>
                    {frame > 30 && (() => {
                        const cutIndex = Math.floor((frame - 30) / 25);
                        const words = ["Now", "millions", "listen", "to them", "every week."];
                        const word = words[Math.min(Math.max(0, cutIndex), words.length - 1)];
                        return (
                            <h1 style={{
                                fontSize: word === "every week." ? "100px" : "130px",
                                color: POCKETFM_COLORS.white,
                                fontWeight: 800,
                                letterSpacing: "-2px",
                                textAlign: "center",
                                lineHeight: 1.1,
                                zIndex: 10,
                            }}>
                                {word}
                            </h1>
                        );
                    })()}
                </div>
            )}

            {/* Stage 2 Text: 100M+ Users */}
            {frame >= 158 && (
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", backgroundColor: POCKETFM_COLORS.bgDark }}>
                    {/* Dark wipe over red background */}
                    <div style={{
                        position: "absolute", width: "100%", height: "100%",
                        backgroundColor: POCKETFM_COLORS.bgDark,
                        opacity: interpolate(frame, [158, 168], [0, 1], { extrapolateRight: "clamp" })
                    }} />

                    <div style={{ zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
                        <div className="flex flex-row items-center justify-center gap-6 bg-orange-600/20 px-12 py-6 rounded-full border border-orange-500/50">
                            <Users weight="fill" color={POCKETFM_COLORS.primary} size={90} />
                            <span style={{ fontSize: 110, fontWeight: 900, color: POCKETFM_COLORS.white }}>
                                {Math.floor(countUp)}M+
                            </span>
                        </div>
                        {frame > 178 && (
                            <h1 className="text-7xl font-medium text-gray-300 tracking-tight w-[80%] text-center leading-tight mt-10">
                                listeners are waiting.
                            </h1>
                        )}
                    </div>
                </div>
            )}

        </AbsoluteFill>
    );
};