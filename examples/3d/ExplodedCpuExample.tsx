import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import {
  CPUVisualization,
  LightingRig,
  CinematicCamera,
  ParticleField3D,
} from '../../runtime/three';
import { EditorialTitle, MetricBadge } from '../../components';
import { ScaleReveal, KineticHeadline, FilmGrain } from '../../presets';

/**
 * Example 4: Exploded CPU Architecture
 * Chip layers separating in 3D space, camera zooming through the layers, annotations identifying each layer, reassembling.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const ExplodedCpuExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exploded sequence: 0 to 60 assembles/holds, 60 to 140 explodes, 140 to 220 inspects, 220 to 280 reassembles
  const explodedProgress = interpolate(
    frame,
    [30, 90, 210, 270],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Dynamic camera angle tracking the separation
  const camY = interpolate(frame, [0, 150, 300], [2.2, 3.2, 2.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(frame, [0, 120, 240, 300], [5.8, 5.0, 4.8, 5.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotAngle = interpolate(frame, [0, 300], [-0.4, 0.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showAnnotations = frame > 80 && frame < 230;

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#070B12', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Scene Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={1920} height={1080}>
          <LightingRig ambientIntensity={0.3} keyIntensity={2.5} fillIntensity={0.8} rimIntensity={3.0} rimColor="#00ADD8" />
          <ParticleField3D count={180} spread={25} color="#38BDF8" size={0.06} />

          <group rotation={[0.2, rotAngle, 0]}>
            <CPUVisualization explodedProgress={explodedProgress} accentColor="#00ADD8" position={[0, -0.4, 0]} />
          </group>

          <CinematicCamera basePos={[1.8, camY, camZ]} lookAt={[0, 0.4, 0]} shakeIntensity={0.01} />
        </ThreeCanvas>
      </div>

      <FilmGrain opacity={0.04} />

      {/* Floating 2D Layer Annotations */}
      {showAnnotations && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none' }}>
          {/* Heat Spreader Annotation */}
          <div style={{ position: 'absolute', left: '62%', top: '28%' }}>
            <ScaleReveal delay={5}>
              <div
                style={{
                  padding: '8px 18px',
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1.5px solid #94A3B8',
                  borderRadius: '6px',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 700,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#94A3B8' }} />
                <span>INTEGRATED HEAT SPREADER (IHS)</span>
                <span style={{ color: '#94A3B8', fontFamily: 'monospace' }}>NICKEL COPPER</span>
              </div>
            </ScaleReveal>
          </div>

          {/* Silicon Die Annotation */}
          <div style={{ position: 'absolute', left: '60%', top: '44%' }}>
            <ScaleReveal delay={10}>
              <div
                style={{
                  padding: '8px 18px',
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1.5px solid #00ADD8',
                  borderRadius: '6px',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 700,
                  boxShadow: '0 4px 20px rgba(0, 173, 216, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#00ADD8' }} />
                <span>SILICON COMPUTE DIE</span>
                <span style={{ color: '#00ADD8', fontFamily: 'monospace' }}>4nm FINFET</span>
              </div>
            </ScaleReveal>
          </div>

          {/* Substrate Annotation */}
          <div style={{ position: 'absolute', left: '58%', top: '58%' }}>
            <ScaleReveal delay={15}>
              <div
                style={{
                  padding: '8px 18px',
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1.5px solid #10B981',
                  borderRadius: '6px',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 700,
                  boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
                <span>ORGANIC MULTI-LAYER SUBSTRATE</span>
                <span style={{ color: '#10B981', fontFamily: 'monospace' }}>14-LAYER INTERCONNECT</span>
              </div>
            </ScaleReveal>
          </div>
        </div>
      )}

      {/* 2D Typography Overlay */}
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
          figureNumber="FIG. 04"
          category="MICROPROCESSOR PACKAGING ARCHITECTURE"
          headline="Silicon Interconnect: Exploded View"
        />

        <div style={{ maxWidth: '820px' }}>
          <KineticHeadline
            title="MONOLITHIC DIE HIERARCHY."
            subtitle="Anatomical layer breakdown showing copper thermal interface, silicon die, and gold pin interconnects."
            delay={10}
            highlightWords={['MONOLITHIC', 'DIE']}
            highlightColor="#00ADD8"
          />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <MetricBadge label="Transistor Count" value="16.4 Billion Transistors" color="#00ADD8" delay={15} />
          <MetricBadge label="Thermal Design" value="125W Sustained TDP" color="#F59E0B" delay={20} />
          <MetricBadge label="Package Standard" value="LGA-1700 Socket" color="#10B981" delay={25} />
        </div>
      </div>
    </div>
  );
};
