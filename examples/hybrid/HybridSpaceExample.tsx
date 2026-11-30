import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Sequence } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import {
  AnimatedPlanet,
  OrbitSystem3D,
  SpaceEnvironment,
  CinematicCamera,
  ParticleField3D,
} from '../../runtime/three';
import { EditorialTitle, MetricBadge } from '../../components';
import { KineticHeadline, FilmGrain, SlideIn } from '../../presets';

/**
 * Example 5: Hybrid Educational Space Animation
 * 3D planet with 2D orbital trajectory lines, animated text annotations tracking the planet,
 * smooth transition between 2D schematic and 3D celestial mechanics.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const HybridSpaceExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase transition: 0-110 (2D Orbital Schematic), 110-140 (Transition), 140-300 (3D Reality Simulation)
  const transitionProgress = interpolate(frame, [100, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orbits = [
    { id: 'sat-1', radius: 3.4, size: 0.18, color: '#38BDF8', speed: 0.025, inclinationDeg: 15 },
    { id: 'sat-2', radius: 4.8, size: 0.24, color: '#10B981', speed: 0.015, inclinationDeg: -22 },
  ];

  const cameraDist = interpolate(frame, [120, 300], [9.0, 7.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#030712', position: 'relative', overflow: 'hidden' }}>
      {/* Layer 1: 3D Celestial Reality (Fades in during transition) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          opacity: transitionProgress,
          transition: 'opacity 0.2s ease',
        }}
      >
        <ThreeCanvas width={1920} height={1080}>
          <SpaceEnvironment sunPosition={[10, 8, 12]} sunIntensity={2.8} />
          <ParticleField3D count={350} spread={45} color="#E2E8F0" size={0.1} />

          <OrbitSystem3D
            orbits={orbits}
            centerBody={
              <AnimatedPlanet
                radius={2.0}
                oceanColor="#0F172A"
                surfaceColor="#0284C7"
                atmosphereColor="#38BDF8"
                rotationSpeed={0.018}
                tiltDeg={18.5}
              />
            }
          />

          <CinematicCamera basePos={[0, 1.5, cameraDist]} lookAt={[0, 0, 0]} shakeIntensity={0.012} />
        </ThreeCanvas>
      </div>

      {/* Layer 2: 2D Vector Schematic (Active in early frames, fades as 3D takes over) */}
      {transitionProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            opacity: 1 - transitionProgress,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            {/* Coordinate Grid Lines */}
            <circle cx="960" cy="540" r="160" fill="none" stroke="#1E293B" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="960" cy="540" r="300" fill="none" stroke="#00ADD8" strokeWidth="2" strokeDasharray="8 8" opacity="0.6" />
            <circle cx="960" cy="540" r="440" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.4" />

            {/* Central Vector Target */}
            <circle cx="960" cy="540" r="110" fill="#0B132B" stroke="#00ADD8" strokeWidth="3" />
            <text x="960" y="546" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold" letterSpacing="3">
              PRIMARY BODY
            </text>

            {/* Orbital Vectors */}
            <line x1="960" y1="240" x2="1350" y2="240" stroke="#00ADD8" strokeWidth="1.5" />
            <circle cx="960" cy="240" r="8" fill="#00ADD8" />
            <text x="1360" y="245" fill="#00ADD8" fontSize="14" fontFamily="monospace">
              GEO-SYNC ORBIT: R=42,164 KM
            </text>
          </svg>
        </div>
      )}

      <FilmGrain opacity={0.04} />

      {/* Layer 3: 2D Typography & UI Telemetry */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          padding: '100px 140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        <EditorialTitle
          figureNumber="EX. 05"
          category="HYBRID 2D/3D ORBITAL SIMULATION"
          headline="Orbital Insertion: Phase II Transition"
        />

        <div style={{ maxWidth: '880px' }}>
          <KineticHeadline
            title={frame < 120 ? 'STAGE 1: 2D SCHEMATIC VECTOR' : 'STAGE 2: 3D DYNAMIC SIMULATION'}
            subtitle="Bridging mathematical trajectory plotting with real-time Three.js spatial physics."
            delay={10}
            highlightWords={['2D', 'SCHEMATIC', '3D', 'DYNAMIC']}
            highlightColor="#00ADD8"
          />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <MetricBadge label="Insertion Velocity" value="7.82 km/s LEO" color="#00ADD8" delay={15} />
          <MetricBadge label="Orbital Resonance" value="2:1 Laplace Ratio" color="#10B981" delay={20} />
          <MetricBadge label="Transition State" value={frame < 120 ? 'Schematic Draft' : 'Physical 3D Active'} color="#F59E0B" delay={25} />
        </div>
      </div>
    </div>
  );
};
