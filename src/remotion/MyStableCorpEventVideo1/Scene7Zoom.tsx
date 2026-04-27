import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, Video, staticFile } from "remotion";
import { TELEGRAM_COLORS } from "./constants";
import { PhoneSlash, Microphone, VideoCamera } from "@phosphor-icons/react";
import { DotPattern } from "../../components/magicui/dot-pattern";

export const Scene7Zoom: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame: frame - 10,
        fps,
        config: { damping: 14, stiffness: 120 },
    });

    const textLeftEntrance = spring({
        frame: frame - 20,
        fps,
        config: { damping: 12, stiffness: 150 },
    });

    const textRightEntrance = spring({
        frame: frame - 30,
        fps,
        config: { damping: 12, stiffness: 150 },
    });

    return (
        <AbsoluteFill
            style={{
                backgroundColor: TELEGRAM_COLORS.bgLight,
                justifyContent: "space-evenly",
                alignItems: "center",
                flexDirection: "row",
                fontFamily: "'Inter Tight', sans-serif"
            }}
        >
            <DotPattern
                width={32}
                height={32}
                cx={2}
                cy={2}
                cr={2}
                className="fill-black/5"
            />
            <div
                style={{
                    transform: `scale(${textLeftEntrance}) translateY(${(1 - textLeftEntrance) * 50}px)`,
                    opacity: textLeftEntrance,
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    textAlign: "center",
                }}
            >
                <h2 style={{ fontSize: "50px", color: TELEGRAM_COLORS.bgDark, fontFamily: "'Inter Tight', sans-serif", fontWeight: 400, margin: 0, letterSpacing: "-2px" }}>
                    Face To Face
                </h2>
                {/* <p style={{ fontSize: "60px", color: TELEGRAM_COLORS.primary, fontFamily: "'Inter Tight', sans-serif", fontWeight: 900, margin: 0, textTransform: "uppercase", letterSpacing: "-2px" }}>
                </p> */}
            </div>

            <div
                style={{
                    width: "550px",
                    height: "850px",
                    borderRadius: "40px",
                    overflow: "hidden",
                    transform: `translateY(${(1 - entrance) * 800}px) scale(${entrance})`,
                    opacity: entrance,
                    position: "relative",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-end",
                    fontFamily: "'Inter Tight', sans-serif"
                }}
                className="shadow-2xl shadow-black/40"
            >
                <Video
                    src={staticFile("zoom-call-video.mp4")}
                    volume={0}
                    style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0 }}
                />

                <div style={{ display: "flex", gap: "30px", padding: "20px", zIndex: 10, marginBottom: "30px" }}>
                    <div style={{ backgroundColor: "#F00", padding: "16px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <PhoneSlash weight="fill" size={36} color="#FFF" />
                    </div>
                    <div style={{ backgroundColor: "rgba(0,0,0,0.6)", padding: "16px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(10px)" }}>
                        <Microphone weight="fill" size={36} color="#FFF" />
                    </div>
                    <div style={{ backgroundColor: "rgba(0,0,0,0.6)", padding: "16px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(10px)" }}>
                        <VideoCamera weight="fill" size={36} color="#FFF" />
                    </div>
                </div>
            </div>

            <div
                style={{
                    transform: `scale(${textRightEntrance}) translateY(${(1 - textRightEntrance) * 50}px)`,
                    opacity: textRightEntrance,
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    textAlign: "center",
                }}
            > <h2 style={{ fontSize: "50px", color: TELEGRAM_COLORS.bgDark, fontFamily: "'Inter Tight', sans-serif", fontWeight: 400, margin: 0, letterSpacing: "-2px" }}>
                    Where You Are
                </h2>

            </div>
        </AbsoluteFill>
    );
};
