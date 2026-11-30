import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import {
  StudioEnvironment,
  CinematicCamera,
  FloatingObject,
  TorusObject,
  AnimatedSphere,
  AnimatedCube,
  ParticleField3D,
} from '../../runtime/three';
import { EditorialTitle, MetricBadge } from '../../components';
import { KineticHeadline, FilmGrain } from '../../presets';

/**
 * Example 2: Abstract 3D Product Animation
 * Floating geometric objects with metallic & glass materials, subtle camera movement, lighting changes, typography overlay.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const AbstractProductExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle camera pan & zoom
  const camX = interpolate(frame, [0, 300], [-1.5, 1.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(frame, [0, 150, 300], [7.5, 6.2, 7.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#0B0F17', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Scene Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={1920} height={1080}>
          <StudioEnvironment floorColor="#0B0F17" />
          <ParticleField3D count={150} spread={30} color="#94A3B8" size={0.08} />

          {/* Central Hero Core: Frosted Geometric Structure */}
          <FloatingObject amplitude={0.15} frequency={0.03} position={[0, 0, 0]}>
            <AnimatedSphere radius={1.4} color="#CBD5E1" roughness={0.15} metalness={0.9} wireframe={false} />
          </FloatingObject>

          {/* Orbiting Metallic Torus Rings */}
          <FloatingObject amplitude={0.08} frequency={0.02} rotateSpeed={0.02} position={[0, 0, 0]}>
            <TorusObject radius={2.6} tube={0.08} color="#38BDF8" />
          </FloatingObject>

          <FloatingObject amplitude={0.1} frequency={0.015} rotateSpeed={-0.015} position={[0, 0, 0]}>
            <TorusObject radius={3.2} tube={0.05} color="#64748B" />
          </FloatingObject>

          {/* Orbiting Satellite Elements */}
          <FloatingObject amplitude={0.25} frequency={0.04} position={[-2.8, 1.2, -1]}>
            <AnimatedCube size={0.7} color="#0EA5E9" wireframe={true} />
          </FloatingObject>

          <FloatingObject amplitude={0.2} frequency={0.05} position={[2.9, -1.0, 1]}>
            <AnimatedCube size={0.8} color="#F59E0B" wireframe={false} />
          </FloatingObject>

          <CinematicCamera basePos={[camX, 0.4, camZ]} lookAt={[0, 0, 0]} shakeIntensity={0.015} />
        </ThreeCanvas>
      </div>

      <FilmGrain opacity={0.04} />

      {/* 2D Editorial Overlay */}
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
          figureNumber="EX. 02"
          category="PRECISION INDUSTRIAL DESIGN"
          headline="Acoustic Enclosure: Specimen Alpha"
        />

        <div style={{ maxWidth: '880px' }}>
          <KineticHeadline
            title="SCULPTED RESONANCE IN MOTION."
            subtitle="CNC machined aerospace alloy with zero internal standing waves. Precision rendered in real-time Three.js."
            delay={10}
            highlightWords={['SCULPTED', 'RESONANCE']}
            highlightColor="#38BDF8"
          />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <MetricBadge label="Material Grade" value="Grade 5 Ti-6Al-4V" color="#38BDF8" delay={18} />
          <MetricBadge label="Tolerance" value="± 0.002 mm Ultra-Fine" color="#10B981" delay={24} />
          <MetricBadge label="Acoustic Damping" value="99.4% Standing Wave Null" color="#F59E0B" delay={30} />
        </div>
      </div>
    </div>
  );
};
