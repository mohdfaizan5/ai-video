import React from "react";
import { useCurrentFrame } from "remotion";

export interface LightRaysProps {
  className?: string;
  rayCount?: number;
  color?: string;
}

export const LightRays: React.FC<LightRaysProps> = ({
  className,
  rayCount = 12,
  color = "#ffffff",
}) => {
  const frame = useCurrentFrame();

  // Rotate slowly over time
  // 1 degree per frame means a full rotation in 360 frames (12 seconds at 30 fps)
  const rotation = frame * 0.5;

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        top: "-50%",
        left: "-50%",
        width: "200%",
        height: "200%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transform: `rotate(${rotation}deg)`,
          opacity: 0.15,
        }}
      >
        {Array.from({ length: rayCount }).map((_, i) => {
          const angle = (360 / rayCount) * i;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "100%",
                height: "10%",
                background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
                transformOrigin: "left center",
                transform: `translateY(-50%) rotate(${angle}deg)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
