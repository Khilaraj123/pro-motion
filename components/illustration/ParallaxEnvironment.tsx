import React from 'react';

export interface ParallaxPlane {
  id: string;
  depthFactor: number; // e.g. 0.1 for deep sky, 0.4 for mountains, 1.0 for horizon, 1.5 for foreground
  content: React.ReactNode;
  opacity?: number;
}

export interface ParallaxEnvironmentProps {
  cameraX?: number;
  cameraY?: number;
  planes: ParallaxPlane[];
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
}

/**
 * ParallaxEnvironment: Multi-layer vector environments where planes drift
 * at rates proportional to their virtual camera depth distance.
 */
export const ParallaxEnvironment: React.FC<ParallaxEnvironmentProps> = ({
  cameraX = 0,
  cameraY = 0,
  planes,
  width = 1920,
  height = 1080,
  style,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {planes.map((plane) => {
        const offsetX = -cameraX * plane.depthFactor;
        const offsetY = -cameraY * plane.depthFactor;

        return (
          <div
            key={plane.id}
            style={{
              position: 'absolute',
              inset: 0,
              transform: `translate3d(${offsetX}px, ${offsetY}px, 0)`,
              opacity: plane.opacity ?? 1,
              willChange: 'transform',
            }}
          >
            {plane.content}
          </div>
        );
      })}
    </div>
  );
};
