import React from 'react';
import { Composition, Sequence, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import {
  AnimatedPlanet,
  ParticleField3D,
  SpaceEnvironment,
  CinematicCamera,
} from '../../runtime/three';
import { EditorialTitle, MetricBadge } from '../../components';
import { SlideIn, KineticHeadline, FilmGrain } from '../../presets';

/**
 * Example 1: Rotating Planet (3D Space Scene with 2D Editorial Overlay)
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const RotatingPlanetExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cameraDist = interpolate(frame, [0, 300], [8.5, 6.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#020204', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Scene Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={1920} height={1080}>
          <SpaceEnvironment sunPosition={[12, 6, 8]} sunIntensity={3.0} />
          <ParticleField3D count={400} spread={50} color="#FFFFFF" size={0.12} />
          <AnimatedPlanet
            radius={2.0}
            oceanColor="#0369A1"
            surfaceColor="#10B981"
            atmosphereColor="#38BDF8"
            rotationSpeed={0.012}
            tiltDeg={23.5}
            position={[0, 0, 0]}
          />
          <CinematicCamera basePos={[0, 1.2, cameraDist]} lookAt={[0, 0, 0]} shakeIntensity={0.02} />
        </ThreeCanvas>
      </div>

      <FilmGrain opacity={0.05} />

      {/* 2D Typography & UI Overlay */}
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
          figureNumber="EX. 01"
          category="3D CELESTIAL MECHANICS"
          headline="Orbital Dynamics: Terrestrial Exoplanet"
        />

        <div style={{ maxWidth: '840px' }}>
          <KineticHeadline
            title="A HABITABLE WORLD IN ROTATION."
            subtitle="Atmospheric Rayleigh scattering rendered with deterministic timeline synchronization."
            delay={15}
            highlightWords={['HABITABLE', 'ROTATION.']}
            highlightColor="#00ADD8"
          />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <MetricBadge label="Axial Tilt" value="23.44° Obliquity" color="#00ADD8" delay={20} />
          <MetricBadge label="Orbital Period" value="365.25 Solar Days" color="#10B981" delay={25} />
          <MetricBadge label="Surface Gravity" value="9.807 m/s² (1.0g)" color="#F59E0B" delay={30} />
        </div>
      </div>
    </div>
  );
};
