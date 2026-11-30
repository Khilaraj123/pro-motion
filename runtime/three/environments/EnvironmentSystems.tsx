import React from 'react';
import * as THREE from 'three';

// ============================================================================
// 1. LightingRig: Professional 3-Point Light Array (Key, Fill, Rim)
// ============================================================================
export interface LightingRigProps {
  keyIntensity?: number;
  fillIntensity?: number;
  rimIntensity?: number;
  ambientIntensity?: number;
  keyColor?: string;
  fillColor?: string;
  rimColor?: string;
}

export const LightingRig: React.FC<LightingRigProps> = ({
  keyIntensity = 2.0,
  fillIntensity = 0.8,
  rimIntensity = 2.5,
  ambientIntensity = 0.4,
  keyColor = '#FFFFFF',
  fillColor = '#94A3B8',
  rimColor = '#00ADD8',
}) => {
  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      {/* Key Light (Front-Right-High) */}
      <directionalLight position={[6, 8, 5]} intensity={keyIntensity} color={keyColor} />
      {/* Fill Light (Front-Left-Mid) */}
      <directionalLight position={[-6, 3, 4]} intensity={fillIntensity} color={fillColor} />
      {/* Rim / Back Light (Back-Top for crisp specular silhouette) */}
      <directionalLight position={[0, 6, -8]} intensity={rimIntensity} color={rimColor} />
    </>
  );
};

// ============================================================================
// 2. SpaceEnvironment: High-Contrast Astrophysical Lighting & Deep Void
// ============================================================================
export interface SpaceEnvironmentProps {
  sunPosition?: [number, number, number];
  sunIntensity?: number;
  sunColor?: string;
  ambientIntensity?: number;
  rimColor?: string;
}

export const SpaceEnvironment: React.FC<SpaceEnvironmentProps> = ({
  sunPosition = [15, 8, 10],
  sunIntensity = 3.5,
  sunColor = '#FFF5E0',
  ambientIntensity = 0.15,
  rimColor = '#38BDF8',
}) => {
  return (
    <>
      <ambientLight intensity={ambientIntensity} color="#0E1626" />
      {/* Primary Solar Directional Beam */}
      <directionalLight position={sunPosition} intensity={sunIntensity} color={sunColor} />
      {/* Distant Cosmic Rim Highlight */}
      <directionalLight position={[-sunPosition[0], -sunPosition[1] * 0.5, -sunPosition[2]]} intensity={0.8} color={rimColor} />
    </>
  );
};

// ============================================================================
// 3. StudioEnvironment: Soft Product Stage with Floor Shadow Receiver
// ============================================================================
export interface StudioEnvironmentProps {
  floorColor?: string;
  shadowOpacity?: number;
}

export const StudioEnvironment: React.FC<StudioEnvironmentProps> = ({
  floorColor = '#0B0F17',
  shadowOpacity = 0.4,
}) => {
  return (
    <>
      <LightingRig keyIntensity={1.8} fillIntensity={1.0} rimIntensity={2.0} rimColor="#60A5FA" />
      {/* Infinite Studio Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color={floorColor} roughness={0.8} metalness={0.1} />
      </mesh>
    </>
  );
};

// ============================================================================
// 4. AbstractEnvironment: Ground Grid Lines & Volumetric Fog
// ============================================================================
export interface AbstractEnvironmentProps {
  gridColor?: string;
  gridSize?: number;
}

export const AbstractEnvironment: React.FC<AbstractEnvironmentProps> = ({
  gridColor = '#1E293B',
  gridSize = 30,
}) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={2.0} color="#38BDF8" />
      <gridHelper args={[gridSize, gridSize, gridColor, '#0F172A']} position={[0, -2, 0]} />
    </>
  );
};

// ============================================================================
// 5. Environment3D: Master Ambient Wrapper with Preset Configurations
// ============================================================================
export type EnvironmentPresetType =
  | 'space'
  | 'studio'
  | 'abstract'
  | 'datacenter'
  | 'cyber'
  | 'monochrome';

export const Environment3D: React.FC<{
  type?: EnvironmentPresetType;
  children?: React.ReactNode;
}> = ({ type = 'studio', children }) => {
  return (
    <>
      {type === 'space' && <SpaceEnvironment />}
      {type === 'studio' && <StudioEnvironment />}
      {type === 'abstract' && <AbstractEnvironment />}
      {type === 'datacenter' && (
        <>
          <ambientLight intensity={0.3} color="#0F172A" />
          <directionalLight position={[5, 7, 6]} intensity={1.8} color="#E2E8F0" />
          <directionalLight position={[0, 2, 2]} intensity={1.2} color="#10B981" />
          <directionalLight position={[0, 5, -6]} intensity={2.4} color="#00ADD8" />
          <gridHelper args={[40, 40, '#00ADD8', '#0F172A']} position={[0, -1.8, 0]} />
        </>
      )}
      {type === 'cyber' && (
        <>
          <ambientLight intensity={0.25} color="#0B132B" />
          <directionalLight position={[4, 6, 4]} intensity={2.0} color="#38BDF8" />
          <directionalLight position={[-4, 3, -5]} intensity={2.8} color="#00ADD8" />
          <gridHelper args={[50, 50, '#38BDF8', '#1E293B']} position={[0, -2, 0]} />
        </>
      )}
      {type === 'monochrome' && (
        <>
          <ambientLight intensity={0.2} color="#FFFFFF" />
          <directionalLight position={[8, 10, 6]} intensity={2.8} color="#FFFFFF" />
          <directionalLight position={[-5, 2, 3]} intensity={0.5} color="#64748B" />
        </>
      )}
      {children}
    </>
  );
};
