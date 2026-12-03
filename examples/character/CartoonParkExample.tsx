import React from 'react';
import { useCurrentFrame } from 'remotion';
import {
  Character,
  CharacterPath,
  FacialAnimator,
  LipSyncAnimator,
  LipSyncCue,
} from '../../runtime/character';
import { EditorialTitle, MetricBadge } from '../../components';
import { FilmGrain } from '../../presets';

const TALK_CUES: LipSyncCue[] = [
  { startFrame: 155, endFrame: 165, viseme: 'A' },
  { startFrame: 166, endFrame: 174, viseme: 'O' },
  { startFrame: 175, endFrame: 184, viseme: 'E' },
  { startFrame: 185, endFrame: 194, viseme: 'M' },
  { startFrame: 195, endFrame: 208, viseme: 'A' },
  { startFrame: 209, endFrame: 220, viseme: 'L' },
  { startFrame: 221, endFrame: 235, viseme: 'O' },
  { startFrame: 236, endFrame: 255, viseme: 'E' },
];

/**
 * Example 1: Cartoon character waving, walking, and talking in a 2D illustrated park.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const CartoonParkExample: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#0F172A', position: 'relative', overflow: 'hidden' }}>
      {/* Illustrated 2D Park Backdrop */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="parkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C4A6E" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="1920" height="820" fill="url(#parkSky)" />
        {/* Sun & Distant Hills */}
        <circle cx="1580" cy="210" r="85" fill="#FDE047" opacity="0.9" />
        <path d="M 0 760 Q 420 620 900 740 T 1920 710 L 1920 840 L 0 840 Z" fill="#065F46" />
        {/* Stylized Trees */}
        {[280, 620, 1420, 1700].map((tx, i) => (
          <g key={i} transform={`translate(${tx}, 670)`}>
            <rect x="-12" y="40" width="24" height="120" fill="#78350F" />
            <circle cx="0" cy="20" r="68" fill="#10B981" />
            <circle cx="-35" cy="40" r="46" fill="#059669" />
          </g>
        ))}
        {/* Park Path */}
        <rect y="820" width="1920" height="260" fill="#1E293B" />
        <rect y="820" width="1920" height="16" fill="#10B981" />
      </svg>

      {/* Character Path + Composable Actions (Walk -> Wave -> Talk) */}
      <CharacterPath
        waypoints={[
          { frame: 0, x: 340, y: 890, scale: 1.35 },
          { frame: 110, x: 960, y: 890, scale: 1.35 },
          { frame: 300, x: 960, y: 890, scale: 1.35 },
        ]}
      >
        {({ x, y, scale, flipX }) => (
          <FacialAnimator
            timeline={[
              { startFrame: 0, endFrame: 110, expression: 'happy', eyeDirection: [1, 0] },
              { startFrame: 111, endFrame: 150, expression: 'surprised', eyeDirection: [0, 0] },
              { startFrame: 151, endFrame: 300, expression: 'happy', eyeDirection: [0, 0] },
            ]}
          >
            {(facial) => (
              <LipSyncAnimator cues={TALK_CUES}>
                {(cues, isTalking) => (
                  <Character
                    archetype="cartoon"
                    animationStyle="cartoon"
                    x={x}
                    y={y}
                    scale={scale}
                    flipX={flipX}
                    facial={facial}
                    lipSyncCues={cues}
                    isTalking={isTalking}
                    actions={[
                      { action: 'walk', startFrame: 0, endFrame: 110, speed: 1.1 },
                      { action: 'wave', startFrame: 105, endFrame: 165, intensity: 1.0 },
                      { action: 'talk', startFrame: 155, endFrame: 290, intensity: 0.9 },
                    ]}
                  />
                )}
              </LipSyncAnimator>
            )}
          </FacialAnimator>
        )}
      </CharacterPath>

      {/* Dialogue Caption */}
      {frame >= 155 && frame <= 270 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 320,
            transform: 'translateX(-50%)',
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            padding: '16px 28px',
            borderRadius: 16,
            fontSize: 24,
            fontWeight: 800,
            boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
          }}
        >
          "Hey there! Let&apos;s explore deterministic 2D rigging!"
        </div>
      )}

      <FilmGrain opacity={0.03} />

      <div style={{ position: 'absolute', inset: 0, padding: '70px 100px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
        <EditorialTitle figureNumber="CHAR. 01" category="CARTOON ACTION & LIP-SYNC" headline="Walk, Wave & Dialogue Sequencing" />
        <div style={{ display: 'flex', gap: 16 }}>
          <MetricBadge
            label="Active Action"
            value={frame < 110 ? 'WALK CYCLE' : frame < 160 ? 'WAVE GESTURE' : 'TALK + VISEMES'}
            color="#00ADD8"
          />
          <MetricBadge label="Style Profile" value="CARTOON (Squash & Stretch)" color="#10B981" />
        </div>
      </div>
    </div>
  );
};
