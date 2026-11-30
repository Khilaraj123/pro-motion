import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface ProgressBarProps {
  progress?: number; // 0 to 1 (if manually provided)
  startFrame?: number;
  durationInFrames?: number;
  width?: number | string;
  height?: number;
  barColor?: string;
  trackColor?: string;
  borderRadius?: number;
  style?: React.CSSProperties;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  startFrame = 0,
  durationInFrames = 60,
  width = '100%',
  height = 8,
  barColor = '#38BDF8',
  trackColor = '#1E293B',
  borderRadius = 4,
  style,
}) => {
  const frame = useCurrentFrame();

  const pct = progress !== undefined
    ? progress
    : interpolate(frame - startFrame, [0, durationInFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: trackColor,
        borderRadius,
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: barColor,
          transform: `scaleX(${pct})`,
          transformOrigin: 'left center',
          transition: 'none',
        }}
      />
    </div>
  );
};
