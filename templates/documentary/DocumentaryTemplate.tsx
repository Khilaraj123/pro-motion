import React from 'react';
import { Sequence, useCurrentFrame, interpolate } from 'remotion';
import { GridBackground, EditorialTitle, GlassCard } from '../../components';
import { FadeIn, SlideIn, VirtualCamera, FilmGrain } from '../../presets';

/**
 * Editorial Documentary Essay Template
 * 600 Frames @ 30 FPS (20 Seconds)
 * Style: Swiss Minimal / Historical Retrospective
 */
export const DocumentaryTemplate: React.FC<{
  chapterTitle?: string;
  quote?: string;
  author?: string;
}> = ({
  chapterTitle = 'CHAPTER I: THE ARCHITECTURE OF TRUST',
  quote = '"Simplicity is prerequisite for reliability."',
  author = 'Edsger W. Dijkstra, 1970',
}) => {
  const frame = useCurrentFrame();
  const panY = interpolate(frame, [0, 600], [0, 60]);

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#0C0D10', position: 'relative', overflow: 'hidden' }}>
      <GridBackground type="lines" gridSize={80} color="rgba(255, 255, 255, 0.04)" />
      <FilmGrain opacity={0.08} />

      <VirtualCamera y={panY}>
        <Sequence from={0} durationInFrames={600}>
          <div style={{ position: 'absolute', inset: 0, padding: '120px 160px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <SlideIn direction="down" distance={40} delay={10}>
              <span style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.2em', color: '#EF4444' }}>
                {chapterTitle}
              </span>
            </SlideIn>

            <FadeIn delay={30} durationInFrames={40}>
              <div style={{ maxWidth: '1100px' }}>
                <h1 style={{ fontSize: '64px', fontWeight: 800, color: '#F1ECE1', lineHeight: 1.25, letterSpacing: '-0.02em', margin: 0 }}>
                  {quote}
                </h1>
                <p style={{ fontSize: '20px', color: '#94A3B8', marginTop: '24px', fontStyle: 'italic' }}>
                  — {author}
                </p>
              </div>
            </FadeIn>

            <SlideIn direction="up" distance={30} delay={60}>
              <div style={{ display: 'flex', gap: '40px', borderTop: '1px solid #27272A', paddingTop: '20px' }}>
                <span style={{ fontSize: '12px', color: '#71717A', fontFamily: 'monospace' }}>ARCHIVAL FOOTAGE :: MONOCHROME</span>
                <span style={{ fontSize: '12px', color: '#71717A', fontFamily: 'monospace' }}>SEC. 04 / PROPOSITION</span>
              </div>
            </SlideIn>
          </div>
        </Sequence>
      </VirtualCamera>
    </div>
  );
};
