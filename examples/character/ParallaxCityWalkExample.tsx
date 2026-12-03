import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Character } from '../../runtime/character';
import { ParallaxEnvironment } from '../../components/illustration';
import { EditorialTitle, MetricBadge } from '../../components';
import { FilmGrain } from '../../presets';

/**
 * Example 3: Character walking through a multi-layer parallax 2D city.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const ParallaxCityWalkExample: React.FC = () => {
  const frame = useCurrentFrame();

  const cameraX = interpolate(frame, [0, 300], [0, 1400], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const charScreenX = interpolate(frame, [0, 300], [420, 1120], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#070B12', position: 'relative', overflow: 'hidden' }}>
      <ParallaxEnvironment
        cameraX={cameraX}
        cameraY={0}
        planes={[
          {
            id: 'sky',
            depthFactor: 0.05,
            content: (
              <svg width="2400" height="1080" viewBox="0 0 2400 1080">
                <rect width="2400" height="1080" fill="#070B12" />
                <circle cx="1650" cy="220" r="90" fill="#E0F2FE" opacity="0.15" />
              </svg>
            ),
          },
          {
            id: 'far-skyline',
            depthFactor: 0.25,
            content: (
              <svg width="3200" height="1080" viewBox="0 0 3200 1080">
                {[120, 360, 580, 860, 1120, 1420, 1740, 2060, 2380, 2700].map((bx, i) => {
                  const h = 320 + ((i * 97) % 240);
                  return <rect key={i} x={bx} y={840 - h} width={170} height={h} fill="#1E293B" rx="4" />;
                })}
              </svg>
            ),
          },
          {
            id: 'mid-skyline',
            depthFactor: 0.55,
            content: (
              <svg width="3600" height="1080" viewBox="0 0 3600 1080">
                {[80, 420, 780, 1180, 1520, 1900, 2280, 2660, 3040].map((bx, i) => {
                  const h = 240 + ((i * 73) % 190);
                  return (
                    <g key={i}>
                      <rect x={bx} y={860 - h} width={220} height={h} fill="#0F172A" stroke="#334155" strokeWidth="2" />
                      <rect x={bx + 24} y={880 - h} width={40} height={14} fill="#00ADD8" opacity="0.6" />
                      <rect x={bx + 90} y={880 - h} width={40} height={14} fill="#10B981" opacity="0.5" />
                    </g>
                  );
                })}
              </svg>
            ),
          },
          {
            id: 'street',
            depthFactor: 1.0,
            content: (
              <svg width="4200" height="1080" viewBox="0 0 4200 1080">
                <rect y="860" width="4200" height="220" fill="#1E293B" />
                <line x1="0" y1="860" x2="4200" y2="860" stroke="#00ADD8" strokeWidth="4" />
                {Array.from({ length: 18 }).map((_, i) => (
                  <rect key={i} x={i * 240 + 40} y="950" width="110" height="12" rx="4" fill="#475569" />
                ))}
              </svg>
            ),
          },
        ]}
      />

      {/* Walking Character on Street Depth Plane */}
      <Character
        archetype="educational"
        animationStyle="educational"
        x={charScreenX}
        y={900}
        scale={1.35}
        facial={{ expression: 'happy', eyeDirection: [0.6, 0] }}
        actions={[{ action: 'walk', startFrame: 0, endFrame: 300, speed: 1.15 }]}
      />

      {/* Foreground Silhouette Streetlight Poles */}
      <ParallaxEnvironment
        cameraX={cameraX}
        cameraY={0}
        planes={[
          {
            id: 'fg-poles',
            depthFactor: 1.45,
            content: (
              <svg width="4800" height="1080" viewBox="0 0 4800 1080">
                {[500, 1450, 2400, 3350].map((px, i) => (
                  <g key={i}>
                    <rect x={px} y="240" width="18" height="840" fill="#020617" />
                    <circle cx={px + 9} cy="240" r="22" fill="#38BDF8" opacity="0.5" />
                  </g>
                ))}
              </svg>
            ),
          },
        ]}
      />

      <FilmGrain opacity={0.035} />

      <div style={{ position: 'absolute', inset: 0, padding: '70px 100px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
        <EditorialTitle figureNumber="CHAR. 03" category="MULTI-PLANE PARALLAX" headline="2D City Walk & Depth Layer Tracking" />
        <div style={{ display: 'flex', gap: 16 }}>
          <MetricBadge label="Camera Pan" value={`${Math.round(cameraX)} px`} color="#00ADD8" />
          <MetricBadge label="Depth Planes" value="5 Parallax Layers (0.05x -> 1.45x)" color="#10B981" />
        </div>
      </div>
    </div>
  );
};
