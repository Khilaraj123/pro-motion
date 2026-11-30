import React from 'react';
import { Sequence } from 'remotion';
import { GridBackground } from '../../components';
import { TextStagger, SlideIn, GlowPulse } from '../../presets';

/**
 * Kinetic Typography Template
 * 450 Frames @ 30 FPS (15 Seconds)
 * High-impact text-first statements
 */
export const TypographyTemplate: React.FC<{
  hookStatement?: string;
  supportingStatement?: string;
}> = ({
  hookStatement = 'PERFORMANCE IS NOT AN ACCIDENT.',
  supportingStatement = 'It is engineered into every byte, every allocation, and every socket.',
}) => {
  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#000000', position: 'relative', overflow: 'hidden' }}>
      <GridBackground type="dots" gridSize={60} color="rgba(255, 255, 255, 0.05)" />

      <div style={{ position: 'absolute', inset: 0, padding: '120px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <GlowPulse color="#38BDF8" minBloom={10} maxBloom={30}>
          <TextStagger
            text={hookStatement}
            delay={10}
            staggerFrames={3}
            mode="word"
            tokenStyle={{
              fontSize: '84px',
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
            }}
          />
        </GlowPulse>

        <SlideIn direction="up" distance={50} delay={40}>
          <p style={{ fontSize: '28px', color: '#94A3B8', maxWidth: '900px', marginTop: '36px', lineHeight: 1.5 }}>
            {supportingStatement}
          </p>
        </SlideIn>
      </div>
    </div>
  );
};
