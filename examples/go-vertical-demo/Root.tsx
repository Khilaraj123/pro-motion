import React from 'react';
import { Composition } from 'remotion';
import { GoVerticalExplainer } from './GoVerticalExplainer';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="GoVerticalExplainer"
      component={GoVerticalExplainer}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
