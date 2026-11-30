import React from 'react';

export interface ParallaxLayerProps {
  factor?: number; // e.g. 0.2 for deep background, 1.0 for midground, 1.8 for foreground
  cameraX?: number;
  cameraY?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  factor = 1.0,
  cameraX = 0,
  cameraY = 0,
  children,
  style,
}) => {
  const offsetX = -cameraX * factor;
  const offsetY = -cameraY * factor;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate3d(${offsetX}px, ${offsetY}px, 0)`,
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
