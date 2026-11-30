import React from 'react';
import { interpolate } from 'remotion';

export interface ShutterTransitionProps {
  progress: number; // 0 to 1
  strips?: number;
  color?: string;
}

export const ShutterTransition: React.FC<ShutterTransitionProps> = ({
  progress,
  strips = 6,
  color = '#0B0F19',
}) => {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', pointerEvents: 'none', zIndex: 100 }}>
      {Array.from({ length: strips }).map((_, i) => {
        const stripDelay = (i / strips) * 0.3;
        const stripProgress = Math.min(1, Math.max(0, (progress - stripDelay) / 0.7));
        const y = interpolate(stripProgress, [0, 0.5, 1], [-100, 0, 100]);

        return (
          <div
            key={i}
            style={{
              flex: 1,
              backgroundColor: color,
              borderRight: '1px solid rgba(255, 255, 255, 0.05)',
              transform: `translateY(${y}%)`,
            }}
          />
        );
      })}
    </div>
  );
};
