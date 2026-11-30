import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SMOOTH, SpringConfig } from '../springs';

export interface BlurRevealProps {
  children: React.ReactNode;
  delay?: number;
  initialBlur?: number;
  springConfig?: SpringConfig;
  style?: React.CSSProperties;
}

export const BlurReveal: React.FC<BlurRevealProps> = ({
  children,
  delay = 0,
  initialBlur = 20,
  springConfig = SPRING_SMOOTH,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });

  const blur = interpolate(progress, [0, 1], [initialBlur, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        filter: `blur(${blur}px)`,
        opacity: Math.min(1, Math.max(0, progress)),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
