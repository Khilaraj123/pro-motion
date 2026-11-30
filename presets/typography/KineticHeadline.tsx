import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SNAPPY } from '../springs';

export interface KineticHeadlineProps {
  title: string;
  subtitle?: string;
  delay?: number;
  highlightWords?: string[];
  highlightColor?: string;
}

export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  title,
  subtitle,
  delay = 0,
  highlightWords = [],
  highlightColor = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - delay,
    fps,
    config: SPRING_SNAPPY,
  });

  const subtitleOpacity = interpolate(frame - (delay + 15), [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const words = title.split(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ overflow: 'hidden' }}>
        <h1
          style={{
            margin: 0,
            fontSize: '72px',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            color: '#FFFFFF',
            transform: `translateY(${(1 - titleSpring) * 100}%)`,
          }}
        >
          {words.map((w, idx) => {
            const isHighlight = highlightWords.includes(w.replace(/[^a-zA-Z0-9]/g, ''));
            return (
              <span
                key={idx}
                style={{
                  color: isHighlight ? highlightColor : '#FFFFFF',
                  marginRight: '0.28em',
                  display: 'inline-block',
                }}
              >
                {w}
              </span>
            );
          })}
        </h1>
      </div>

      {subtitle && (
        <div style={{ opacity: subtitleOpacity, transform: `translateY(${(1 - subtitleOpacity) * 10}px)` }}>
          <p
            style={{
              margin: 0,
              fontSize: '24px',
              fontWeight: 500,
              color: '#94A3B8',
              letterSpacing: '-0.01em',
            }}
          >
            {subtitle}
          </p>
        </div>
      )}
    </div>
  );
};
