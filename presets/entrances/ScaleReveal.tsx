import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_BOUNCY, SpringConfig } from '../springs';

export interface ScaleRevealProps {
  children: React.ReactNode;
  delay?: number;
  initialScale?: number;
  springConfig?: SpringConfig;
  style?: React.CSSProperties;
}

export const ScaleReveal: React.FC<ScaleRevealProps> = ({
  children,
  delay = 0,
  initialScale = 0.5,
  springConfig = SPRING_BOUNCY,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });

  const scale = initialScale + (1 - initialScale) * progress;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity: Math.min(1, Math.max(0, progress)),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
