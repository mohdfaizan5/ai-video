import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { cn } from "../lib/utils";

const getSizeClass = (size: "sm" | "md" | "lg" | "xl") => {
  if (size === "sm") {
    return "text-3xl";
  }

  if (size === "md") {
    return "text-5xl";
  }

  if (size === "lg") {
    return "text-8xl";
  }

  return "text-9xl";
};

const splitIntoAnimatedParts = (children: React.ReactNode) => {
  return React.Children.toArray(children).flatMap((child, childIndex) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).filter(Boolean).map((part, partIndex) => ({
        key: `text-${childIndex}-${partIndex}`,
        content: part,
        isWhitespace: /^\s+$/.test(part),
      }));
    }

    return [
      {
        key: `node-${childIndex}`,
        content: child,
        isWhitespace: false,
      },
    ];
  });
};

export const AnimatedText: React.FC<{
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  animateIn?: "scale" | "fade" | "slideUp" | "wordByWord";
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, size = "md", animateIn, className, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sizeClass = getSizeClass(size);

  const scale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  if (animateIn === "wordByWord") {
    const parts = splitIntoAnimatedParts(children);
    const wordDelay = 5;
    let animatedWordIndex = 0;

    return (
      <p className={cn(sizeClass, className)} style={style}>
        {parts.map((part) => {
          if (part.isWhitespace) {
            return <React.Fragment key={part.key}>{part.content}</React.Fragment>;
          }

          const currentWordIndex = animatedWordIndex;
          animatedWordIndex += 1;

          const wordIn = spring({
            frame: frame - currentWordIndex * wordDelay,
            fps,
            config: { damping: 12, stiffness: 150 },
          });

          return (
            <span
              key={part.key}
              style={{
                display: "inline-block",
                transform: `scale(${wordIn})`,
                transformOrigin: "center bottom",
              }}
            >
              {part.content}
            </span>
          );
        })}
      </p>
    );
  }

  return (
    <p
      className={cn(sizeClass, className)}
      style={{ transform: `scale(${scale})`, ...style }}
    >
      {children}
    </p>
  );
};
