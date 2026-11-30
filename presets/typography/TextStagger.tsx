import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SNAPPY, SpringConfig } from '../springs';

export interface TextStaggerProps {
  text: string;
  delay?: number;
  staggerFrames?: number;
  mode?: 'word' | 'char';
  springConfig?: SpringConfig;
  style?: React.CSSProperties;
  tokenStyle?: React.CSSProperties;
}

export const TextStagger: React.FC<TextStaggerProps> = ({
  text,
  delay = 0,
  staggerFrames = 2,
  mode = 'word',
  springConfig = SPRING_SNAPPY,
  style,
  tokenStyle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tokens = mode === 'word' ? text.split(' ') : text.split('');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: mode === 'word' ? '0.3em' : '0.02em', ...style }}>
      {tokens.map((tok, i) => {
        const itemDelay = delay + i * staggerFrames;
        const progress = spring({
          frame: frame - itemDelay,
          fps,
          config: springConfig,
        });

        const y = (1 - progress) * 30;
        const opacity = Math.min(1, Math.max(0, progress));

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              transform: `translateY(${y}px) scale(${0.8 + 0.2 * progress})`,
              opacity,
              ...tokenStyle,
            }}
          >
            {tok}
          </span>
        );
      })}
    </div>
  );
};
