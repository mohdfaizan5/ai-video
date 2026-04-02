import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

export interface TypingAnimationProps {
  words: string[];
  typeSpeed?: number; // ms per char
  deleteSpeed?: number; // ms per char
  pauseDelay?: number; // ms wait at end of word
  loop?: boolean;
}

export const TypingAnimation: React.FC<TypingAnimationProps> = ({
  words,
  typeSpeed = 50,
  deleteSpeed = 150,
  pauseDelay = 2000,
  loop = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Convert ms to frames
  const typeFrames = (typeSpeed / 1000) * fps;
  const deleteFrames = (deleteSpeed / 1000) * fps;
  const pauseFrames = (pauseDelay / 1000) * fps;

  let currentFrameCount = 0;
  let currentWordIndex = 0;
  let text = "";

  // Simply simulate the state over the timeline linearly.
  // This is completely deterministic!
  for (let i = 0; i <= frame; i++) {
    const word = words[currentWordIndex];
    if (!word) break;

    const actionTotalFrames =
      word.length * typeFrames + pauseFrames + word.length * deleteFrames;

    // Inside current word
    if (i >= currentFrameCount && i < currentFrameCount + actionTotalFrames) {
      const relativeFrame = i - currentFrameCount;

      if (relativeFrame < word.length * typeFrames) {
        // Typing phase
        const charsToShow = Math.floor(relativeFrame / typeFrames);
        text = word.substring(0, charsToShow);
      } else if (relativeFrame < word.length * typeFrames + pauseFrames) {
        // Paused phase
        text = word;
      } else {
        // Deleting phase
        const deleteRelativeFrame =
          relativeFrame - (word.length * typeFrames + pauseFrames);
        const charsToDelete = Math.floor(deleteRelativeFrame / deleteFrames);
        text = word.substring(0, word.length - charsToDelete);
      }
    }

    if (i === Math.floor(currentFrameCount + actionTotalFrames)) {
      currentFrameCount += actionTotalFrames;
      currentWordIndex++;
      if (loop && currentWordIndex >= words.length) {
        currentWordIndex = 0;
      }
    }
  }

  return (
    <div style={{ display: "inline-block" }}>
      {text}
      <span
        style={{
          borderRight: "4px solid currentColor",
          animation: "blink 1s step-end infinite",
          marginLeft: "2px",
          opacity: (frame % fps) < fps / 2 ? 1 : 0, // Remotion safe blinking cursor
        }}
      />
    </div>
  );
};
