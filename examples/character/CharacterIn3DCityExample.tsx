import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { HybridScene, CharacterIn3DWorld } from '../../runtime/hybrid';
import { Camera3D } from '../../runtime/scene';
import { LightingRig } from '../../runtime/three';
import { EditorialTitle, MetricBadge } from '../../components';
import { FilmGrain } from '../../presets';

/**
 * Example 4: 2D articulated character standing and walking inside a 3D city environment
 * with synchronized camera tracking.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const CharacterIn3DCityExample: React.FC = () => {
  const frame = useCurrentFrame();

  const charX = interpolate(frame, [0, 300], [-3.2, 2.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camX = charX * 0.65;
  const camPos: [number, number, number] = [camX, 1.8, 9.5];

  const buildings = [
    { x: -6, z: -4, w: 2.2, h: 6.5, d: 2.2, color: '#1E293B' },
    { x: -2.5, z: -5.5, w: 2.6, h: 8.5, d: 2.5, color: '#0F172A' },
    { x: 1.5, z: -4.8, w: 2.4, h: 7.2, d: 2.4, color: '#1E293B' },
    { x: 5.5, z: -3.8, w: 2.8, h: 9.0, d: 2.5, color: '#0F172A' },
  ];

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative' }}>
      <HybridScene
        backgroundColor="#070B12"
        threeContent={
          <>
            <LightingRig ambientIntensity={0.4} keyIntensity={2.0} rimIntensity={2.4} rimColor="#00ADD8" />
            {/* 3D City Ground & Street Grid */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
              <planeGeometry args={[60, 40]} />
              <meshStandardMaterial color="#0B0F17" roughness={0.8} metalness={0.2} />
            </mesh>
            <gridHelper args={[40, 40, '#00ADD8', '#1E293B']} position={[0, -1.18, 0]} />

            {/* 3D City Buildings */}
            {buildings.map((b, idx) => (
              <group key={idx} position={[b.x, b.h / 2 - 1.2, b.z]}>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[b.w, b.h, b.d]} />
                  <meshStandardMaterial color={b.color} metalness={0.4} roughness={0.5} />
                </mesh>
                {/* Lit Roof Beacon */}
                <mesh position={[0, b.h / 2 + 0.1, 0]}>
                  <boxGeometry args={[b.w * 0.6, 0.12, b.d * 0.6]} />
                  <meshStandardMaterial color="#00ADD8" emissive="#00ADD8" emissiveIntensity={1.2} />
                </mesh>
              </group>
            ))}

            <Camera3D position={camPos} lookAt={[charX * 0.5, 0.5, 0]} fov={45} />
          </>
        }
        overlayContent={
          <CharacterIn3DWorld
            strategy="overlay"
            archetype="anime"
            animationStyle="hybrid"
            worldPosition={[charX, -1.2, 0]}
            cameraPosition={camPos}
            cameraFov={45}
            baseScale={1.15}
            lightingTint="rgba(0, 173, 216, 0.35)"
            facial={{ expression: frame > 210 ? 'happy' : 'neutral', eyeDirection: [0.5, 0] }}
            actions={[
              { action: 'walk', startFrame: 0, endFrame: 220, speed: 1.05 },
              { action: 'wave', startFrame: 220, endFrame: 300, intensity: 1.0 },
            ]}
          />
        }
        uiContent={
          <div style={{ position: 'absolute', inset: 0, padding: '70px 100px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle figureNumber="CHAR. 04" category="HYBRID 2D-IN-3D WORLD" headline="Articulated 2D Character Inside 3D City" />
            <div style={{ display: 'flex', gap: 16 }}>
              <MetricBadge label="Integration" value="Perspective-Synced Articulated Overlay" color="#00ADD8" />
              <MetricBadge label="3D World X" value={`${charX.toFixed(2)} m`} color="#10B981" />
            </div>
          </div>
        }
      />
      <FilmGrain opacity={0.035} />
    </div>
  );
};
