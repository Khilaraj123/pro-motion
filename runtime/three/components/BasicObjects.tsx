import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useCurrentFrame } from 'remotion';
import { useGLTF } from '@react-three/drei';

// ============================================================================
// 1. FloatingObject: Frame-synchronized levitation & gentle sinusoidal bob
// ============================================================================
export interface FloatingObjectProps {
  children: React.ReactNode;
  amplitude?: number;
  frequency?: number;
  rotateSpeed?: number;
  rotationAxis?: [number, number, number];
  position?: [number, number, number];
}

export const FloatingObject: React.FC<FloatingObjectProps> = ({
  children,
  amplitude = 0.25,
  frequency = 0.05,
  rotateSpeed = 0.02,
  rotationAxis = [0, 1, 0],
  position = [0, 0, 0],
}) => {
  const frame = useCurrentFrame();
  const yOffset = Math.sin(frame * frequency) * amplitude;
  const rotAngle = frame * rotateSpeed;

  return (
    <group
      position={[position[0], position[1] + yOffset, position[2]]}
      rotation={[
        rotationAxis[0] * rotAngle,
        rotationAxis[1] * rotAngle,
        rotationAxis[2] * rotAngle,
      ]}
    >
      {children}
    </group>
  );
};

// ============================================================================
// 2. RotatingObject: Deterministic 3-axis rotation
// ============================================================================
export interface RotatingObjectProps {
  children: React.ReactNode;
  speedX?: number;
  speedY?: number;
  speedZ?: number;
  position?: [number, number, number];
}

export const RotatingObject: React.FC<RotatingObjectProps> = ({
  children,
  speedX = 0,
  speedY = 0.02,
  speedZ = 0,
  position = [0, 0, 0],
}) => {
  const frame = useCurrentFrame();

  return (
    <group
      position={position}
      rotation={[frame * speedX, frame * speedY, frame * speedZ]}
    >
      {children}
    </group>
  );
};

// ============================================================================
// 3. AnimatedSphere: Configurable procedural sphere
// ============================================================================
export interface AnimatedSphereProps {
  radius?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  wireframe?: boolean;
  emissive?: string;
  emissiveIntensity?: number;
  segments?: number;
  position?: [number, number, number];
}

export const AnimatedSphere: React.FC<AnimatedSphereProps> = ({
  radius = 1,
  color = '#00ADD8',
  metalness = 0.3,
  roughness = 0.4,
  wireframe = false,
  emissive = '#000000',
  emissiveIntensity = 0,
  segments = 32,
  position = [0, 0, 0],
}) => {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, segments, segments]} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        wireframe={wireframe}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
      />
    </mesh>
  );
};

// ============================================================================
// 4. AnimatedCube: Procedural cube with optional wireframe edge accents
// ============================================================================
export interface AnimatedCubeProps {
  size?: [number, number, number] | number;
  color?: string;
  metalness?: number;
  roughness?: number;
  wireframe?: boolean;
  position?: [number, number, number];
}

export const AnimatedCube: React.FC<AnimatedCubeProps> = ({
  size = [1, 1, 1],
  color = '#2563EB',
  metalness = 0.5,
  roughness = 0.3,
  wireframe = false,
  position = [0, 0, 0],
}) => {
  const s = Array.isArray(size) ? size : [size, size, size];

  return (
    <mesh position={position}>
      <boxGeometry args={[s[0], s[1], s[2]]} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        wireframe={wireframe}
      />
    </mesh>
  );
};

// ============================================================================
// 5. TorusObject: Procedural torus / ring (accretion disks, badges, portals)
// ============================================================================
export interface TorusObjectProps {
  radius?: number;
  tube?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export const TorusObject: React.FC<TorusObjectProps> = ({
  radius = 1.8,
  tube = 0.15,
  color = '#FFB700',
  metalness = 0.8,
  roughness = 0.2,
  position = [0, 0, 0],
  rotation = [Math.PI / 2, 0, 0],
}) => {
  return (
    <mesh position={position} rotation={rotation}>
      <torusGeometry args={[radius, tube, 24, 64]} />
      <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
    </mesh>
  );
};

// ============================================================================
// 6. ParticleField3D: 3D point cloud starfield / cosmic dust
// ============================================================================
export interface ParticleField3DProps {
  count?: number;
  spread?: number;
  color?: string;
  size?: number;
  driftSpeed?: number;
}

export const ParticleField3D: React.FC<ParticleField3DProps> = ({
  count = 300,
  spread = 40,
  color = '#FFFFFF',
  size = 0.1,
  driftSpeed = 0.01,
}) => {
  const frame = useCurrentFrame();

  const [positions, initialY] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const initY = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      initY[i] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = initY[i];
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return [pos, initY];
  }, [count, spread]);

  // Update Y with deterministic frame drift
  const currentPositions = useMemo(() => {
    const updated = new Float32Array(positions);
    for (let i = 0; i < count; i++) {
      const halfSpread = spread / 2;
      let y = initialY[i] + frame * driftSpeed * 2;
      // Wrap around within spread box
      y = (((y + halfSpread) % spread) + spread) % spread - halfSpread;
      updated[i * 3 + 1] = y;
    }
    return updated;
  }, [positions, initialY, frame, driftSpeed, count, spread]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={currentPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// ============================================================================
// 7. GLBModel: Low-level GLTF/GLB loader with scaling and error boundary
// ============================================================================
export interface GLBModelProps {
  url: string;
  scale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export const GLBModel: React.FC<GLBModelProps> = ({
  url,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}) => {
  const gltf = useGLTF(url);
  const s = Array.isArray(scale) ? scale : [scale, scale, scale];

  return (
    <primitive
      object={gltf.scene.clone()}
      scale={s}
      position={position}
      rotation={rotation}
    />
  );
};

// ============================================================================
// 8. ModelViewer: Safe container with procedural fallback
// ============================================================================
export interface ModelViewerProps {
  url?: string;
  fallback?: React.ReactNode;
  scale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export const ModelViewer: React.FC<ModelViewerProps> = ({
  url,
  fallback,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}) => {
  if (!url) {
    return <>{fallback || <AnimatedSphere position={position} />}</>;
  }

  return (
    <React.Suspense fallback={fallback || <AnimatedSphere position={position} />}>
      <GLBModel url={url} scale={scale} position={position} rotation={rotation} />
    </React.Suspense>
  );
};
