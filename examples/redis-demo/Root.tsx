import React from 'react';
import { Composition } from 'remotion';
import { RedisExplainer } from './RedisExplainer';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RedisExplainer"
      component={RedisExplainer}
      durationInFrames={450}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
