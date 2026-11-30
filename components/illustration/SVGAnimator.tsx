import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface SVGPathAnimation {
  d: string;
  pathLength: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  startFrame?: number;
  durationInFrames?: number;
}

export interface SVGAnimatorProps {
  viewBox?: string;
  paths: SVGPathAnimation[];
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
}

/**
 * SVGAnimator: Animate multiple SVG paths with individual draw-on timings,
 * stroke dash interpolation, and morphing stroke weights.
 */
export const SVGAnimator: React.FC<SVGAnimatorProps> = ({
  viewBox = '0 0 800 600',
  paths,
  width = '100%',
  height = '100%',
  style,
}) => {
  const frame = useCurrentFrame();

  return (
    <svg
      viewBox={viewBox}
      style={{
        width,
        height,
        display: 'block',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {paths.map((p, i) => {
        const start = p.startFrame ?? 0;
        const dur = p.durationInFrames ?? 30;

        const progress = interpolate(frame - start, [0, dur], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        const offset = p.pathLength * (1 - progress);

        return (
          <path
            key={i}
            d={p.d}
            fill={p.fill || 'none'}
            stroke={p.stroke || '#38BDF8'}
            strokeWidth={p.strokeWidth || 2}
            strokeDasharray={p.pathLength}
            strokeDashoffset={offset}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
};
