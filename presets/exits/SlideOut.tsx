import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface SlideOutProps {
  children: React.ReactNode;
  startFrame: number;
  durationInFrames?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  style?: React.CSSProperties;
}

export const SlideOut: React.FC<SlideOutProps> = ({
  children,
  startFrame,
  durationInFrames = 15,
  direction = 'left',
  distance = 80,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - startFrame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const getTransform = () => {
    const offset = progress * distance;
    switch (direction) {
      case 'left': return `translateX(${-offset}px)`;
      case 'right': return `translateX(${offset}px)`;
      case 'up': return `translateY(${-offset}px)`;
      case 'down': return `translateY(${offset}px)`;
    }
  };

  return (
    <div
      style={{
        transform: getTransform(),
        opacity: 1 - progress,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
