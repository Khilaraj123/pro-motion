import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  durationInFrames = 15,
  style,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity, ...style }}>
      {children}
    </div>
  );
};
