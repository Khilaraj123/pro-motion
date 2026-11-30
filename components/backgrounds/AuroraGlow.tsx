import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface AuroraGlowProps {
  primaryColor?: string;
  secondaryColor?: string;
  intensity?: number;
}

export const AuroraGlow: React.FC<AuroraGlowProps> = ({
  primaryColor = '#3B82F6',
  secondaryColor = '#8B5CF6',
  intensity = 0.25,
}) => {
  const frame = useCurrentFrame();
  const t = frame * 0.02;

  const x1 = 30 + Math.sin(t) * 15;
  const y1 = 40 + Math.cos(t * 0.8) * 15;

  const x2 = 70 + Math.cos(t * 1.1) * 15;
  const y2 = 60 + Math.sin(t * 0.9) * 15;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: intensity,
        filter: 'blur(80px)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: `${x1}%`,
          top: `${y1}%`,
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          backgroundColor: primaryColor,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${x2}%`,
          top: `${y2}%`,
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          backgroundColor: secondaryColor,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  );
};
