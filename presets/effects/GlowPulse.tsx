import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface GlowPulseProps {
  children: React.ReactNode;
  color?: string;
  minBloom?: number;
  maxBloom?: number;
  frequency?: number;
  style?: React.CSSProperties;
}

export const GlowPulse: React.FC<GlowPulseProps> = ({
  children,
  color = '#38BDF8',
  minBloom = 8,
  maxBloom = 24,
  frequency = 0.08,
  style,
}) => {
  const frame = useCurrentFrame();
  const sin = (Math.sin(frame * frequency) + 1) / 2; // 0 to 1
  const currentRadius = minBloom + sin * (maxBloom - minBloom);

  return (
    <div
      style={{
        filter: `drop-shadow(0 0 ${currentRadius}px ${color})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
