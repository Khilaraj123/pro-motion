import React from 'react';
import { useCurrentFrame } from 'remotion';
import {
  SVGCharacterImporter,
  RigEditorPreview,
  Character,
} from '../../runtime/character';
import { EditorialTitle, MetricBadge } from '../../components';
import { FilmGrain } from '../../presets';

const SAMPLE_LAYERED_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 380">
  <g id="rightUpperLeg"><rect x="124" y="232" width="20" height="62" rx="10" fill="#1E293B" stroke="#0F172A" stroke-width="2.5"/></g>
  <g id="rightLowerLeg"><rect x="125" y="290" width="18" height="58" rx="9" fill="#0F172A"/><rect x="124" y="342" width="30" height="16" rx="7" fill="#00ADD8"/></g>
  <g id="rightUpperArm"><rect x="136" y="145" width="16" height="54" rx="8" fill="#0284C7" stroke="#0F172A" stroke-width="2.5"/></g>
  <g id="rightLowerArm"><rect x="137" y="195" width="14" height="48" rx="7" fill="#FDBA74"/><circle cx="144" cy="245" r="9" fill="#FDBA74"/></g>
  <g id="torso"><path d="M 90 134 Q 120 128 150 134 L 146 236 L 94 236 Z" fill="#0284C7" stroke="#0F172A" stroke-width="3"/><rect x="106" y="160" width="28" height="14" rx="4" fill="#10B981"/></g>
  <g id="head"><rect x="111" y="118" width="18" height="20" rx="6" fill="#FDBA74"/><circle cx="120" cy="92" r="36" fill="#FDBA74" stroke="#0F172A" stroke-width="3"/></g>
  <g id="hair"><path d="M 84 82 Q 88 48 122 50 Q 154 50 156 82 Q 136 70 120 78 Q 102 70 84 82 Z" fill="#0F172A"/></g>
  <g id="eyes"><circle cx="107" cy="96" r="6" fill="#FFFFFF"/><circle cx="133" cy="96" r="6" fill="#FFFFFF"/><circle cx="107" cy="96" r="3.2" fill="#0F172A"/><circle cx="133" cy="96" r="3.2" fill="#0F172A"/></g>
  <g id="eyebrows"><line x1="99" y1="84" x2="114" y2="84" stroke="#0F172A" stroke-width="3"/><line x1="126" y1="84" x2="141" y2="84" stroke="#0F172A" stroke-width="3"/></g>
  <g id="mouth"><path d="M 108 112 Q 120 122 132 112" fill="none" stroke="#0F172A" stroke-width="2.5"/></g>
  <g id="leftUpperLeg"><rect x="96" y="232" width="20" height="62" rx="10" fill="#1E293B" stroke="#0F172A" stroke-width="2.5"/></g>
  <g id="leftLowerLeg"><rect x="97" y="290" width="18" height="58" rx="9" fill="#0F172A"/><rect x="96" y="342" width="30" height="16" rx="7" fill="#00ADD8"/></g>
  <g id="leftUpperArm"><rect x="88" y="145" width="16" height="54" rx="8" fill="#0284C7" stroke="#0F172A" stroke-width="2.5"/></g>
  <g id="leftLowerArm"><rect x="89" y="195" width="14" height="48" rx="7" fill="#FDBA74"/><circle cx="96" cy="245" r="9" fill="#FDBA74"/></g>
</svg>`;

/**
 * Example 7: Layered SVG character imported, inspected with RigEditorPreview,
 * and animated through walk and wave actions using its extracted SVG parts.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const ImportedSVGRigExample: React.FC = () => {
  const frame = useCurrentFrame();
  const isPreviewPhase = frame < 110;

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#070B12', position: 'relative', overflow: 'hidden' }}>
      <SVGCharacterImporter svgContent={SAMPLE_LAYERED_SVG} characterId="astro-scout">
        {(imported) =>
          isPreviewPhase ? (
            <RigEditorPreview imported={imported} x={480} y={840} scale={1.4} />
          ) : (
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
                <rect y="850" width="1920" height="230" fill="#1E293B" />
              </svg>
              <Character
                rigConfig={imported.rigConfig}
                partMap={imported.partMap}
                x={960}
                y={880}
                scale={1.45}
                actions={[
                  { action: 'walk', startFrame: 110, endFrame: 220, speed: 1.0 },
                  { action: 'wave', startFrame: 220, endFrame: 300, intensity: 1.0 },
                ]}
              />
            </div>
          )
        }
      </SVGCharacterImporter>

      <FilmGrain opacity={0.03} />

      <div style={{ position: 'absolute', inset: 0, padding: '70px 100px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
        <EditorialTitle
          figureNumber="CHAR. 07"
          category="LAYERED SVG IMPORT PIPELINE"
          headline={isPreviewPhase ? 'Phase 1: Automatic Rig Extraction & Pivot Preview' : 'Phase 2: Animating Extracted SVG Parts'}
        />
        <div style={{ display: 'flex', gap: 16 }}>
          <MetricBadge label="Pipeline Stage" value={isPreviewPhase ? 'RIG EDITOR PREVIEW' : 'LIVE SVG SKELETAL ANIMATION'} color="#00ADD8" />
          <MetricBadge label="Extracted Parts" value="14 Independent SVG Groups" color="#10B981" />
        </div>
      </div>
    </div>
  );
};
