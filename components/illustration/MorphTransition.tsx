import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface MorphTransitionProps {
  progress?: number;
  startFrame?: number;
  durationInFrames?: number;
  fromShape: React.ReactNode;
  toShape: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * MorphTransition: Cross-morph one visual shape/illustration into another
 * with scale compensation and opacity crossfade.
 */
export const MorphTransition: React.FC<MorphTransitionProps> = ({
  progress,
  startFrame = 0,
  durationInFrames = 30,
  fromShape,
  toShape,
  style,
}) => {
  const frame = useCurrentFrame();

  const p = progress !== undefined
    ? progress
    : interpolate(frame - startFrame, [0, durationInFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const scaleA = interpolate(p, [0, 1], [1, 0.8]);
  const opacityA = interpolate(p, [0, 0.6], [1, 0]);

  const scaleB = interpolate(p, [0, 1], [0.8, 1]);
  const opacityB = interpolate(p, [0.4, 1], [0, 1]);

  return (
    <div style={{ position: 'relative', display: 'inline-block', ...style }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scaleA})`,
          opacity: opacityA,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {fromShape}
      </div>

      <div
        style={{
          transform: `scale(${scaleB})`,
          opacity: opacityB,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {toShape}
      </div>
    </div>
  );
};
