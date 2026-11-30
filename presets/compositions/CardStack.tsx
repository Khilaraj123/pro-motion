import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SMOOTH } from '../springs';

export interface CardStackProps {
  cards: React.ReactNode[];
  delay?: number;
  stagger?: number;
  offsetY?: number;
  scaleStep?: number;
}

export const CardStack: React.FC<CardStackProps> = ({
  cards,
  delay = 0,
  stagger = 6,
  offsetY = 24,
  scaleStep = 0.05,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {cards.map((card, i) => {
        const itemDelay = delay + i * stagger;
        const progress = spring({
          frame: frame - itemDelay,
          fps,
          config: SPRING_SMOOTH,
        });

        const targetY = i * offsetY;
        const currentY = (1 - progress) * 120 + targetY;
        const currentScale = (1 - (cards.length - 1 - i) * scaleStep) * progress;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '100%',
              transform: `translateY(${currentY}px) scale(${currentScale})`,
              opacity: Math.min(1, Math.max(0, progress)),
              zIndex: i,
            }}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
};
