import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface ChromaticAberrationProps {
  offset?: number;
  triggerFrame?: number;
  duration?: number;
  children: React.ReactNode;
}

export const ChromaticAberration: React.FC<ChromaticAberrationProps> = ({
  offset = 4,
  triggerFrame = 0,
  duration = 6,
  children,
}) => {
  const frame = useCurrentFrame();
  const isActive = frame >= triggerFrame && frame < triggerFrame + duration;

  if (!isActive) {
    return <>{children}</>;
  }

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* Red channel shifted left */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${-offset}px)`,
          filter: 'drop-shadow(0 0 2px rgba(255, 0, 0, 0.7))',
          mixBlendMode: 'screen',
          opacity: 0.8,
          pointerEvents: 'none',
        }}
      >
        {children}
      </div>

      {/* Blue channel shifted right */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${offset}px)`,
          filter: 'drop-shadow(0 0 2px rgba(0, 200, 255, 0.7))',
          mixBlendMode: 'screen',
          opacity: 0.8,
          pointerEvents: 'none',
        }}
      >
        {children}
      </div>

      {/* Base */}
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
};
