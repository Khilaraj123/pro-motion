import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface Particle {
  x: number;
  y: number;
  radius: number;
  color: string;
  speed: number;
  twinklePhase?: number;
}

export interface ParticleFieldProps {
  count?: number;
  width?: number;
  height?: number;
  palette?: string[];
  fieldSpeed?: number;
  style?: React.CSSProperties;
}

/**
 * ParticleField: Stars, cosmic dust, floating embers, and micro-particles
 * with twinkle cycles and drift velocity.
 */
export const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 60,
  width = 1920,
  height = 1080,
  palette = ['#FFFFFF', '#38BDF8', '#F59E0B', '#E0F2FE'],
  fieldSpeed = 0.5,
  style,
}) => {
  const frame = useCurrentFrame();

  // Deterministic pseudo-random generation based on index
  const particles: Particle[] = React.useMemo(() => {
    const list: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const seedX = (Math.sin(i * 991.1) + 1) / 2;
      const seedY = (Math.cos(i * 443.7) + 1) / 2;
      const seedR = (Math.sin(i * 123.4) + 1) / 2;

      list.push({
        x: seedX * width,
        y: seedY * height,
        radius: 1 + seedR * 2.5,
        color: palette[i % palette.length],
        speed: 0.2 + seedR * 0.8,
        twinklePhase: i * 0.4,
      });
    }
    return list;
  }, [count, width, height, palette]);

  return (
    <svg
      width={width}
      height={height}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {particles.map((pt, i) => {
        // Vertical drift
        const currentY = (pt.y + frame * pt.speed * fieldSpeed) % height;
        // Twinkle sinusoidal brightness
        const twinkle = (Math.sin(frame * 0.1 + (pt.twinklePhase || 0)) + 1) / 2;
        const opacity = 0.3 + twinkle * 0.7;

        return (
          <circle
            key={i}
            cx={pt.x}
            cy={currentY}
            r={pt.radius}
            fill={pt.color}
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
};
