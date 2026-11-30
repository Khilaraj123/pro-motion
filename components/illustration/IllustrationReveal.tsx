import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_BOUNCY, SpringConfig } from '../../presets/springs';

export interface IllustrationPart {
  id: string;
  element: React.ReactNode;
  delayOffset?: number; // relative frame delay
  initialY?: number;
  initialScale?: number;
}

export interface IllustrationRevealProps {
  parts: IllustrationPart[];
  startFrame?: number;
  staggerFrames?: number;
  springConfig?: SpringConfig;
  style?: React.CSSProperties;
}

/**
 * IllustrationReveal: Reveal complex illustrations progressively,
 * part-by-part with staggered spring entrances.
 */
export const IllustrationReveal: React.FC<IllustrationRevealProps> = ({
  parts,
  startFrame = 0,
  staggerFrames = 4,
  springConfig = SPRING_BOUNCY,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: 'relative', ...style }}>
      {parts.map((pt, i) => {
        const itemDelay = startFrame + (pt.delayOffset ?? i * staggerFrames);
        const progress = spring({
          frame: frame - itemDelay,
          fps,
          config: springConfig,
        });

        const initY = pt.initialY ?? 30;
        const initScale = pt.initialScale ?? 0.6;

        const y = (1 - progress) * initY;
        const scale = initScale + (1 - initScale) * progress;

        return (
          <div
            key={pt.id}
            id={`reveal-${pt.id}`}
            style={{
              transform: `translateY(${y}px) scale(${scale})`,
              opacity: Math.min(1, Math.max(0, progress)),
              transition: 'none',
            }}
          >
            {pt.element}
          </div>
        );
      })}
    </div>
  );
};
