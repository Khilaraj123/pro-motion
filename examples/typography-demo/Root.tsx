import React from 'react';
import { Composition } from 'remotion';
import { TypographyTemplate } from '../../templates/typography-driven/TypographyTemplate';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TypographyDemo"
        component={TypographyTemplate}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
