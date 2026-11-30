import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface DrawSVGProps {
  d: string;
  pathLength: number;
  startFrame?: number;
  durationInFrames?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  strokeDasharray?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const DrawSVG: React.FC<DrawSVGProps> = ({
  d,
  pathLength,
  startFrame = 0,
  durationInFrames = 30,
  stroke = '#38BDF8',
  strokeWidth = 2.5,
  fill = 'none',
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - startFrame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dashOffset = pathLength * (1 - progress);

  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={pathLength}
      strokeDashoffset={dashOffset}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    />
  );
};
