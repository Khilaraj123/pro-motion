import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useCurrentFrame } from 'remotion';

// ============================================================================
// 1. AnimatedPlanet: Procedural 3D planet with atmosphere rim & axial tilt
// ============================================================================
export interface AnimatedPlanetProps {
  radius?: number;
  surfaceColor?: string;
  oceanColor?: string;
  atmosphereColor?: string;
  rotationSpeed?: number;
  tiltDeg?: number;
  position?: [number, number, number];
}

export const AnimatedPlanet: React.FC<AnimatedPlanetProps> = ({
  radius = 2.2,
  surfaceColor = '#10B981',
  oceanColor = '#0284C7',
  atmosphereColor = '#38BDF8',
  rotationSpeed = 0.015,
  tiltDeg = 23.5,
  position = [0, 0, 0],
}) => {
  const frame = useCurrentFrame();
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const rotAngle = frame * rotationSpeed;

  return (
    <group position={position} rotation={[tiltRad, rotAngle, 0]}>
      {/* Ocean Base Sphere */}
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshStandardMaterial color={oceanColor} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Surface Landmasses (Geometric Overlay) */}
      <mesh scale={[1.002, 1.002, 1.002]}>
        <sphereGeometry args={[radius, 24, 24]} />
        <meshStandardMaterial
          color={surfaceColor}
          roughness={0.7}
          metalness={0.1}
          wireframe
        />
      </mesh>

      {/* Atmospheric Rim Glow */}
      <mesh scale={[1.06, 1.06, 1.06]}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial
          color={atmosphereColor}
          transparent
          opacity={0.18}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
};

// ============================================================================
// 2. OrbitSystem3D: Multi-Tier Orbital System
// ============================================================================
export interface PlanetOrbit {
  id: string;
  radius: number;
  size: number;
  color: string;
  speed: number;
  inclinationDeg?: number;
}

export const OrbitSystem3D: React.FC<{
  orbits: PlanetOrbit[];
  centerBody?: React.ReactNode;
}> = ({ orbits, centerBody }) => {
  const frame = useCurrentFrame();

  return (
    <group>
      {centerBody}
      {orbits.map((orb) => {
        const incRad = ((orb.inclinationDeg || 0) * Math.PI) / 180;
        const angle = frame * orb.speed;
        const x = orb.radius * Math.cos(angle);
        const z = orb.radius * Math.sin(angle);
        const y = z * Math.sin(incRad);

        return (
          <group key={orb.id}>
            {/* Orbital Path Line */}
            <mesh rotation={[Math.PI / 2 + incRad, 0, 0]}>
              <ringGeometry args={[orb.radius - 0.02, orb.radius + 0.02, 64]} />
              <meshBasicMaterial color="#334155" side={THREE.DoubleSide} transparent opacity={0.4} />
            </mesh>

            {/* Orbiting Body */}
            <mesh position={[x, y, z]}>
              <sphereGeometry args={[orb.size, 24, 24]} />
              <meshStandardMaterial color={orb.color} roughness={0.4} metalness={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// ============================================================================
// 3. ExplodedView: Animates parts separating along exploded vectors
// ============================================================================
export interface ExplodedPart {
  id: string;
  vector: [number, number, number]; // Direction and distance of separation
  component: React.ReactNode;
}

export const ExplodedView: React.FC<{
  parts: ExplodedPart[];
  progress: number; // 0 (assembled) to 1 (fully exploded)
  position?: [number, number, number];
}> = ({ parts, progress, position = [0, 0, 0] }) => {
  return (
    <group position={position}>
      {parts.map((p) => {
        const x = p.vector[0] * progress;
        const y = p.vector[1] * progress;
        const z = p.vector[2] * progress;

        return (
          <group key={p.id} position={[x, y, z]}>
            {p.component}
          </group>
        );
      })}
    </group>
  );
};

// ============================================================================
// 4. CPUVisualization: Procedural 3D Microprocessor (Substrate, Die, Heatspreader)
// ============================================================================
export interface CPUVisualizationProps {
  explodedProgress?: number; // 0 to 1
  accentColor?: string;
  position?: [number, number, number];
}

export const CPUVisualization: React.FC<CPUVisualizationProps> = ({
  explodedProgress = 0,
  accentColor = '#00ADD8',
  position = [0, 0, 0],
}) => {
  const p = explodedProgress;

  return (
    <group position={position}>
      {/* 1. Pin Grid Array (Base) */}
      <mesh position={[0, -0.6 * p, 0]}>
        <boxGeometry args={[3.2, 0.08, 3.2]} />
        <meshStandardMaterial color="#B45309" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* 2. Green PCB Substrate */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.4, 0.12, 3.4]} />
        <meshStandardMaterial color="#047857" metalness={0.1} roughness={0.6} />
      </mesh>

      {/* 3. Silicon Die (Core Logic) */}
      <mesh position={[0, 0.15 + 0.8 * p, 0]}>
        <boxGeometry args={[1.6, 0.12, 1.6]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.2} emissive={accentColor} emissiveIntensity={0.3} />
      </mesh>

      {/* 4. Integrated Heat Spreader (IHS - Nickel-plated copper lid) */}
      <mesh position={[0, 0.35 + 1.8 * p, 0]}>
        <boxGeometry args={[2.8, 0.22, 2.8]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.95} roughness={0.15} />
      </mesh>
    </group>
  );
};

// ============================================================================
// 5. ServerRack3D: Procedural 3D Datacenter Rack with Blinking LEDs
// ============================================================================
export const ServerRack3D: React.FC<{
  units?: number;
  activeUnit?: number;
  position?: [number, number, number];
}> = ({ units = 6, activeUnit = 2, position = [0, 0, 0] }) => {
  const frame = useCurrentFrame();

  return (
    <group position={position}>
      {/* Chassis Frame */}
      <mesh position={[0, (units * 0.45) / 2, 0]}>
        <boxGeometry args={[2.2, units * 0.45 + 0.2, 1.8]} />
        <meshStandardMaterial color="#0B0F19" metalness={0.8} roughness={0.3} wireframe={false} />
      </mesh>

      {/* Server Unit Trays */}
      {Array.from({ length: units }).map((_, i) => {
        const y = i * 0.45 + 0.2;
        const isActive = i === activeUnit;
        const blink = Math.sin(frame * 0.3 + i * 2) > 0;

        return (
          <group key={i} position={[0, y, 0.1]}>
            <mesh>
              <boxGeometry args={[2.0, 0.38, 1.7]} />
              <meshStandardMaterial color={isActive ? '#1E293B' : '#0F172A'} metalness={0.6} roughness={0.4} />
            </mesh>
            {/* Blinking Status LED */}
            <mesh position={[0.8, 0, 0.86]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshBasicMaterial color={blink ? '#10B981' : '#334155'} />
            </mesh>
            {/* Activity Blue LED */}
            <mesh position={[0.65, 0, 0.86]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshBasicMaterial color={isActive ? '#00ADD8' : '#1E293B'} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// ============================================================================
// 6. NetworkVisualization3D: 3D Node Mesh with Data Pulses
// ============================================================================
export const NetworkVisualization3D: React.FC<{
  nodeCount?: number;
  radius?: number;
}> = ({ nodeCount = 8, radius = 4 }) => {
  const frame = useCurrentFrame();

  const nodes = useMemo(() => {
    const list: Array<[number, number, number]> = [];
    for (let i = 0; i < nodeCount; i++) {
      const theta = (i / nodeCount) * Math.PI * 2;
      const phi = (Math.sin(i * 3.7) + 1) * 0.5 * Math.PI;
      list.push([
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.6,
        radius * Math.sin(phi) * Math.sin(theta),
      ]);
    }
    return list;
  }, [nodeCount, radius]);

  return (
    <group rotation={[0, frame * 0.01, 0]}>
      {/* Central Hub */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 24, 24]} />
        <meshStandardMaterial color="#00ADD8" emissive="#00ADD8" emissiveIntensity={0.6} />
      </mesh>

      {/* Nodes & Spokes */}
      {nodes.map((pos, i) => (
        <group key={i}>
          {/* Node */}
          <mesh position={pos}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#10B981" metalness={0.5} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ============================================================================
// 7. ProductShowcase3D: Turntable Pedestal
// ============================================================================
export const ProductShowcase3D: React.FC<{
  children: React.ReactNode;
  pedestalColor?: string;
  turnSpeed?: number;
}> = ({ children, pedestalColor = '#1E293B', turnSpeed = 0.015 }) => {
  const frame = useCurrentFrame();

  return (
    <group>
      {/* Pedestal Cylindrical Stand */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[2.5, 2.8, 0.4, 48]} />
        <meshStandardMaterial color={pedestalColor} metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Turntable Product Platform */}
      <group rotation={[0, frame * turnSpeed, 0]}>
        {children}
      </group>
    </group>
  );
};

// ============================================================================
// 8. MorphingObject3D: Smoothly interpolates geometry & scale
// ============================================================================
export const MorphingObject3D: React.FC<{
  progress: number; // 0 to 1
  color?: string;
}> = ({ progress, color = '#38BDF8' }) => {
  const scale = 1 + Math.sin(progress * Math.PI) * 0.3;

  return (
    <mesh scale={[scale, scale, scale]} rotation={[progress * Math.PI, progress * Math.PI * 0.5, 0]}>
      {progress < 0.5 ? (
        <boxGeometry args={[2, 2, 2]} />
      ) : (
        <sphereGeometry args={[1.5, 32, 32]} />
      )}
      <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
    </mesh>
  );
};
