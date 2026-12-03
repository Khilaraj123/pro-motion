import React from 'react';
import * as THREE from 'three';
import { ThreeCanvas } from '@remotion/three';
import { Character, CharacterProps } from '../character';

// ============================================================================
// 1. HybridScene: Synchronized 3D WebGL World + Articulated 2D Character Layer
// ============================================================================
export interface HybridSceneProps {
  threeContent: React.ReactNode;
  overlayContent?: React.ReactNode;
  uiContent?: React.ReactNode;
  backgroundColor?: string;
  width?: number;
  height?: number;
}

export const HybridScene: React.FC<HybridSceneProps> = ({
  threeContent,
  overlayContent,
  uiContent,
  backgroundColor = '#070B12',
  width = 1920,
  height = 1080,
}) => {
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', backgroundColor }}>
      {/* 3D WebGL Environment & Objects */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={width} height={height} shadows>
          {threeContent}
        </ThreeCanvas>
      </div>

      {/* Depth-Aware 2D Articulated Character & Overlay Layer */}
      {overlayContent && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
          {overlayContent}
        </div>
      )}

      {/* Typography / HUD Layer */}
      {uiContent && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
          {uiContent}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. CharacterIn3DWorld: Configurable 2D-in-3D Integration Strategies
// ============================================================================
export type Character3DStrategy = 'overlay' | 'billboard' | 'svg-plane';

export interface CharacterIn3DWorldProps extends Omit<CharacterProps, 'x' | 'y' | 'scale'> {
  strategy?: Character3DStrategy;
  worldPosition?: [number, number, number];
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  viewportWidth?: number;
  viewportHeight?: number;
  baseScale?: number;
  lightingTint?: string;
}

/**
 * Projects a 3D world point onto 2D screen coordinates + perspective scale
 * so a full articulated 2D CharacterRig tracks 3D camera movement accurately.
 */
export function projectWorldToScreen(
  worldPos: [number, number, number],
  cameraPos: [number, number, number],
  fovDeg = 45,
  width = 1920,
  height = 1080
): { screenX: number; screenY: number; perspectiveScale: number; visible: boolean } {
  const dx = worldPos[0] - cameraPos[0];
  const dy = worldPos[1] - cameraPos[1];
  const dz = cameraPos[2] - worldPos[2]; // camera looks toward -Z

  if (dz <= 0.2) {
    return { screenX: width / 2, screenY: height / 2, perspectiveScale: 0, visible: false };
  }

  const f = height / (2 * Math.tan((fovDeg * Math.PI) / 360));
  const screenX = width / 2 + (dx / dz) * f;
  const screenY = height / 2 - (dy / dz) * f;
  const perspectiveScale = Math.max(0.25, Math.min(2.5, 6.5 / dz));

  return { screenX, screenY, perspectiveScale, visible: true };
}

export const CharacterIn3DWorld: React.FC<CharacterIn3DWorldProps> = ({
  strategy = 'overlay',
  worldPosition = [0, -1, 0],
  cameraPosition = [0, 1.5, 8],
  cameraFov = 45,
  viewportWidth = 1920,
  viewportHeight = 1080,
  baseScale = 1,
  lightingTint,
  ...characterProps
}) => {
  // Billboard / SVG-Plane strategy (rendered inside <ThreeCanvas>)
  if (strategy === 'billboard' || strategy === 'svg-plane') {
    const color = characterProps.palette?.primary ?? '#00ADD8';
    const accent = characterProps.palette?.accent ?? '#10B981';
    return (
      <group position={worldPosition}>
        {/* Ground contact shadow disc */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <circleGeometry args={[0.7, 24]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.45} />
        </mesh>
        {/* Camera-oriented proxy plane */}
        <mesh position={[0, 1.2 * baseScale, 0]} castShadow>
          <planeGeometry args={[1.4 * baseScale, 2.4 * baseScale]} />
          <meshStandardMaterial color={color} emissive={accent} emissiveIntensity={0.15} side={THREE.DoubleSide} />
        </mesh>
      </group>
    );
  }

  // 'overlay' strategy: preserves 100% articulated SVG limbs, joints, and facial animation
  // synchronized with the 3D camera perspective and ground plane!
  const proj = projectWorldToScreen(worldPosition, cameraPosition, cameraFov, viewportWidth, viewportHeight);
  if (!proj.visible) return null;

  return (
    <Character
      {...characterProps}
      x={proj.screenX}
      y={proj.screenY}
      scale={baseScale * proj.perspectiveScale}
      style={{
        filter: lightingTint ? `drop-shadow(0 0 18px ${lightingTint})` : 'drop-shadow(0 14px 16px rgba(0,0,0,0.55))',
        ...characterProps.style,
      }}
    />
  );
};
