import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import {
  ServerRack3D,
  NetworkVisualization3D,
  LightingRig,
  CinematicCamera,
  ParticleField3D,
} from '../../runtime/three';
import { EditorialTitle, MetricBadge } from '../../components';
import { KineticHeadline, FilmGrain } from '../../presets';

/**
 * Example 3: Technical Infrastructure
 * 3D server rack with animated status lights, data flow lines connecting components, metric callouts in 2D.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const TechnicalInfrastructureExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dynamic blade active cycling
  const activeUnit = Math.floor((frame / 40) % 6);

  // Smooth camera orbit
  const camAngle = interpolate(frame, [0, 300], [0.3, 1.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camDist = 6.8;
  const camX = camDist * Math.sin(camAngle);
  const camZ = camDist * Math.cos(camAngle);
  const camY = interpolate(frame, [0, 150, 300], [1.8, 1.4, 2.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#06090E', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Scene Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={1920} height={1080}>
          <LightingRig ambientIntensity={0.3} keyIntensity={2.2} fillIntensity={0.8} rimIntensity={2.0} />
          <ParticleField3D count={200} spread={35} color="#00ADD8" size={0.06} />

          {/* Central 3D Datacenter Server Rack */}
          <ServerRack3D units={6} activeUnit={activeUnit} position={[0, -0.6, 0]} />

          {/* Network Visualization Behind the Rack */}
          <group position={[0, 1.5, -2.5]}>
            <NetworkVisualization3D nodeCount={10} radius={3.5} />
          </group>

          <CinematicCamera basePos={[camX, camY, camZ]} lookAt={[0, 1.2, 0]} shakeIntensity={0.01} />
        </ThreeCanvas>
      </div>

      <FilmGrain opacity={0.035} />

      {/* 2D Typography and Status Callouts */}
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <EditorialTitle
            figureNumber="SYS. 03"
            category="DISTRIBUTED COMPUTE INFRASTRUCTURE"
            headline="Rack Unit 42: Edge Compute Cluster"
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              border: '1.5px solid #10B981',
              color: '#10B981',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.1em',
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
            <span>CONNECTED (0.12ms)</span>
          </div>
        </div>

        <div style={{ maxWidth: '860px' }}>
          <KineticHeadline
            title="DETERMINISTIC CLUSTER TELEMETRY."
            subtitle="Real-time multi-blade load balancing with nanosecond packet forwarding and zero packet drop."
            delay={10}
            highlightWords={['DETERMINISTIC', 'TELEMETRY.']}
            highlightColor="#00ADD8"
          />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <MetricBadge label="Active Throughput" value="1.42 TB/s Symmetrical" color="#00ADD8" delay={15} />
          <MetricBadge label="Cluster Utilization" value="94.8% Active Blades" color="#10B981" delay={20} />
          <MetricBadge label="Thermal Core" value="38.2°C Cryo-Cooled" color="#F59E0B" delay={25} />
          <MetricBadge label="Active Unit" value={`Blade 0${activeUnit + 1} Streaming`} color="#38BDF8" delay={30} />
        </div>
      </div>
    </div>
  );
};
