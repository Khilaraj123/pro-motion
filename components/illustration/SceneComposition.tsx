import React from 'react';

export interface SceneCompositionProps {
  background?: React.ReactNode;
  environment?: React.ReactNode;
  hero?: React.ReactNode;
  particles?: React.ReactNode;
  foreground?: React.ReactNode;
  ui?: React.ReactNode;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/**
 * SceneComposition: Combines environment, hero illustration,
 * particles, foreground planes, and UI/typography into a coherent stage.
 */
export const SceneComposition: React.FC<SceneCompositionProps> = ({
  background,
  environment,
  hero,
  particles,
  foreground,
  ui,
  width = 1920,
  height = 1080,
  style,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: '#020204',
        ...style,
      }}
    >
      {/* 1. Deep Background Layer */}
      {background && <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>{background}</div>}

      {/* 2. Parallax Environment Layer */}
      {environment && <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>{environment}</div>}

      {/* 3. Ambient Particles (Background) */}
      {particles && <div style={{ position: 'absolute', inset: 0, zIndex: 15 }}>{particles}</div>}

      {/* 4. Hero Subject Illustration */}
      {hero && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {hero}
        </div>
      )}

      {/* 5. Foreground Layer */}
      {foreground && <div style={{ position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none' }}>{foreground}</div>}

      {/* 6. Text, Badges, & HUD UI */}
      {ui && <div style={{ position: 'absolute', inset: 0, zIndex: 40 }}>{ui}</div>}
    </div>
  );
};
