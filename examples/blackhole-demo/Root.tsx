import React from 'react';
import { Composition } from 'remotion';
import { BlackHoleClip } from '../../templates/illustration-explainer/BlackHoleClip';

/**
 * 20-Second Black Hole Explainer using custom SVG illustrations
 * 600 Frames @ 30 FPS (1920x1080)
 * Style: Illustration-Driven Motion Design
 * Custom SVG Layers: singularity, accretion-disk, relativistic-jet, gravitational-lens
 */
export const BlackHoleExplainer = BlackHoleClip;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BlackHoleExplainer"
      component={BlackHoleExplainer}
      durationInFrames={600}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
