import React from 'react';

export interface ScanlineMeshProps {
  opacity?: number;
  lineHeight?: number;
}

export const ScanlineMesh: React.FC<ScanlineMeshProps> = ({
  opacity = 0.12,
  lineHeight = 4,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity,
        background: `repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0px, rgba(0, 0, 0, 0.4) 1px, transparent 1px, transparent ${lineHeight}px)`,
        zIndex: 99,
      }}
    />
  );
};
