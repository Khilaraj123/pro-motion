import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { useCurrentFrame } from 'remotion';

// ============================================================================
// 1. CameraController3D: Master Frame-Synchronized Camera Controller
// ============================================================================
export interface CameraController3DProps {
  position?: [number, number, number];
  lookAt?: [number, number, number];
  fov?: number;
}

export const CameraController3D: React.FC<CameraController3DProps> = ({
  position = [0, 2, 8],
  lookAt = [0, 0, 0],
  fov = 45,
}) => {
  const { camera } = useThree();

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, fov]);

  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);

  return null;
};

// ============================================================================
// 2. OrbitCamera: Revolves around a target point at constant angular speed
// ============================================================================
export interface OrbitCameraProps {
  radius?: number;
  elevation?: number;
  speed?: number;
  target?: [number, number, number];
  startAngle?: number;
}

export const OrbitCamera: React.FC<OrbitCameraProps> = ({
  radius = 10,
  elevation = 3,
  speed = 0.015,
  target = [0, 0, 0],
  startAngle = 0,
}) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  const angle = startAngle + frame * speed;
  const x = target[0] + radius * Math.sin(angle);
  const z = target[2] + radius * Math.cos(angle);
  const y = target[1] + elevation;

  camera.position.set(x, y, z);
  camera.lookAt(target[0], target[1], target[2]);

  return null;
};

// ============================================================================
// 3. CameraZoom: Smooth push-in or pull-out along Z/vector
// ============================================================================
export interface CameraZoomProps {
  fromDistance: number;
  toDistance: number;
  progress: number; // 0 to 1
  lookAt?: [number, number, number];
  elevation?: number;
}

export const CameraZoom: React.FC<CameraZoomProps> = ({
  fromDistance,
  toDistance,
  progress,
  lookAt = [0, 0, 0],
  elevation = 1,
}) => {
  const { camera } = useThree();
  const dist = fromDistance + (toDistance - fromDistance) * progress;

  camera.position.set(lookAt[0], lookAt[1] + elevation, lookAt[2] + dist);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);

  return null;
};

// ============================================================================
// 4. CameraPan: Smooth interpolation between start and end positions
// ============================================================================
export interface CameraPanProps {
  startPos: [number, number, number];
  endPos: [number, number, number];
  progress: number; // 0 to 1
  lookAt?: [number, number, number];
}

export const CameraPan: React.FC<CameraPanProps> = ({
  startPos,
  endPos,
  progress,
  lookAt = [0, 0, 0],
}) => {
  const { camera } = useThree();
  const x = startPos[0] + (endPos[0] - startPos[0]) * progress;
  const y = startPos[1] + (endPos[1] - startPos[1]) * progress;
  const z = startPos[2] + (endPos[2] - startPos[2]) * progress;

  camera.position.set(x, y, z);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);

  return null;
};

// ============================================================================
// 5. CinematicCamera: Adds subtle micro-shake and organic focal drift
// ============================================================================
export interface CinematicCameraProps {
  basePos?: [number, number, number];
  lookAt?: [number, number, number];
  shakeIntensity?: number;
  driftSpeed?: number;
}

export const CinematicCamera: React.FC<CinematicCameraProps> = ({
  basePos = [0, 2, 9],
  lookAt = [0, 0, 0],
  shakeIntensity = 0.05,
  driftSpeed = 0.02,
}) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  const shakeX = Math.sin(frame * 0.4) * Math.cos(frame * 0.7) * shakeIntensity;
  const shakeY = Math.cos(frame * 0.5) * Math.sin(frame * 0.8) * shakeIntensity;
  const driftX = Math.sin(frame * driftSpeed) * 0.3;

  camera.position.set(basePos[0] + shakeX + driftX, basePos[1] + shakeY, basePos[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);

  return null;
};
