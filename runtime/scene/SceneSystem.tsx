import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type SceneTransitionType =
  | 'cut'
  | 'fade'
  | 'cross-dissolve'
  | 'wipe'
  | 'zoom'
  | 'match-cut'
  | 'camera-driven'
  | 'object-driven'
  | 'morph'
  | 'parallax'
  | '2d-to-3d'
  | '3d-to-2d';

// ============================================================================
// 1. SceneTransition: Seekable, Deterministic Multi-Style Transition Engine
// ============================================================================
export interface SceneTransitionProps {
  type: SceneTransitionType;
  progress: number; // 0 (outgoing) -> 1 (incoming)
  outgoing?: React.ReactNode;
  incoming?: React.ReactNode;
  accentColor?: string;
  width?: number;
  height?: number;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  type,
  progress,
  outgoing,
  incoming,
  accentColor = '#00ADD8',
  width = 1920,
  height = 1080,
}) => {
  const p = Math.max(0, Math.min(1, progress));

  if (type === 'cut') {
    return <div style={{ position: 'relative', width, height, overflow: 'hidden' }}>{p < 0.5 ? outgoing : incoming}</div>;
  }

  if (type === 'fade') {
    const showIncoming = p >= 0.5;
    const opacity = showIncoming ? (p - 0.5) * 2 : 1 - p * 2;
    return (
      <div style={{ position: 'relative', width, height, overflow: 'hidden', backgroundColor: '#020204' }}>
        <div style={{ position: 'absolute', inset: 0, opacity }}>{showIncoming ? incoming : outgoing}</div>
      </div>
    );
  }

  if (type === 'cross-dissolve' || type === 'morph') {
    const scaleOut = type === 'morph' ? 1 + p * 0.08 : 1;
    const scaleIn = type === 'morph' ? 0.92 + p * 0.08 : 1;
    return (
      <div style={{ position: 'relative', width, height, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - p, transform: `scale(${scaleOut})` }}>{outgoing}</div>
        <div style={{ position: 'absolute', inset: 0, opacity: p, transform: `scale(${scaleIn})` }}>{incoming}</div>
      </div>
    );
  }

  if (type === 'wipe' || type === 'object-driven') {
    const wipePct = p * 100;
    return (
      <div style={{ position: 'relative', width, height, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>{outgoing}</div>
        <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - wipePct}% 0 0)` }}>{incoming}</div>
        {type === 'object-driven' && p > 0.02 && p < 0.98 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${wipePct}%`,
              width: 14,
              backgroundColor: accentColor,
              boxShadow: `0 0 28px ${accentColor}`,
              transform: 'translateX(-50%)',
              zIndex: 50,
            }}
          />
        )}
      </div>
    );
  }

  if (type === 'zoom' || type === '2d-to-3d' || type === '3d-to-2d') {
    const outScale = interpolate(p, [0, 1], [1, type === '3d-to-2d' ? 0.85 : 1.35]);
    const inScale = interpolate(p, [0, 1], [type === '2d-to-3d' ? 0.75 : 1.25, 1]);
    return (
      <div style={{ position: 'relative', width, height, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - p, transform: `scale(${outScale})` }}>{outgoing}</div>
        <div style={{ position: 'absolute', inset: 0, opacity: p, transform: `scale(${inScale})` }}>{incoming}</div>
      </div>
    );
  }

  // camera-driven / parallax / match-cut
  const shiftOut = -p * width * (type === 'parallax' ? 0.6 : 1);
  const shiftIn = (1 - p) * width * (type === 'parallax' ? 0.6 : 1);
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: type === 'match-cut' ? 1 - p : 1, transform: `translate3d(${shiftOut}px, 0, 0)` }}>
        {outgoing}
      </div>
      <div style={{ position: 'absolute', inset: 0, opacity: type === 'match-cut' ? p : 1, transform: `translate3d(${shiftIn}px, 0, 0)` }}>
        {incoming}
      </div>
    </div>
  );
};

// ============================================================================
// 2. SceneDirector: Multi-Scene Timeline Coordinator with Continuity
// ============================================================================
export interface DirectedScene {
  id: string;
  startFrame: number;
  endFrame: number;
  transitionIn?: SceneTransitionType;
  transitionFrames?: number;
  render: (localFrame: number) => React.ReactNode;
}

export const SceneDirector: React.FC<{
  scenes: DirectedScene[];
  width?: number;
  height?: number;
}> = ({ scenes, width = 1920, height = 1080 }) => {
  const frame = useCurrentFrame();

  const currentIdx = scenes.findIndex((s) => frame >= s.startFrame && frame < s.endFrame);
  const activeIdx = currentIdx === -1 ? scenes.length - 1 : currentIdx;
  const active = scenes[activeIdx];
  const prev = activeIdx > 0 ? scenes[activeIdx - 1] : undefined;

  const transFrames = active.transitionFrames ?? 18;
  const localFrame = frame - active.startFrame;

  if (prev && active.transitionIn && localFrame < transFrames) {
    const progress = localFrame / Math.max(1, transFrames);
    return (
      <SceneTransition
        type={active.transitionIn}
        progress={progress}
        outgoing={prev.render(prev.endFrame - prev.startFrame)}
        incoming={active.render(localFrame)}
        width={width}
        height={height}
      />
    );
  }

  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden' }}>
      {active.render(localFrame)}
    </div>
  );
};

// ============================================================================
// 3. AnimatedProp: Deterministic Interactive 2D Prop
// ============================================================================
export interface AnimatedPropProps {
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  bobAmplitude?: number;
  bobSpeed?: number;
  children: React.ReactNode;
}

export const AnimatedProp: React.FC<AnimatedPropProps> = ({
  x,
  y,
  rotation = 0,
  scale = 1,
  bobAmplitude = 0,
  bobSpeed = 0.08,
  children,
}) => {
  const frame = useCurrentFrame();
  const dy = bobAmplitude > 0 ? Math.sin(frame * bobSpeed) * bobAmplitude : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + dy,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
        pointerEvents: 'none',
      }}
    >
      {children}
    </div>
  );
};
