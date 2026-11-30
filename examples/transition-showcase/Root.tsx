import React from 'react';
import { Composition, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { ShutterTransition, ZoomPushTransition } from '../../components';

const SceneA: React.FC = () => (
  <div style={{ width: '100%', height: '100%', backgroundColor: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <h1 style={{ color: '#38BDF8', fontSize: '64px', fontWeight: 800 }}>SCENE A: INGRESS</h1>
  </div>
);

const SceneB: React.FC = () => (
  <div style={{ width: '100%', height: '100%', backgroundColor: '#1E1B4B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <h1 style={{ color: '#A855F7', fontSize: '64px', fontWeight: 800 }}>SCENE B: MIDDLEWARE</h1>
  </div>
);

export const TransitionShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const transitionProgress = interpolate(frame, [45, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative' }}>
      <ZoomPushTransition
        progress={transitionProgress}
        sceneA={<SceneA />}
        sceneB={<SceneB />}
      />
      {frame >= 45 && frame <= 75 && (
        <ShutterTransition progress={transitionProgress} strips={8} />
      )}
    </div>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TransitionShowcase"
      component={TransitionShowcase}
      durationInFrames={120}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
