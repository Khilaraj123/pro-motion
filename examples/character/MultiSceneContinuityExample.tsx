import React from 'react';
import { interpolate } from 'remotion';
import { Character } from '../../runtime/character';
import { SceneDirector, DirectedScene, AnimatedProp } from '../../runtime/scene';
import { EditorialTitle, MetricBadge } from '../../components';
import { FilmGrain } from '../../presets';

const BriefcaseProp: React.FC = () => (
  <svg width="64" height="52" viewBox="0 0 80 64">
    <rect x="6" y="16" width="68" height="44" rx="6" fill="#1E293B" stroke="#00ADD8" strokeWidth="3" />
    <path d="M 28 16 L 28 8 Q 28 4 32 4 L 48 4 Q 52 4 52 8 L 52 16" fill="none" stroke="#94A3B8" strokeWidth="4" />
    <rect x="28" y="32" width="24" height="8" rx="2" fill="#10B981" />
  </svg>
);

/**
 * Example 6: Character moving across 6 scenes with consistent pose, carried prop,
 * camera continuity, and 5 distinct transitions (wipe, cross-dissolve, zoom, parallax, object-driven).
 * 360 Frames @ 30 FPS (12 Seconds, 1920x1080)
 */
export const MultiSceneContinuityExample: React.FC = () => {
  const scenes: DirectedScene[] = [
    {
      id: 'scene-1-lobby',
      startFrame: 0,
      endFrame: 65,
      render: (f) => {
        const x = interpolate(f, [0, 65], [460, 960], { extrapolateRight: 'clamp' });
        return (
          <div style={{ width: 1920, height: 1080, backgroundColor: '#0B132B', position: 'relative' }}>
            <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
              <rect y="850" width="1920" height="230" fill="#1E293B" />
            </svg>
            <Character archetype="educational" x={x} y={880} scale={1.3} actions={[{ action: 'walk', startFrame: 0, endFrame: 65 }]} />
            <AnimatedProp x={x + 48} y={760}><BriefcaseProp /></AnimatedProp>
            <div style={{ position: 'absolute', left: 100, top: 70 }}><EditorialTitle figureNumber="SCENE 1" category="CONTINUITY" headline="Office Departure (Cut In)" /></div>
          </div>
        );
      },
    },
    {
      id: 'scene-2-corridor',
      startFrame: 65,
      endFrame: 130,
      transitionIn: 'wipe',
      transitionFrames: 16,
      render: (f) => {
        const x = interpolate(f, [0, 65], [380, 1120], { extrapolateRight: 'clamp' });
        return (
          <div style={{ width: 1920, height: 1080, backgroundColor: '#0F172A', position: 'relative' }}>
            <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
              <rect y="850" width="1920" height="230" fill="#334155" />
            </svg>
            <Character archetype="educational" x={x} y={880} scale={1.3} actions={[{ action: 'walk', startFrame: 0, endFrame: 65 }]} />
            <AnimatedProp x={x + 48} y={760}><BriefcaseProp /></AnimatedProp>
            <div style={{ position: 'absolute', left: 100, top: 70 }}><EditorialTitle figureNumber="SCENE 2" category="TRANSITION: WIPE" headline="Transit Corridor" /></div>
          </div>
        );
      },
    },
    {
      id: 'scene-3-street',
      startFrame: 130,
      endFrame: 195,
      transitionIn: 'parallax',
      transitionFrames: 18,
      render: (f) => {
        const x = interpolate(f, [0, 65], [520, 1020], { extrapolateRight: 'clamp' });
        return (
          <div style={{ width: 1920, height: 1080, backgroundColor: '#064E3B', position: 'relative' }}>
            <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
              <rect y="850" width="1920" height="230" fill="#1E293B" />
            </svg>
            <Character archetype="educational" x={x} y={880} scale={1.3} actions={[{ action: 'run', startFrame: 0, endFrame: 65 }]} />
            <AnimatedProp x={x + 52} y={755}><BriefcaseProp /></AnimatedProp>
            <div style={{ position: 'absolute', left: 100, top: 70 }}><EditorialTitle figureNumber="SCENE 3" category="TRANSITION: PARALLAX" headline="City Plaza Sprint" /></div>
          </div>
        );
      },
    },
    {
      id: 'scene-4-datacenter',
      startFrame: 195,
      endFrame: 260,
      transitionIn: 'zoom',
      transitionFrames: 16,
      render: (f) => (
        <div style={{ width: 1920, height: 1080, backgroundColor: '#070B12', position: 'relative' }}>
          <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
            <rect y="850" width="1920" height="230" fill="#0F172A" />
            <rect x="1280" y="340" width="220" height="510" rx="8" fill="#1E293B" stroke="#00ADD8" strokeWidth="3" />
          </svg>
          <Character archetype="educational" x={960} y={880} scale={1.35} facial={{ expression: 'happy' }} actions={[{ action: 'point', startFrame: 0, endFrame: 65 }]} />
          <AnimatedProp x={910} y={770}><BriefcaseProp /></AnimatedProp>
          <div style={{ position: 'absolute', left: 100, top: 70 }}><EditorialTitle figureNumber="SCENE 4" category="TRANSITION: ZOOM" headline="Server Vault Arrival" /></div>
        </div>
      ),
    },
    {
      id: 'scene-5-stage',
      startFrame: 260,
      endFrame: 315,
      transitionIn: 'object-driven',
      transitionFrames: 18,
      render: () => (
        <div style={{ width: 1920, height: 1080, backgroundColor: '#020617', position: 'relative' }}>
          <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
            <rect y="850" width="1920" height="230" fill="#1E293B" />
          </svg>
          <Character archetype="educational" x={960} y={880} scale={1.4} facial={{ expression: 'happy' }} actions={[{ action: 'wave', startFrame: 0, endFrame: 55 }]} />
          <AnimatedProp x={1120} y={830}><BriefcaseProp /></AnimatedProp>
          <div style={{ position: 'absolute', left: 100, top: 70 }}><EditorialTitle figureNumber="SCENE 5" category="TRANSITION: OBJECT-DRIVEN" headline="Mission Complete" /></div>
        </div>
      ),
    },
    {
      id: 'scene-6-outro',
      startFrame: 315,
      endFrame: 360,
      transitionIn: 'cross-dissolve',
      transitionFrames: 16,
      render: () => (
        <div style={{ width: 1920, height: 1080, backgroundColor: '#070B12', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Character archetype="educational" x={960} y={820} scale={1.5} facial={{ expression: 'happy' }} actions={[{ action: 'nod', startFrame: 0, endFrame: 45 }]} />
          <div style={{ position: 'absolute', left: 100, top: 70 }}><EditorialTitle figureNumber="SCENE 6" category="TRANSITION: CROSS-DISSOLVE" headline="Continuity Verified" /></div>
          <div style={{ position: 'absolute', left: 100, bottom: 70 }}><MetricBadge label="Transitions Demonstrated" value="Wipe, Parallax, Zoom, Object-Driven, Cross-Dissolve" color="#10B981" /></div>
        </div>
      ),
    },
  ];

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative' }}>
      <SceneDirector scenes={scenes} />
      <FilmGrain opacity={0.03} />
    </div>
  );
};
