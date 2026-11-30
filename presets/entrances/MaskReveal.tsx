import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SMOOTH, SpringConfig } from '../springs';

export interface MaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'bottom' | 'top' | 'left' | 'right';
  springConfig?: SpringConfig;
  style?: React.CSSProperties;
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  delay = 0,
  direction = 'bottom',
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

  const getTransform = () => {
    const offset = (1 - progress) * 105;
    switch (direction) {
      case 'bottom': return `translateY(${offset}%)`;
      case 'top': return `translateY(${-offset}%)`;
      case 'left': return `translateX(${-offset}%)`;
      case 'right': return `translateX(${offset}%)`;
    }
  };

  return (
    <div style={{ overflow: 'hidden', display: 'inline-block', ...style }}>
      <div style={{ transform: getTransform() }}>
        {children}
      </div>
    </div>
  );
};
