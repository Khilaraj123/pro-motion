import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { PerspectiveCamera } from '@react-three/drei';

export type CinematicShotPreset =
  | 'establishing'
  | 'wide'
  | 'medium'
  | 'close-up'
  | 'extreme-close-up'
  | 'over-the-shoulder'
  | 'tracking'
  | 'orbit'
  | 'reveal'
  | 'push-in'
  | 'pull-back'
  | 'top-down';

export interface CameraShotCue {
  startFrame: number;
  endFrame: number;
  preset: CinematicShotPreset;
  target?: [number, number] | [number, number, number];
  intensity?: number;
}

// ============================================================================
// 1. Camera2D: Pan, Zoom, Dolly, Follow/Tracking & Deterministic Shake
// ============================================================================
export interface Camera2DProps {
  x?: number;
  y?: number;
  zoom?: number;
  tilt?: number;
  shake?: number;
  followTarget?: [number, number];
  followSmoothing?: number;
  viewportWidth?: number;
  viewportHeight?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Camera2D: React.FC<Camera2DProps> = ({
  x = 0,
  y = 0,
  zoom = 1,
  tilt = 0,
  shake = 0,
  followTarget,
  viewportWidth = 1920,
  viewportHeight = 1080,
  children,
  style,
}) => {
  const frame = useCurrentFrame();

  const shakeX = shake > 0 ? (Math.sin(frame * 1.4) + Math.cos(frame * 2.3)) * 0.5 * shake : 0;
  const shakeY = shake > 0 ? (Math.cos(frame * 1.7) + Math.sin(frame * 2.9)) * 0.5 * shake : 0;

  const targetOffsetX = followTarget ? followTarget[0] - viewportWidth / 2 : 0;
  const targetOffsetY = followTarget ? followTarget[1] - viewportHeight / 2 : 0;

  const totalX = -(x + targetOffsetX + shakeX);
  const totalY = -(y + targetOffsetY + shakeY);

  return (
    <div
      style={{
        position: 'relative',
        width: viewportWidth,
        height: viewportHeight,
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transformOrigin: '50% 50%',
          transform: `scale(${zoom}) translate(${totalX}px, ${totalY}px) rotate(${tilt}deg)`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ============================================================================
// 2. Camera3D: Orbit, Dolly, Truck, Pedestal, Crane & Target Tracking
// ============================================================================
export interface Camera3DProps {
  position?: [number, number, number];
  lookAt?: [number, number, number];
  fov?: number;
  orbitSpeed?: number;
  orbitRadius?: number;
  dollyDelta?: [number, number]; // [startZ, endZ]
  truckDelta?: [number, number]; // [startX, endX]
  pedestalDelta?: [number, number]; // [startY, endY]
  duration?: number;
  shake?: number;
}

export const Camera3D: React.FC<Camera3DProps> = ({
  position = [0, 2, 8],
  lookAt = [0, 1, 0],
  fov = 45,
  orbitSpeed = 0,
  orbitRadius,
  dollyDelta,
  truckDelta,
  pedestalDelta,
  duration = 300,
  shake = 0,
}) => {
  const frame = useCurrentFrame();

  const baseZ = dollyDelta
    ? interpolate(frame, [0, duration], dollyDelta, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : position[2];
  const baseX = truckDelta
    ? interpolate(frame, [0, duration], truckDelta, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : position[0];
  const baseY = pedestalDelta
    ? interpolate(frame, [0, duration], pedestalDelta, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : position[1];

  let finalX = baseX;
  let finalZ = baseZ;
  if (orbitSpeed !== 0) {
    const r = orbitRadius ?? Math.hypot(baseX - lookAt[0], baseZ - lookAt[2]);
    const angle = frame * orbitSpeed;
    finalX = lookAt[0] + r * Math.sin(angle);
    finalZ = lookAt[2] + r * Math.cos(angle);
  }

  const shakeX = shake > 0 ? (Math.sin(frame * 0.45) + Math.cos(frame * 0.8)) * shake : 0;
  const shakeY = shake > 0 ? (Math.cos(frame * 0.55) + Math.sin(frame * 0.9)) * shake : 0;

  return (
    <PerspectiveCamera
      makeDefault
      position={[finalX + shakeX, baseY + shakeY, finalZ]}
      fov={fov}
      near={0.1}
      far={1000}
      onUpdate={(cam) => cam.lookAt(lookAt[0], lookAt[1], lookAt[2])}
    />
  );
};

// ============================================================================
// 3. CameraDirector: Intent-based Shot Sequencer for 2D & 3D Cameras
// ============================================================================
export function resolveShot2D(
  shot: CameraShotCue,
  frame: number
): { x: number; y: number; zoom: number; tilt: number; shake: number } {
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const p = Math.min(1, Math.max(0, (frame - shot.startFrame) / dur));
  const tx = (shot.target?.[0] ?? 960) - 960;
  const ty = (shot.target?.[1] ?? 540) - 540;
  const intensity = shot.intensity ?? 1;

  switch (shot.preset) {
    case 'establishing':
    case 'wide':
      return { x: tx * 0.2, y: ty * 0.2, zoom: 0.9, tilt: 0, shake: 0 };
    case 'medium':
      return { x: tx * 0.65, y: ty * 0.65, zoom: 1.25, tilt: 0, shake: 0 };
    case 'close-up':
      return { x: tx, y: ty - 80, zoom: 1.75, tilt: 0, shake: 0.5 * intensity };
    case 'extreme-close-up':
      return { x: tx, y: ty - 120, zoom: 2.35, tilt: -1.5, shake: 1.2 * intensity };
    case 'over-the-shoulder':
      return { x: tx - 140, y: ty - 40, zoom: 1.5, tilt: 2, shake: 0 };
    case 'tracking':
      return { x: tx, y: ty * 0.4, zoom: 1.15, tilt: 0, shake: 0.8 * intensity };
    case 'push-in':
      return { x: tx * p, y: ty * p, zoom: 1 + 0.65 * p * intensity, tilt: 0, shake: 0 };
    case 'pull-back':
      return { x: tx * (1 - p), y: ty * (1 - p), zoom: 1.65 - 0.65 * p * intensity, tilt: 0, shake: 0 };
    case 'reveal':
      return { x: -160 * (1 - p) + tx * p, y: ty * p, zoom: 1.3 - 0.3 * p, tilt: 0, shake: 0 };
    case 'top-down':
      return { x: tx, y: ty - 120, zoom: 1.1, tilt: 0, shake: 0 };
    case 'orbit':
    default:
      return { x: tx + Math.sin(p * Math.PI) * 90, y: ty, zoom: 1.2, tilt: Math.sin(p * Math.PI) * 2, shake: 0 };
  }
}

export const CameraDirector: React.FC<{
  shots: CameraShotCue[];
  viewportWidth?: number;
  viewportHeight?: number;
  children: React.ReactNode;
}> = ({ shots, viewportWidth = 1920, viewportHeight = 1080, children }) => {
  const frame = useCurrentFrame();
  const active =
    shots.find((s) => frame >= s.startFrame && frame <= s.endFrame) ??
    shots[shots.length - 1] ?? { startFrame: 0, endFrame: 300, preset: 'wide' };

  const params = resolveShot2D(active, frame);

  return (
    <Camera2D
      x={params.x}
      y={params.y}
      zoom={params.zoom}
      tilt={params.tilt}
      shake={params.shake}
      viewportWidth={viewportWidth}
      viewportHeight={viewportHeight}
    >
      {children}
    </Camera2D>
  );
};
