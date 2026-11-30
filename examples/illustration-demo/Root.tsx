import React from 'react';
import { Composition } from 'remotion';
import { BlackHoleClip } from '../../templates/illustration-explainer/BlackHoleClip';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BlackHoleClip"
        component={BlackHoleClip}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
