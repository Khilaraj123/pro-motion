import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SMOOTH } from '../../presets/springs';

export interface EditorialTitleProps {
  figureNumber?: string;
  category?: string;
  headline: string;
  delay?: number;
  width?: number | string;
}

export const EditorialTitle: React.FC<EditorialTitleProps> = ({
  figureNumber = 'FIG. 01',
  category = 'ARCHITECTURE PIPELINE',
  headline,
  delay = 0,
  width = '100%',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - delay,
    fps,
    config: SPRING_SMOOTH,
  });

  const ruleProgress = interpolate(frame - (delay + 5), [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width, display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: ruleProgress }}>
        <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.15em', color: '#38BDF8' }}>
          [{figureNumber}]
        </span>
        <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: '#64748B' }}>
          {category}
        </span>
      </div>

      <div
        style={{
          height: '1px',
          backgroundColor: '#334155',
          transform: `scaleX(${ruleProgress})`,
          transformOrigin: 'left',
        }}
      />

      <div style={{ overflow: 'hidden', paddingTop: '4px' }}>
        <h2
          style={{
            margin: 0,
            fontSize: '48px',
            fontWeight: 800,
            color: '#F8FAFC',
            letterSpacing: '-0.02em',
            transform: `translateY(${(1 - titleSpring) * 100}%)`,
          }}
        >
          {headline}
        </h2>
      </div>
    </div>
  );
};
