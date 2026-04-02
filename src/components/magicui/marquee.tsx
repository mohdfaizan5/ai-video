import React from "react";
import { useCurrentFrame } from "remotion";

export interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean; // Note: Hover doesn't apply in Remotion video, keeping for prop compatibility
  children?: React.ReactNode;
  vertical?: boolean;
  repeat?: number;
  speed?: number; // pixels per frame
  gap?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  className,
  reverse,
  children,
  vertical = false,
  repeat = 4,
  speed = 3,
  gap = "1rem",
}) => {
  const frame = useCurrentFrame();
  // If reverse is true, we want to move right, meaning positive translateX
  // If reverse is false, we want to move left, meaning negative translateX
  const direction = reverse ? 1 : -1;
  const translation = frame * speed * direction;

  return (
    <div
      style={{
        display: "flex",
        overflow: "hidden",
        flexDirection: vertical ? "column" : "row",
        width: "100%",
        gap,
      }}
      className={className}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              flexShrink: 0,
              gap,
              flexDirection: vertical ? "column" : "row",
              transform: vertical
                ? `translateY(${translation}px)`
                : `translateX(${translation}px)`,
            }}
          >
            {children}
          </div>
        ))}
    </div>
  );
};
