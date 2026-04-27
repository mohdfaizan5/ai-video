import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CONTENT_OSX_COLORS } from "./constants";

export const Scene3Chat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelIn = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const url = "https://contentosx.ai";
  const typedLength = Math.floor(
    interpolate(frame, [8, 62], [0, url.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );
  const typedUrl = url.slice(0, typedLength);

  const pointerX = interpolate(frame, [62, 88], [0, 245], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pointerY = interpolate(frame, [62, 88], [0, 88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clickDown = spring({
    frame: frame - 88,
    fps,
    config: { damping: 16, stiffness: 250 },
    durationInFrames: 16,
  });

  const scanProgress = interpolate(frame, [90, 116], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 18% 18%, #17254c 0%, #0a1023 55%, #050810 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 1280,
          borderRadius: 32,
          border: `1px solid ${CONTENT_OSX_COLORS.slate}`,
          backgroundColor: "rgba(10, 15, 30, 0.88)",
          padding: "48px 56px",
          transform: `translateY(${(1 - panelIn) * 56}px) scale(${0.94 + panelIn * 0.06})`,
          opacity: panelIn,
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.45)",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 30,
            color: CONTENT_OSX_COLORS.muted,
            fontFamily: "'Inter Tight', sans-serif",
            letterSpacing: 0.2,
          }}
        >
          Step 1: Just drop your link.
        </p>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            gap: 16,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 86,
              borderRadius: 20,
              border: `1px solid ${CONTENT_OSX_COLORS.slate}`,
              backgroundColor: "rgba(19, 27, 51, 0.9)",
              display: "flex",
              alignItems: "center",
              paddingLeft: 28,
              paddingRight: 28,
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: 42,
              color: CONTENT_OSX_COLORS.text,
              letterSpacing: -0.6,
            }}
          >
            {typedUrl}
            <span
              style={{
                marginLeft: 6,
                opacity: frame % 12 < 6 ? 1 : 0,
                color: CONTENT_OSX_COLORS.accentSoft,
              }}
            >
              |
            </span>
          </div>

          <div
            style={{
              width: 220,
              height: 86,
              borderRadius: 20,
              backgroundColor: CONTENT_OSX_COLORS.accent,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: CONTENT_OSX_COLORS.text,
              fontSize: 36,
              fontWeight: 600,
              fontFamily: "'Inter Tight', sans-serif",
              transform: `scale(${1 - clickDown * 0.09})`,
              boxShadow: "0 16px 36px rgba(47, 134, 255, 0.3)",
            }}
          >
            Scan
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            width: "100%",
            height: 10,
            borderRadius: 999,
            overflow: "hidden",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
          }}
        >
          <div
            style={{
              width: `${scanProgress}%`,
              height: "100%",
              borderRadius: 999,
              backgroundColor: CONTENT_OSX_COLORS.success,
            }}
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 670 + pointerX,
          top: 390 + pointerY,
          width: 34,
          height: 54,
          backgroundColor: CONTENT_OSX_COLORS.text,
          clipPath: "polygon(0 0, 86% 52%, 58% 60%, 74% 100%, 50% 100%, 36% 66%, 0 100%)",
          transform: `scale(${1 - clickDown * 0.17}) rotate(-16deg)`,
          filter: "drop-shadow(0 12px 14px rgba(0, 0, 0, 0.35))",
        }}
      />
    </AbsoluteFill>
  );
};
