import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface FadeOutProps {
  children: React.ReactNode;
  startFrame: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

export const FadeOut: React.FC<FadeOutProps> = ({
  children,
  startFrame,
  durationInFrames = 15,
  style,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - startFrame, [0, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity, ...style }}>
      {children}
    </div>
  );
};
