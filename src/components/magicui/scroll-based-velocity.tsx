import React from "react";
import { useCurrentFrame } from "remotion";
import { cn } from "../../lib/utils";

interface ScrollVelocityContainerProps {
  className?: string;
  children: React.ReactNode;
}

interface ScrollVelocityRowProps {
  className?: string;
  baseVelocity?: number;
  direction?: number;
  children: React.ReactNode;
}

export function ScrollVelocityContainer({ className, children }: ScrollVelocityContainerProps) {
  return (
    <div className={cn("relative flex w-full flex-col items-center justify-center overflow-hidden", className)}>
      {children}
    </div>
  );
}

export function ScrollVelocityRow({ className, baseVelocity = 5, direction = 1, children }: ScrollVelocityRowProps) {
  const frame = useCurrentFrame();
  // Adjust baseVelocity for Remotion (so it isn't ridiculously fast)
  const translation = frame * baseVelocity * direction;
  
  // If we move to the right (direction = 1), we will instantly have a gap at the left.
  // To fix this, we start the entire rendering chain horizontally offset vastly to the left,
  // and we render a huge number of clones so they fill the visible space seamlessly!
  const offset = direction === 1 ? -4000 : 0;

  return (
    <div className={cn("flex w-full flex-row overflow-hidden whitespace-nowrap", className)}>
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          style={{
            transform: `translateX(${translation + offset}px)`,
            display: "flex",
            flexShrink: 0,
            whiteSpace: "nowrap",
            paddingRight: "1.5rem"
          }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
