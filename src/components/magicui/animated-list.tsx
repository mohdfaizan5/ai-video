import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface AnimatedListProps {
  children: React.ReactNode[];
  delayFrames?: number;
}

export const AnimatedList: React.FC<AnimatedListProps> = ({
  children,
  delayFrames = 15,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {React.Children.map(children, (child, index) => {
        const itemEntrance = spring({
          frame: frame - index * delayFrames,
          fps,
          config: { damping: 15, stiffness: 120 }, // Bouncy
        });

        return (
          <div
            style={{
              transform: `scale(${itemEntrance}) translateY(${
                (1 - itemEntrance) * 50
              }px)`,
              opacity: itemEntrance,
              transformOrigin: "bottom center",
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
};
