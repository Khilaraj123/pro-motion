import React from 'react';

export interface VirtualCameraProps {
  x?: number;
  y?: number;
  zoom?: number;
  rotate?: number;
  width?: number;
  height?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const VirtualCamera: React.FC<VirtualCameraProps> = ({
  x = 0,
  y = 0,
  zoom = 1,
  rotate = 0,
  width = 1920,
  height = 1080,
  children,
  style,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transformOrigin: '50% 50%',
          transform: `scale(${zoom}) translate(${-x}px, ${-y}px) rotate(${rotate}deg)`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};
