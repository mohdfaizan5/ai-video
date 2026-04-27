import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";
import { MapPin, BookOpenText } from "@phosphor-icons/react";
import { TextAnimate } from "../../components/magicui/text-animate";

export const Scene3Creators: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Crossfade phases
    const introFadesOut = spring({ frame: frame - 100, fps, config: { damping: 15 } });
    const rameshAppears = spring({ frame: frame - 120, fps, config: { damping: 12, stiffness: 100 } });
    const rameshLeaves = spring({ frame: frame - 310, fps, config: { damping: 15 } });
    const priyaAppears = spring({ frame: frame - 320, fps, config: { damping: 12, stiffness: 100 } });
    const priyaLeaves = spring({ frame: frame - 400, fps, config: { damping: 15 } });
    const allAppear = spring({ frame: frame - 410, fps, config: { damping: 14, stiffness: 90 } });

    const CreatorProfile = ({ src, name, title, scale, x, y }: any) => (
        <div style={{
            position: "absolute",
            transform: `translate(${x}px, ${y}px) scale(${scale})`,
            display: "flex", flexDir: "row", alignItems: "center", gap: 15,
            opacity: scale > 0 ? 1 : 0
        }}>
            <Img src={src} style={{ width: 140, height: 140, borderRadius: "50%", border: `4px solid ${POCKETFM_COLORS.primary}`, objectFit: "cover", boxShadow: `0 0 30px ${POCKETFM_COLORS.primary}60` }} />
            <div style={{ display: "flex", flexDirection: "column" }}>
                <span className="text-4xl font-bold text-white">{name}</span>
                <span className="text-2xl text-gray-400 flex items-center gap-2">
                    <MapPin weight="fill" color={POCKETFM_COLORS.primary} size={28} /> {title}
                </span>
            </div>
        </div>
    );

    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgDark, overflow: "hidden" }}>
            
            {/* PHASE 1: Logo & Text (0 - 120 frames) */}
            <div style={{
                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
                opacity: 1 - introFadesOut, transform: `translateY(-${introFadesOut * 50}px)`
            }}>
                {frame < 30 && ( // 0 to ~10.1s
                    <>
                        <Img src={staticFile("PocketFM.png")} style={{ width: "300px", objectFit: "contain", marginBottom: 60 }} />
                        {/* <TextAnimate animation="slideUp" as="h1" className="text-5xl font-bold text-white tracking-tight w-3/4 text-center">
                            Pocket FM
                        </TextAnimate> */}
                    </>
                )}
                
                {frame >= 30 && frame < 120 && ( // 10.1s to 14s
                    <div style={{
                        display: "flex", flexDirection: "column", alignItems: "center", gap: "20px",
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                            <BookOpenText weight="fill" color={POCKETFM_COLORS.white} size={80} />
                            <h1 className="text-6xl font-normal text-white tracking-tight">
                                storytellers.
                            </h1>
                        </div>
                        <h2 className="text-5xl font-normal text-gray-300 tracking-tight">
                            place for
                        </h2>
                    </div>
                )}
            </div>

            {/* PHASE 2 & 3: Ramesh & Priya (120 - 410 frames) */}
            {(frame >= 120 && frame < 410) && (() => {
                const isRamesh = frame < 320;
                const personAppears = isRamesh ? rameshAppears : priyaAppears;
                const personLeaves = isRamesh ? rameshLeaves : priyaLeaves;
                const src = isRamesh ? "Ramesh in Rajasthan.png" : "Priya in Saree.png";
                const name = isRamesh ? "Ramesh" : "Priya";
                const title = isRamesh ? "Rajasthan" : "Tamil Nadu";
                const headingText = isRamesh ? "From Ramesh in Rajasthan…" : "…to Priya in Tamil Nadu.";

                return (
                    <div style={{ 
                        position: "absolute", top: 0, left: 0, right: 0, bottom: 0, 
                        display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", 
                        gap: "60px", padding: "0 60px",
                        opacity: 1 - personLeaves 
                    }}>
                        {/* Left Card */}
                        <div
                            style={{
                                width: "450px",
                                height: "700px",
                                borderRadius: "40px",
                                overflow: "hidden",
                                transform: `translateY(${(1 - personAppears) * 200}px) scale(${personAppears})`,
                                opacity: personAppears,
                                position: "relative",
                                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                            }}
                        >
                            <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>

                        {/* Right Text */}
                        <div style={{
                            transform: `scale(${personAppears}) translateY(${(1 - personAppears) * 50}px)`,
                            opacity: personAppears,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: "15px",
                            flex: 1
                        }}>
                            <h2 style={{ fontSize: "70px", color: "#FFF", fontWeight: 700, margin: 0, letterSpacing: "-2px" }}>
                                {name}
                            </h2>
                            <p style={{ fontSize: "40px", color: POCKETFM_COLORS.primary, fontWeight: 500, margin: 0, display: "flex", alignItems: "center", gap: 10 }}>
                                <MapPin weight="fill" /> {title}
                            </p>
                            <div style={{ marginTop: 30 }}>
                                <h1 className="text-5xl font-normal text-gray-300 tracking-tight leading-tight">
                                    {headingText}
                                </h1>
                            </div>
                        </div>
                    </div>
                );
            })()}

            {/* PHASE 4: Irfan from Assam - All map connections (410 - 492 frames) */}
            {frame >= 410 && (
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                    
                    {/* Network Map Abstraction */}
                    <div style={{ position: "relative", width: "100%", height: "50%", display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <CreatorProfile src={staticFile("Ramesh in Rajasthan.png")} name="Ramesh" title="Rajasthan" scale={allAppear} x={-200} y={-150} />
                        <CreatorProfile src={staticFile("Priya in Saree.png")} name="Priya" title="Tamil Nadu" scale={allAppear} x={0} y={150} />
                        <CreatorProfile src={staticFile("ifran from assam.png")} name="Irfan" title="Assam" scale={allAppear} x={200} y={-50} />
                        
                        {/* Connecting SVG Lines */}
                        <svg style={{ position: "absolute", width: "100%", height: "100%", zIndex: -1, opacity: allAppear }}>
                            {/* Ramesh to Priya */}
                            <path d="M calc(50% - 200px) calc(50% - 150px) L calc(50% + 0px) calc(50% + 150px)" stroke={POCKETFM_COLORS.primary} strokeWidth="6" strokeDasharray="15 15" fill="transparent" opacity="0.6"/>
                            {/* Priya to Irfan */}
                            <path d="M calc(50% + 0px) calc(50% + 150px) L calc(50% + 200px) calc(50% - 50px)" stroke={POCKETFM_COLORS.primary} strokeWidth="6" strokeDasharray="15 15" fill="transparent" opacity="0.6"/>
                            {/* Irfan to Ramesh */}
                            <path d="M calc(50% + 200px) calc(50% - 50px) L calc(50% - 200px) calc(50% - 150px)" stroke={POCKETFM_COLORS.primary} strokeWidth="6" strokeDasharray="15 15" fill="transparent" opacity="0.6"/>
                        </svg>
                    </div>

                    {frame > 420 && (
                        <h1 className="text-6xl font-medium text-white tracking-tight mt-10" style={{ opacity: allAppear, transform: `translateY(${(1 - allAppear) * 30}px)` }}>
                            …and Irfan from Assam.
                        </h1>
                    )}
                </div>
            )}
        </AbsoluteFill>
    );
};