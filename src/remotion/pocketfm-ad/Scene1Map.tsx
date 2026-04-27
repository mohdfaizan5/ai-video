import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { POCKETFM_COLORS } from "./constants";
import { TextAnimate } from "../../components/magicui/text-animate";
import { Marquee } from "../../components/magicui/marquee";
import { ScrollVelocityContainer, ScrollVelocityRow } from "../../components/magicui/scroll-based-velocity";

const stories = [
  {
    name: "Alex",
    username: "@alex",
    body: "Suspense thriller series that keep me awake all night!",
    img: staticFile("pravatars/alex.jpg"),
  },
  {
    name: "Sarah",
    username: "@sarah",
    body: "My daily commute companion. The acting is insane.",
    img: staticFile("pravatars/sarah.jpg"),
  },
  {
    name: "Mike",
    username: "@mike",
    body: "Just dropped a 50 episode scifi drama. Best app ever.",
    img: staticFile("pravatars/mike.jpg"),
  },
  {
    name: "Elena",
    username: "@elenarx",
    body: "The horror voice acting literally gives me chills.",
    img: staticFile("pravatars/elena.jpg"),
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "I can't stop listening to these billionaire CEO plots.",
    img: staticFile("pravatars/jenny.jpg"),
  },
  {
    name: "David",
    username: "@david_ux",
    body: "I sleep to the fantasy epics every single night.",
    img: staticFile("pravatars/david.jpg"),
  },
];

const StoryCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure
      style={{
        display: "flex",
        width: "450px",
        cursor: "pointer",
        overflow: "hidden",
        borderRadius: "24px",
        border: `2px solid ${POCKETFM_COLORS.bgDark}10`,
        padding: "30px",
        flexDirection: "column",
        backgroundColor: POCKETFM_COLORS.primary,
        gap: "16px",
        paddingBottom: "10px",
      }}
      className="bg-red-500/90 backdrop-blur-sm"
    >
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "16px" }}>
        <Img
          style={{ borderRadius: "50%" }}
          width="64"
          height="64"
          alt=""
          src={img}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <figcaption style={{ fontSize: "28px", fontWeight: 600, color: POCKETFM_COLORS.white }}>
            {name}
          </figcaption>
          <p style={{ fontSize: "22px", fontWeight: 400, color: POCKETFM_COLORS.white + "99", margin: 0 }}>{username}</p>
        </div>
      </div>
      <blockquote style={{ marginTop: "2px", fontSize: "26px", color: POCKETFM_COLORS.white, lineHeight: 1.2 }}>{body}</blockquote>
    </figure>
  );
};

const firstRow = stories.slice(0, stories.length / 2);
const secondRow = stories.slice(stories.length / 2);

export const Scene1Map: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Map animation
    const mapScale = interpolate(frame, [0, 240], [0.8, 1.1], {
        extrapolateRight: "clamp",
    });

    const isDimmed = frame >= 126;
    
    // Dim transition
    const mapOpacity = interpolate(frame, [120, 130], [1, 0.4], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    
    const glowBlur = interpolate(frame, [120, 130], [40, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Sub-text animations
    const firstTextExit = spring({ frame: frame - 116, fps, config: { damping: 15 } });
    const secondTextEntrance = spring({ frame: frame - 126, fps, config: { damping: 15 } });

    return (
        <AbsoluteFill style={{ backgroundColor: POCKETFM_COLORS.bgDark, justifyContent: "center", alignItems: "center" }}>
            
            {/* Map Container */}
            <div style={{
                position: "absolute",
                transform: `scale(${mapScale})`,
                opacity: mapOpacity,
                filter: `drop-shadow(0 0 ${glowBlur}px ${POCKETFM_COLORS.primary}80)`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "1000px",
                height: "1000px"
            }}>
                <Img src={staticFile("india-map.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>

            {/* Glowing dots appearing after dimming */}
            {isDimmed && (
                <>
                    <div style={{ position: "absolute", top: "45%", left: "40%", width: 20, height: 20, backgroundColor: POCKETFM_COLORS.primary, borderRadius: "50%", boxShadow: `0 0 20px 10px ${POCKETFM_COLORS.primary}80`, transform: `scale(${spring({ frame: frame - 125, fps })})` }} />
                    <div style={{ position: "absolute", top: "60%", left: "55%", width: 15, height: 15, backgroundColor: POCKETFM_COLORS.primary, borderRadius: "50%", boxShadow: `0 0 15px 8px ${POCKETFM_COLORS.primary}80`, transform: `scale(${spring({ frame: frame - 140, fps })})` }} />
                    <div style={{ position: "absolute", top: "35%", left: "65%", width: 25, height: 25, backgroundColor: POCKETFM_COLORS.primary, borderRadius: "50%", boxShadow: `0 0 25px 12px ${POCKETFM_COLORS.primary}80`, transform: `scale(${spring({ frame: frame - 155, fps })})` }} />
                </>
            )}

            {/* 0 to 1.10s (Frame 0-32): India has */}
            {frame < 33 && (
                <div style={{ position: "absolute", top: "40%", left: "4%", width: "92%", textAlign: "center", display: "flex", justifyContent: "center" }}>
                    <TextAnimate animation="blurIn" as="h1" duration={0.8} segment="word" className="text-8xl font-medium text-white leading-tight">
                        India has
                    </TextAnimate>
                </div>
            )}

            {/* 1.10s (Frame 33) to 4.21s (Frame 125): Millions of stories */}
            {frame >= 33 && frame < 126 && (
                <AbsoluteFill
                    style={{
                        backgroundColor: POCKETFM_COLORS.bgDark,
                        justifyContent: "center",
                        alignItems: "center",
                        flexDirection: "column",
                        opacity: interpolate(frame, [33, 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })
                    }}
                >
                    {/* "millions of" isolated before stories */}
                    {frame < 70 ? (
                        <TextAnimate animation="blurIn" as="h1" duration={0.4} segment="word" className="text-9xl font-bold text-white leading-tight">
                            millions of
                        </TextAnimate>
                    ) : (
                        // 1.5s+ (Frame 45+): Marquee appears with "stories."
                        <>
                            <div style={{ position: "absolute", zIndex: 10, padding: "40px", backgroundColor: POCKETFM_COLORS.bgDark + "E6", borderRadius: "30px", backdropFilter: "blur(20px)" }}>
                                <TextAnimate animation="blurIn" as="h1" duration={0.4} segment="word" className="text-9xl font-bold text-[#E52E2D] leading-tight">
                                    stories.
                                </TextAnimate>
                            </div>
                            <div style={{ position: "relative", display: "flex", height: "100%", width: "100%", flexDirection: "column", gap: "40px", alignItems: "center", justifyContent: "center", overflow: "hidden", opacity: interpolate(frame, [45, 50], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }) }}>
                                <Marquee pauseOnHover className="[--duration:20s]" speed={5}>
                                    {firstRow.map((review) => (
                                        <StoryCard key={review.username} {...review} />
                                    ))}
                                </Marquee>
                                <Marquee reverse pauseOnHover repeat={10} className="[--duration:20s]" speed={4}>
                                    {secondRow.map((review) => (
                                        <StoryCard key={review.username} {...review} />
                                    ))}
                                </Marquee>
                                <Marquee pauseOnHover className="[--duration:20s]" speed={6}>
                                    {stories.map((review) => (
                                        <StoryCard key={review.username} {...review} />
                                    ))}
                                </Marquee>
                                <Marquee reverse pauseOnHover className="[--duration:20s]" speed={5}>
                                    {firstRow.map((review) => (
                                        <StoryCard key={review.username} {...review} />
                                    ))}
                                </Marquee>
                            </div>
                        </>
                    )}
                </AbsoluteFill>
            )}

            {/* 4.21s+ (Frame 126+): But most never get heard */}
            {frame >= 126 && (
                <AbsoluteFill
                    style={{
                        backgroundColor: POCKETFM_COLORS.primary,
                        justifyContent: "center",
                        alignItems: "center",
                        overflow: "hidden",
                    }}
                >
                    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden" style={{ opacity: spring({ frame: frame - 130, fps }) }}>
                        <ScrollVelocityContainer className="font-bold tracking-[-0.02em]">
                            {Array.from({ length: 12 }).map((_, i) => (
                                <ScrollVelocityRow key={i} baseVelocity={10} direction={i % 2 === 0 ? 1 : -1} className="-mb-8">
                                    <span style={{ fontSize: "140px", paddingRight: "40px", color: i % 2 === 0 ? POCKETFM_COLORS.bgDark : POCKETFM_COLORS.bgLight }}>NEVER GET HEARD · NEVER GET HEARD · NEVER GET HEARD · NEVER GET HEARD · </span>
                                </ScrollVelocityRow>
                            ))}
                        </ScrollVelocityContainer>
                    </div>

                    <div style={{
                        position: "absolute",
                        zIndex: 10,
                        backgroundColor: POCKETFM_COLORS.primary,
                        color: POCKETFM_COLORS.white,
                        padding: "20px 60px",
                        borderRadius: "20px",
                        border: "4px solid rgba(255,255,255,0.3)",
                        fontSize: "120px",
                        fontWeight: 900,
                        transform: `scale(${spring({ frame: frame - 126, fps, config: { damping: 15 } })})`,
                        boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
                    }}>
                        BUT MOST
                    </div>
                </AbsoluteFill>
            )}
        </AbsoluteFill>
    );
};