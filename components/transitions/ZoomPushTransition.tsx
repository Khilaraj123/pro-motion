import React from 'react';
import { interpolate } from 'remotion';

export interface ZoomPushTransitionProps {
  progress: number; // 0 to 1
  sceneA: React.ReactNode;
  sceneB: React.ReactNode;
}

export const ZoomPushTransition: React.FC<ZoomPushTransitionProps> = ({
  progress,
  sceneA,
  sceneB,
}) => {
  const scaleA = interpolate(progress, [0, 1], [1, 5]);
  const opacityA = interpolate(progress, [0, 0.6], [1, 0]);

  const scaleB = interpolate(progress, [0, 1], [0.3, 1]);
  const opacityB = interpolate(progress, [0.4, 1], [0, 1]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scaleA})`,
          opacity: opacityA,
          transformOrigin: '50% 50%',
        }}
      >
        {sceneA}
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scaleB})`,
          opacity: opacityB,
          transformOrigin: '50% 50%',
        }}
      >
        {sceneB}
      </div>
    </div>
  );
};
