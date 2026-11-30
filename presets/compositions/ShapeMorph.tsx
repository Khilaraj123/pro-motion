import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface ShapeMorphProps {
  progress?: number;
  startFrame?: number;
  durationInFrames?: number;
  fromBorderRadius?: number | string;
  toBorderRadius?: number | string;
  fromWidth?: number;
  toWidth?: number;
  fromHeight?: number;
  toHeight?: number;
  fromColor?: string;
  toColor?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const ShapeMorph: React.FC<ShapeMorphProps> = ({
  progress,
  startFrame = 0,
  durationInFrames = 30,
  fromBorderRadius = 8,
  toBorderRadius = 40,
  fromWidth = 100,
  toWidth = 240,
  fromHeight = 100,
  toHeight = 80,
  fromColor = '#38BDF8',
  toColor = '#10B981',
  children,
  style,
}) => {
  const frame = useCurrentFrame();

  const p = progress !== undefined
    ? progress
    : interpolate(frame - startFrame, [0, durationInFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const width = interpolate(p, [0, 1], [fromWidth, toWidth]);
  const height = interpolate(p, [0, 1], [fromHeight, toHeight]);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: interpolate(p, [0, 1], [Number(fromBorderRadius), Number(toBorderRadius)]),
        backgroundColor: p > 0.5 ? toColor : fromColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        transition: 'background-color 0.3s ease',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
