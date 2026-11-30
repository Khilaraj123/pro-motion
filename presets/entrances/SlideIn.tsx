import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SNAPPY, SpringConfig } from '../springs';

export interface SlideInProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  delay?: number;
  springConfig?: SpringConfig;
  style?: React.CSSProperties;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = 'up',
  distance = 60,
  delay = 0,
  springConfig = SPRING_SNAPPY,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });

  const getTransform = () => {
    const offset = (1 - progress) * distance;
    switch (direction) {
      case 'up': return `translateY(${offset}px)`;
      case 'down': return `translateY(${-offset}px)`;
      case 'left': return `translateX(${offset}px)`;
      case 'right': return `translateX(${-offset}px)`;
    }
  };

  return (
    <div
      style={{
        transform: getTransform(),
        opacity: Math.min(1, Math.max(0, progress)),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
