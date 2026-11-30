import React from 'react';
import { Composition } from 'remotion';
import { HttpRequestExplainer } from '../../templates/technical-explainer/HttpRequestExplainer';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HttpRequestExplainer"
        component={HttpRequestExplainer}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
