import React from 'react';

export interface GridBackgroundProps {
  type?: 'dots' | 'isometric' | 'lines';
  gridSize?: number;
  dotSize?: number;
  color?: string;
  backgroundColor?: string;
  vignette?: boolean;
}

export const GridBackground: React.FC<GridBackgroundProps> = ({
  type = 'dots',
  gridSize = 40,
  dotSize = 1.5,
  color = 'rgba(255, 255, 255, 0.12)',
  backgroundColor = '#0B0F19',
  vignette = true,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {type === 'dots' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(${color} ${dotSize}px, transparent ${dotSize}px)`,
            backgroundSize: `${gridSize}px ${gridSize}px`,
          }}
        />
      )}

      {type === 'lines' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
            backgroundSize: `${gridSize}px ${gridSize}px`,
          }}
        />
      )}

      {vignette && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 50%, transparent 40%, rgba(5, 7, 12, 0.85) 100%)',
          }}
        />
      )}
    </div>
  );
};
