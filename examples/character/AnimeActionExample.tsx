import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Character, FacialAnimator } from '../../runtime/character';
import { CameraDirector, CameraShotCue } from '../../runtime/scene';
import { EditorialTitle, MetricBadge } from '../../components';
import { FilmGrain } from '../../presets';

const ANIME_SHOTS: CameraShotCue[] = [
  { startFrame: 0, endFrame: 80, preset: 'wide', target: [960, 740] },
  { startFrame: 81, endFrame: 170, preset: 'push-in', target: [960, 620], intensity: 1.1 },
  { startFrame: 171, endFrame: 235, preset: 'extreme-close-up', target: [960, 560], intensity: 1.4 },
  { startFrame: 236, endFrame: 300, preset: 'pull-back', target: [960, 680], intensity: 1.0 },
];

/**
 * Example 2: Anime-inspired character with expressive facial states,
 * dynamic poses, speed lines, and cinematic camera framing.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const AnimeActionExample: React.FC = () => {
  const frame = useCurrentFrame();
  const showSpeedLines = frame >= 80 && frame <= 240;

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#070B12', position: 'relative', overflow: 'hidden' }}>
      <CameraDirector shots={ANIME_SHOTS}>
        {/* Dramatic Cyber-Dojo Backdrop */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <rect width="1920" height="1080" fill="#070B12" />
          <circle cx="960" cy="480" r="340" fill="none" stroke="#00ADD8" strokeWidth="3" opacity="0.25" />
          <circle cx="960" cy="480" r="240" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" opacity="0.5" />
          <rect y="850" width="1920" height="230" fill="#0B132B" />
          <line x1="0" y1="850" x2="1920" y2="850" stroke="#00ADD8" strokeWidth="4" />
        </svg>

        {/* Speed Lines Overlay during dynamic action */}
        {showSpeedLines && (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <g stroke="#38BDF8" strokeWidth="3" opacity={0.45}>
              {Array.from({ length: 18 }).map((_, i) => {
                const y = 80 + i * 54 + ((frame * 17 + i * 31) % 24);
                const xStart = i % 2 === 0 ? 40 : 1420;
                const xEnd = i % 2 === 0 ? 480 : 1880;
                return <line key={i} x1={xStart} y1={y} x2={xEnd} y2={y} />;
              })}
            </g>
          </svg>
        )}

        <FacialAnimator
          timeline={[
            { startFrame: 0, endFrame: 75, expression: 'neutral', eyeDirection: [0, 0] },
            { startFrame: 76, endFrame: 165, expression: 'angry', eyeDirection: [1, 0] },
            { startFrame: 166, endFrame: 235, expression: 'surprised', eyeDirection: [0, -0.3] },
            { startFrame: 236, endFrame: 300, expression: 'happy', eyeDirection: [0, 0] },
          ]}
        >
          {(facial) => (
            <Character
              archetype="anime"
              animationStyle="anime"
              x={960}
              y={880}
              scale={1.45}
              facial={facial}
              actions={[
                { action: 'idle', startFrame: 0, endFrame: 80 },
                { action: 'run', startFrame: 80, endFrame: 170, speed: 1.3, intensity: 1.2 },
                { action: 'jump', startFrame: 170, endFrame: 245, duration: 75, intensity: 1.1 },
                { action: 'point', startFrame: 245, endFrame: 300, intensity: 1.0 },
              ]}
            />
          )}
        </FacialAnimator>
      </CameraDirector>

      <FilmGrain opacity={0.045} />

      <div style={{ position: 'absolute', inset: 0, padding: '70px 100px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
        <EditorialTitle figureNumber="CHAR. 02" category="ANIME-INSPIRED MOTION" headline="Animate-on-2s, Smear Lines & Camera Director" />
        <div style={{ display: 'flex', gap: 16 }}>
          <MetricBadge label="Framing" value={frame < 80 ? 'WIDE' : frame < 170 ? 'PUSH-IN' : frame < 235 ? 'EXTREME CLOSE-UP' : 'PULL-BACK'} color="#38BDF8" />
          <MetricBadge label="Style" value="ANIME (2-Frame Quantized)" color="#F59E0B" />
        </div>
      </div>
    </div>
  );
};
