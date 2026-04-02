import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface TextAnimateProps {
  children: string;
  className?: string;
  as?: React.ElementType;
  animation?: "blurIn" | "fadeIn" | "slideUp";
  delay?: number;
}

export const TextAnimate: React.FC<TextAnimateProps> = ({
  children,
  className,
  as: Component = "span",
  animation = "blurIn",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = children.split(" ");

  return (
    <Component className={className} style={{ display: "inline-block" }}>
      {words.map((word, i) => {
        const itemEntrance = spring({
          frame: frame - delay - i * 3, // Stagger each word slightly
          fps,
          config: { damping: 15, stiffness: 120 },
        });

        let style: React.CSSProperties = {};
        if (animation === "blurIn") {
          style = {
            filter: `blur(${(1 - itemEntrance) * 10}px)`,
            opacity: itemEntrance,
            display: "inline-block",
            marginRight: "0.25em",
          };
        } else if (animation === "slideUp") {
          style = {
            transform: `translateY(${(1 - itemEntrance) * 20}px)`,
            opacity: itemEntrance,
            display: "inline-block",
            marginRight: "0.25em",
          };
        } else {
          style = {
            opacity: itemEntrance,
            display: "inline-block",
            marginRight: "0.25em",
          };
        }

        return (
          <span key={i} style={style}>
            {word}
          </span>
        );
      })}
    </Component>
  );
};
