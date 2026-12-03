import React, { useMemo } from 'react';
import { RigBone, RigConfig } from './types';
import { CharacterRig } from './CharacterComponents';

export interface ExtractedSVGPart {
  id: string;
  label: string;
  canonicalPart: string;
  svgContent: string;
  confidence: 'high' | 'medium' | 'uncertain';
}

export interface SVGImportResult {
  characterId: string;
  isLayered: boolean;
  warnings: string[];
  viewBox: { width: number; height: number };
  parts: ExtractedSVGPart[];
  partMap: Record<string, string>;
  rigConfig: RigConfig;
  needsManualMapping: boolean;
}

const PART_MATCHERS: Array<{ canonical: string; patterns: RegExp[] }> = [
  { canonical: 'head', patterns: [/head/i, /cranium/i, /face/i] },
  { canonical: 'hair', patterns: [/hair/i, /bangs/i, /crest/i] },
  { canonical: 'eyes', patterns: [/eye(?!brow)/i, /pupil/i, /visor/i] },
  { canonical: 'eyebrows', patterns: [/eyebrow/i, /brow/i] },
  { canonical: 'mouth', patterns: [/mouth/i, /lips/i, /viseme/i] },
  { canonical: 'torso', patterns: [/torso/i, /chest/i, /body/i, /pelvis/i, /jacket/i] },
  { canonical: 'leftUpperArm', patterns: [/arm_l_upper/i, /left.?upper.?arm/i, /l_arm_upper/i, /arm_l/i, /left.?arm/i] },
  { canonical: 'leftLowerArm', patterns: [/forearm_l/i, /left.?lower.?arm/i, /left.?forearm/i, /hand_l/i] },
  { canonical: 'rightUpperArm', patterns: [/arm_r_upper/i, /right.?upper.?arm/i, /r_arm_upper/i, /arm_r/i, /right.?arm/i] },
  { canonical: 'rightLowerArm', patterns: [/forearm_r/i, /right.?lower.?arm/i, /right.?forearm/i, /hand_r/i] },
  { canonical: 'leftUpperLeg', patterns: [/leg_l_thigh/i, /left.?upper.?leg/i, /left.?thigh/i, /leg_l/i, /left.?leg/i] },
  { canonical: 'leftLowerLeg', patterns: [/shin_l/i, /left.?lower.?leg/i, /left.?shin/i, /boot_l/i, /left.?foot/i] },
  { canonical: 'rightUpperLeg', patterns: [/leg_r_thigh/i, /right.?upper.?leg/i, /right.?thigh/i, /leg_r/i, /right.?leg/i] },
  { canonical: 'rightLowerLeg', patterns: [/shin_r/i, /right.?lower.?leg/i, /right.?shin/i, /boot_r/i, /right.?foot/i] },
  { canonical: 'accessories', patterns: [/scarf/i, /cape/i, /backpack/i, /antenna/i, /weapon/i, /prop/i] },
];

function classifyGroupName(id: string, label: string): { canonical: string; confidence: 'high' | 'medium' | 'uncertain' } {
  const combined = `${id} ${label}`.trim();
  for (const matcher of PART_MATCHERS) {
    if (matcher.patterns.some((p) => p.test(combined))) {
      return { canonical: matcher.canonical, confidence: 'high' };
    }
  }
  return { canonical: id || 'unclassified', confidence: 'uncertain' };
}

/**
 * Parses a layered SVG string (from Inkscape, Illustrator, or SVG tools) into
 * independent animatable body parts and a hierarchical RigConfig.
 */
export function parseLayeredSVG(svgText: string, characterId = 'imported-character'): SVGImportResult {
  const warnings: string[] = [];
  let vbW = 240;
  let vbH = 380;

  const vbMatch = svgText.match(/viewBox=["']\s*([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*["']/i);
  if (vbMatch) {
    vbW = parseFloat(vbMatch[3]) || 240;
    vbH = parseFloat(vbMatch[4]) || 380;
  }

  // Extract top-level or named <g> groups
  const groupRegex = /<g\b([^>]*)>([\s\S]*?)<\/g>/gi;
  const parts: ExtractedSVGPart[] = [];
  const partMap: Record<string, string> = {};

  // Use a balanced tag scanner for top-level <g> blocks inside <svg>
  const svgInnerMatch = svgText.match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
  const inner = svgInnerMatch ? svgInnerMatch[1] : svgText;

  let idx = 0;
  while (idx < inner.length) {
    const start = inner.indexOf('<g', idx);
    if (start === -1) break;
    const openEnd = inner.indexOf('>', start);
    if (openEnd === -1) break;

    const attrs = inner.slice(start + 2, openEnd);
    let depth = 1;
    let cursor = openEnd + 1;
    while (cursor < inner.length && depth > 0) {
      const nextOpen = inner.indexOf('<g', cursor);
      const nextClose = inner.indexOf('</g>', cursor);
      if (nextClose === -1) break;
      if (nextOpen !== -1 && nextOpen < nextClose) {
        depth++;
        cursor = nextOpen + 2;
      } else {
        depth--;
        cursor = nextClose + 4;
      }
    }

    const fullGroup = inner.slice(start, cursor);
    const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
    const labelMatch = attrs.match(/inkscape:label=["']([^"']+)["']/i);
    const rawId = idMatch?.[1] || `group_${parts.length + 1}`;
    const rawLabel = labelMatch?.[1] || rawId;

    const { canonical, confidence } = classifyGroupName(rawId, rawLabel);
    parts.push({
      id: rawId,
      label: rawLabel,
      canonicalPart: canonical,
      svgContent: fullGroup,
      confidence,
    });

    if (!partMap[canonical]) {
      partMap[canonical] = fullGroup;
    } else {
      partMap[canonical] += `\n${fullGroup}`;
    }

    idx = cursor;
  }

  // Check if SVG is flat (no meaningful <g> groups)
  const isLayered = parts.length >= 3;
  const uncertainCount = parts.filter((p) => p.confidence === 'uncertain').length;
  const needsManualMapping = !isLayered || uncertainCount > Math.ceil(parts.length * 0.5);

  if (!isLayered) {
    warnings.push(
      'Flat or minimally grouped SVG detected (< 3 <g> layers). Reliable articulation requires separating body parts (head, torso, arms, legs) into named groups in Inkscape or another vector editor.'
    );
    // Fallback single static group
    partMap['torso'] = inner;
  } else if (uncertainCount > 0) {
    warnings.push(
      `${uncertainCount} layer(s) could not be automatically mapped to canonical body parts. Verify or map them in rig.json before final animation.`
    );
  }

  const cx = vbW * 0.5;
  const root: RigBone = {
    id: 'root',
    name: 'Root',
    pivot: [cx, vbH * 0.94],
    children: [
      {
        id: 'torso',
        name: 'Torso',
        partKey: 'torso',
        pivot: [cx, vbH * 0.6],
        constraints: { minAngle: -30, maxAngle: 30 },
        children: [
          {
            id: 'head',
            name: 'Head',
            partKey: 'head',
            pivot: [cx, vbH * 0.3],
            constraints: { minAngle: -35, maxAngle: 35 },
            children: [
              { id: 'hair', name: 'Hair', partKey: 'hair', pivot: [cx, vbH * 0.22] },
              { id: 'eyes', name: 'Eyes', partKey: 'eyes', pivot: [cx, vbH * 0.26] },
              { id: 'eyebrows', name: 'Eyebrows', partKey: 'eyebrows', pivot: [cx, vbH * 0.23] },
              { id: 'mouth', name: 'Mouth', partKey: 'mouth', pivot: [cx, vbH * 0.31] },
            ],
          },
          {
            id: 'leftUpperArm',
            name: 'Left Upper Arm',
            partKey: 'leftUpperArm',
            pivot: [cx - vbW * 0.09, vbH * 0.38],
            constraints: { minAngle: -165, maxAngle: 165 },
            children: [
              {
                id: 'leftLowerArm',
                name: 'Left Lower Arm',
                partKey: 'leftLowerArm',
                pivot: [cx - vbW * 0.12, vbH * 0.51],
                constraints: { minAngle: -145, maxAngle: 20 },
              },
            ],
          },
          {
            id: 'rightUpperArm',
            name: 'Right Upper Arm',
            partKey: 'rightUpperArm',
            pivot: [cx + vbW * 0.09, vbH * 0.38],
            constraints: { minAngle: -165, maxAngle: 165 },
            children: [
              {
                id: 'rightLowerArm',
                name: 'Right Lower Arm',
                partKey: 'rightLowerArm',
                pivot: [cx + vbW * 0.12, vbH * 0.51],
                constraints: { minAngle: -145, maxAngle: 20 },
              },
            ],
          },
          {
            id: 'leftUpperLeg',
            name: 'Left Upper Leg',
            partKey: 'leftUpperLeg',
            pivot: [cx - vbW * 0.06, vbH * 0.61],
            constraints: { minAngle: -110, maxAngle: 110 },
            children: [
              {
                id: 'leftLowerLeg',
                name: 'Left Lower Leg',
                partKey: 'leftLowerLeg',
                pivot: [cx - vbW * 0.06, vbH * 0.77],
                constraints: { minAngle: -10, maxAngle: 130 },
              },
            ],
          },
          {
            id: 'rightUpperLeg',
            name: 'Right Upper Leg',
            partKey: 'rightUpperLeg',
            pivot: [cx + vbW * 0.06, vbH * 0.61],
            constraints: { minAngle: -110, maxAngle: 110 },
            children: [
              {
                id: 'rightLowerLeg',
                name: 'Right Lower Leg',
                partKey: 'rightLowerLeg',
                pivot: [cx + vbW * 0.06, vbH * 0.77],
                constraints: { minAngle: -10, maxAngle: 130 },
              },
            ],
          },
        ],
      },
    ],
  };

  // Suppress unused warning
  void groupRegex;

  return {
    characterId,
    isLayered,
    warnings,
    viewBox: { width: vbW, height: vbH },
    parts,
    partMap,
    needsManualMapping,
    rigConfig: {
      characterId,
      name: characterId,
      version: '1.0.0',
      viewBox: { width: vbW, height: vbH },
      groundPlaneY: vbH * 0.95,
      root,
    },
  };
}

// ============================================================================
// React Components: SVGCharacterImporter, SVGPartExtractor, RigEditorPreview
// ============================================================================
export const SVGCharacterImporter: React.FC<{
  svgContent: string;
  characterId?: string;
  children: (imported: SVGImportResult) => React.ReactNode;
}> = ({ svgContent, characterId = 'imported-character', children }) => {
  const result = useMemo(() => parseLayeredSVG(svgContent, characterId), [svgContent, characterId]);
  return <>{children(result)}</>;
};

export const SVGPartExtractor: React.FC<{
  svgContent: string;
  partName: string;
  width?: number;
  height?: number;
}> = ({ svgContent, partName, width = 160, height = 160 }) => {
  const parsed = useMemo(() => parseLayeredSVG(svgContent, 'extractor'), [svgContent]);
  const markup = parsed.partMap[partName];
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${parsed.viewBox.width} ${parsed.viewBox.height}`}
      style={{ overflow: 'visible' }}
    >
      {markup ? <g dangerouslySetInnerHTML={{ __html: markup }} /> : null}
    </svg>
  );
};

function flattenBones(bone: RigBone, depth = 0): Array<{ bone: RigBone; depth: number }> {
  const list: Array<{ bone: RigBone; depth: number }> = [{ bone, depth }];
  bone.children?.forEach((c) => {
    list.push(...flattenBones(c, depth + 1));
  });
  return list;
}

export const RigEditorPreview: React.FC<{
  imported: SVGImportResult;
  x?: number;
  y?: number;
  scale?: number;
}> = ({ imported, x = 420, y = 780, scale = 1 }) => {
  const bones = useMemo(() => flattenBones(imported.rigConfig.root), [imported]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', fontFamily: 'Inter, sans-serif' }}>
      {/* Character Rig Render */}
      <CharacterRig
        rigConfig={imported.rigConfig}
        partMap={imported.partMap}
        x={x}
        y={y}
        scale={scale}
      />

      {/* Joint Pivot Overlay */}
      <svg
        width={imported.viewBox.width}
        height={imported.viewBox.height}
        viewBox={`0 0 ${imported.viewBox.width} ${imported.viewBox.height}`}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          transform: `translate(-50%, -100%) scale(${scale})`,
          transformOrigin: '50% 100%',
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        {bones.map(({ bone }) => {
          const isLeft = bone.id.startsWith('left');
          const isCenterFace = ['hair', 'eyes', 'eyebrows', 'mouth', 'head', 'torso'].includes(bone.id);
          const labelX = isLeft ? bone.pivot[0] - 8 : isCenterFace ? bone.pivot[0] + 46 : bone.pivot[0] + 8;
          const anchor = isLeft ? 'end' : 'start';
          return (
            <g key={bone.id}>
              {isCenterFace && (
                <line
                  x1={bone.pivot[0]}
                  y1={bone.pivot[1]}
                  x2={labelX - 3}
                  y2={bone.pivot[1]}
                  stroke="rgba(56, 189, 248, 0.45)"
                  strokeWidth={0.8}
                />
              )}
              <circle cx={bone.pivot[0]} cy={bone.pivot[1]} r={4} fill="#00ADD8" stroke="#FFFFFF" strokeWidth={1.2} />
              <text x={labelX} y={bone.pivot[1] + 3} textAnchor={anchor} fill="#38BDF8" fontSize={8} fontFamily="monospace">
                {bone.id}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Extracted Parts & Hierarchy Panel */}
      <div
        style={{
          position: 'absolute',
          right: 60,
          top: 80,
          width: 480,
          backgroundColor: 'rgba(11, 15, 23, 0.92)',
          border: '1px solid rgba(0, 173, 216, 0.35)',
          borderRadius: 12,
          padding: 24,
          color: '#E2E8F0',
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: '#00ADD8', letterSpacing: '0.1em', marginBottom: 8 }}>
          RIG HIERARCHY & PART VALIDATION
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>
          {imported.characterId} ({imported.parts.length} SVG groups)
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 420, overflow: 'hidden' }}>
          {bones.map(({ bone, depth }) => (
            <div key={bone.id} style={{ paddingLeft: depth * 14, fontSize: 13, fontFamily: 'monospace', display: 'flex', justifyContent: 'space-between' }}>
              <span>├─ {bone.id}</span>
              <span style={{ color: bone.partKey && imported.partMap[bone.partKey] ? '#10B981' : '#64748B' }}>
                {bone.partKey && imported.partMap[bone.partKey] ? 'BOUND' : 'PIVOT'}
              </span>
            </div>
          ))}
        </div>
        {imported.warnings.length > 0 && (
          <div style={{ marginTop: 14, padding: 10, borderRadius: 6, backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#FBBF24', fontSize: 12 }}>
            {imported.warnings[0]}
          </div>
        )}
      </div>
    </div>
  );
};
