import React from 'react';

export interface CameraControllerProps {
  x?: number;
  y?: number;
  zoom?: number;
  tilt?: number; // rotateZ degrees
  shake?: number; // pixel shake amplitude
  frame?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * CameraController: High-precision camera container for zoom, pan,
 * cinematic tilt, and micro-shake vibrations.
 */
export const CameraController: React.FC<CameraControllerProps> = ({
  x = 0,
  y = 0,
  zoom = 1,
  tilt = 0,
  shake = 0,
  frame = 0,
  children,
  style,
}) => {
  const shakeX = shake > 0 ? (Math.sin(frame * 1.3) + Math.cos(frame * 2.1)) * 0.5 * shake : 0;
  const shakeY = shake > 0 ? (Math.cos(frame * 1.7) + Math.sin(frame * 2.5)) * 0.5 * shake : 0;

  const totalX = -(x + shakeX);
  const totalY = -(y + shakeY);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transformOrigin: '50% 50%',
          transform: `scale(${zoom}) translate(${totalX}px, ${totalY}px) rotate(${tilt}deg)`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};
