import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { evaluateActions, blendPoses, evaluateActionPose } from './actions';
import { resolveFacialState } from './facial';
import { clampJointAngle, solveTwoBoneIK } from './ik';
import {
  ActionPresetName,
  AnimationStyleName,
  BoneTransform,
  CharacterActionConfig,
  CharacterPose as CharacterPoseType,
  ExpressionName,
  FacialState,
  LipSyncCue,
  RigBone,
  RigConfig,
} from './types';

// ============================================================================
// 1. CharacterPart: Hierarchical SVG bone with pivot, joint limits & children
// ============================================================================
export interface CharacterPartProps {
  bone: RigBone;
  pose?: CharacterPoseType;
  partMap?: Record<string, string>;
  children?: React.ReactNode;
}

export const CharacterPart: React.FC<CharacterPartProps> = ({
  bone,
  pose,
  partMap,
  children,
}) => {
  const bt: BoneTransform = pose?.bones[bone.id] || {};
  const rawRot = (bone.defaultRotation ?? 0) + (bt.rotation ?? 0);
  const clampedRot = clampJointAngle(rawRot, bone.constraints);
  const tx = (bone.position?.[0] ?? 0) + (bt.x ?? 0);
  const ty = (bone.position?.[1] ?? 0) + (bt.y ?? 0);
  const sx = bt.scaleX ?? 1;
  const sy = bt.scaleY ?? 1;
  const [px, py] = bone.pivot;

  const svgMarkup = bone.svgContent ?? (bone.partKey && partMap ? partMap[bone.partKey] : undefined);

  return (
    <g
      id={`rig-bone-${bone.id}`}
      transform={`translate(${tx}, ${ty}) translate(${px}, ${py}) rotate(${clampedRot}) scale(${sx}, ${sy}) translate(${-px}, ${-py})`}
    >
      {svgMarkup ? <g dangerouslySetInnerHTML={{ __html: svgMarkup }} /> : null}
      {children}
      {bone.children?.map((child) => (
        <CharacterPart key={child.id} bone={child} pose={pose} partMap={partMap} />
      ))}
    </g>
  );
};

// ============================================================================
// 2. CharacterRig: Articulated 2D Skeletal Rig (Custom SVG or Built-in Archetypes)
// ============================================================================
export type CharacterArchetype = 'cartoon' | 'anime' | 'educational' | 'mascot';

export interface CharacterPalette {
  skin: string;
  hair: string;
  primary: string;
  secondary: string;
  accent: string;
  outline: string;
  eye: string;
}

export const DEFAULT_ARCHETYPE_PALETTES: Record<CharacterArchetype, CharacterPalette> = {
  cartoon: {
    skin: '#FDBA74',
    hair: '#334155',
    primary: '#0284C7',
    secondary: '#1E293B',
    accent: '#F59E0B',
    outline: '#0F172A',
    eye: '#0F172A',
  },
  anime: {
    skin: '#FDE6D8',
    hair: '#0F172A',
    primary: '#1E293B',
    secondary: '#0F172A',
    accent: '#00ADD8',
    outline: '#090D16',
    eye: '#0284C7',
  },
  educational: {
    skin: '#FCD34D',
    hair: '#1E293B',
    primary: '#00ADD8',
    secondary: '#0F172A',
    accent: '#10B981',
    outline: '#0F172A',
    eye: '#0F172A',
  },
  mascot: {
    skin: '#38BDF8',
    hair: '#0284C7',
    primary: '#0F172A',
    secondary: '#1E293B',
    accent: '#10B981',
    outline: '#020617',
    eye: '#00E5FF',
  },
};

export interface CharacterRigProps {
  rigConfig?: RigConfig;
  partMap?: Record<string, string>;
  archetype?: CharacterArchetype;
  palette?: Partial<CharacterPalette>;
  pose?: CharacterPoseType;
  facial?: FacialState;
  isTalking?: boolean;
  lipSyncCues?: LipSyncCue[];
  autoBlink?: boolean;
  blinkSeed?: number;
  flipX?: boolean;
  scale?: number;
  x?: number;
  y?: number;
  showShadow?: boolean;
  shadowOpacity?: number;
  style?: React.CSSProperties;
}

export const CharacterRig: React.FC<CharacterRigProps> = ({
  rigConfig,
  partMap,
  archetype = 'cartoon',
  palette: customPalette,
  pose = { bones: {} },
  facial = {},
  isTalking = false,
  lipSyncCues,
  autoBlink = true,
  blinkSeed = 0,
  flipX = false,
  scale = 1,
  x = 0,
  y = 0,
  showShadow = true,
  shadowOpacity = 0.35,
  style,
}) => {
  const frame = useCurrentFrame();
  const face = resolveFacialState(frame, facial, {
    autoBlink,
    blinkSeed,
    isTalking,
    lipSyncCues,
  });

  const pal: CharacterPalette = {
    ...DEFAULT_ARCHETYPE_PALETTES[archetype],
    ...customPalette,
  };

  const [rx, ry] = pose.rootOffset ?? [0, 0];
  const [rsx, rsy] = pose.rootScale ?? [1, 1];
  const [sqx, sqy] = pose.squashStretch ?? [1, 1];
  const totalScaleX = scale * (flipX ? -1 : 1) * rsx * sqx;
  const totalScaleY = scale * rsy * sqy;

  // Custom Imported SVG Rig Path
  if (rigConfig) {
    const vb = rigConfig.viewBox;
    return (
      <div
        style={{
          position: 'absolute',
          left: x + rx,
          top: y + ry,
          transform: `translate(-50%, -100%) scale(${totalScaleX}, ${totalScaleY})`,
          transformOrigin: '50% 100%',
          pointerEvents: 'none',
          ...style,
        }}
      >
        <svg
          width={vb.width}
          height={vb.height}
          viewBox={`0 0 ${vb.width} ${vb.height}`}
          style={{ overflow: 'visible' }}
        >
          {showShadow && (
            <ellipse
              cx={vb.width / 2}
              cy={rigConfig.groundPlaneY}
              rx={vb.width * 0.22}
              ry={12}
              fill={`rgba(0,0,0,${shadowOpacity})`}
            />
          )}
          <CharacterPart bone={rigConfig.root} pose={pose} partMap={partMap} />
        </svg>
      </div>
    );
  }

  // Built-in Articulated Vector Character Rig (240x380 viewBox, foot-anchored at y=360)
  const b = (id: string): BoneTransform => pose.bones[id] || {};
  const rot = (id: string) => b(id).rotation ?? 0;
  const offX = (id: string) => b(id).x ?? 0;
  const offY = (id: string) => b(id).y ?? 0;
  const isAnime = archetype === 'anime';
  const isMascot = archetype === 'mascot';

  return (
    <div
      style={{
        position: 'absolute',
        left: x + rx,
        top: y + ry,
        transform: `translate(-50%, -100%) scale(${totalScaleX}, ${totalScaleY})`,
        transformOrigin: '50% 100%',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg width="240" height="380" viewBox="0 0 240 380" style={{ overflow: 'visible' }}>
        {/* Ground Contact Shadow */}
        {showShadow && (
          <ellipse cx="120" cy="364" rx="52" ry="12" fill={`rgba(0, 0, 0, ${shadowOpacity})`} />
        )}

        {/* Smear / Speed Accent Lines when running/jumping fast */}
        {(pose.smearIntensity ?? 0) > 0.2 && (
          <g opacity={Math.min(0.85, pose.smearIntensity ?? 0)} stroke={pal.accent} strokeWidth="2.5" strokeLinecap="round">
            <line x1="10" y1="130" x2="65" y2="130" />
            <line x1="20" y1="195" x2="72" y2="195" />
            <line x1="5" y1="265" x2="55" y2="265" />
          </g>
        )}

        {/* Back Arm (Right) */}
        <g transform={`translate(142, 145) rotate(${rot('rightUpperArm')})`}>
          <rect x="-8" y="0" width="16" height="54" rx="8" fill={pal.primary} stroke={pal.outline} strokeWidth="2.5" />
          <g transform={`translate(0, 50) rotate(${rot('rightLowerArm')})`}>
            <rect x="-7" y="0" width="14" height="48" rx="7" fill={pal.skin} stroke={pal.outline} strokeWidth="2.5" />
            <circle cx="0" cy="50" r="9" fill={pal.skin} stroke={pal.outline} strokeWidth="2.5" />
          </g>
        </g>

        {/* Back Leg (Right) */}
        <g transform={`translate(134, 232) rotate(${rot('rightUpperLeg')})`}>
          <rect x="-10" y="0" width="20" height="62" rx="10" fill={pal.secondary} stroke={pal.outline} strokeWidth="2.5" />
          <g transform={`translate(0, 58) rotate(${rot('rightLowerLeg')})`}>
            <rect x="-9" y="0" width="18" height="58" rx="9" fill={pal.secondary} stroke={pal.outline} strokeWidth="2.5" />
            <g transform={`translate(0, 56) rotate(${rot('rightFoot')})`}>
              <rect x="-10" y="-4" width="32" height="16" rx="7" fill={pal.outline} />
            </g>
          </g>
        </g>

        {/* Torso + Pelvis */}
        <g
          transform={`translate(120, 230) rotate(${rot('torso')}) scale(${b('torso').scaleX ?? 1}, ${b('torso').scaleY ?? 1}) translate(-120, -230)`}
        >
          {/* Jacket / Shirt */}
          <path
            d={isAnime ? 'M 94 134 L 146 134 L 140 236 L 100 236 Z' : 'M 90 134 Q 120 128 150 134 L 146 236 L 94 236 Z'}
            fill={pal.primary}
            stroke={pal.outline}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Collar / Accent Stripe */}
          <path d="M 105 135 L 120 154 L 135 135" fill="none" stroke={pal.accent} strokeWidth="4" strokeLinecap="round" />
          {isMascot && (
            <circle cx="120" cy="182" r="11" fill={pal.accent} stroke={pal.outline} strokeWidth="2" />
          )}

          {/* Head Assembly (Child of Torso) */}
          <g transform={`translate(${120 + offX('head')}, ${102 + offY('head')}) rotate(${rot('head')}) scale(${b('head').scaleX ?? 1}, 1)`}>
            {/* Neck */}
            <rect x="-9" y="16" width="18" height="20" rx="6" fill={pal.skin} stroke={pal.outline} strokeWidth="2.5" />

            {/* Back Hair / Scarf for Anime */}
            {isAnime && (
              <path
                d="M -34 10 Q -48 25 -40 46 Q -20 35 -10 28 Z"
                fill={pal.accent}
                stroke={pal.outline}
                strokeWidth="2.5"
              />
            )}

            {/* Cranium */}
            <path
              d={
                isAnime
                  ? 'M -34 -18 Q -34 -46 0 -46 Q 34 -46 34 -18 Q 34 18 0 32 Q -34 18 -34 -18 Z'
                  : 'M -36 -10 A 36 36 0 1 1 36 -10 A 36 34 0 1 1 -36 -10 Z'
              }
              fill={pal.skin}
              stroke={pal.outline}
              strokeWidth="3"
            />

            {/* Hair Crest */}
            {!isMascot ? (
              <path
                d={
                  isAnime
                    ? 'M -38 -16 Q -34 -56 4 -54 Q 40 -52 38 -14 L 28 -26 L 14 -12 L 2 -28 L -14 -12 L -26 -24 Z'
                    : 'M -36 -18 Q -32 -50 2 -48 Q 34 -48 36 -18 Q 16 -30 0 -22 Q -18 -30 -36 -18 Z'
                }
                fill={pal.hair}
                stroke={pal.outline}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            ) : (
              /* Mascot Antenna */
              <g>
                <line x1="0" y1="-44" x2="0" y2="-62" stroke={pal.outline} strokeWidth="3" />
                <circle cx="0" cy="-65" r="7" fill={pal.accent} stroke={pal.outline} strokeWidth="2.5" />
              </g>
            )}

            {/* Cheek Blush */}
            {face.blushOpacity > 0 && (
              <g opacity={face.blushOpacity}>
                <ellipse cx="-20" cy="8" rx="7" ry="3.5" fill="#FB7185" />
                <ellipse cx="20" cy="8" rx="7" ry="3.5" fill="#FB7185" />
              </g>
            )}

            {/* Eyes + Pupils + Blink */}
            {[-13, 13].map((ex, idx) => {
              const eyeScaleY = Math.max(0.08, 1 - face.blink);
              const eyeR = isAnime ? 7.5 : 6.5;
              return (
                <g key={idx} transform={`translate(${ex}, -4) scale(1, ${eyeScaleY})`}>
                  {isMascot ? (
                    <rect x="-7" y="-7" width="14" height="14" rx="4" fill="#020617" />
                  ) : (
                    <ellipse cx="0" cy="0" rx={eyeR} ry={eyeR * (isAnime ? 1.25 : 1.05)} fill="#FFFFFF" stroke={pal.outline} strokeWidth="2" />
                  )}
                  <circle
                    cx={face.eyeX * 0.6}
                    cy={face.eyeY * 0.6}
                    r={isAnime ? 4.2 : 3.6}
                    fill={pal.eye}
                  />
                  <circle cx={face.eyeX * 0.6 - 1.5} cy={face.eyeY * 0.6 - 2} r="1.5" fill="#FFFFFF" />
                </g>
              );
            })}

            {/* Eyebrows */}
            <g transform={`translate(0, ${-16 + face.eyebrowOffset})`}>
              <line
                x1="-21"
                y1="0"
                x2="-6"
                y2="0"
                stroke={pal.outline}
                strokeWidth="3"
                strokeLinecap="round"
                transform={`rotate(${-face.eyebrowTilt}, -13, 0)`}
              />
              <line
                x1="6"
                y1="0"
                x2="21"
                y2="0"
                stroke={pal.outline}
                strokeWidth="3"
                strokeLinecap="round"
                transform={`rotate(${face.eyebrowTilt}, 13, 0)`}
              />
            </g>

            {/* Mouth / Lip-Sync Viseme */}
            <g transform="translate(0, 15)">
              <path
                d={face.mouthPath}
                fill={face.mouthOpen > 0.25 ? '#7F1D1D' : 'none'}
                stroke={pal.outline}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Expressive Sweat Drop */}
            {face.sweatDrop && (
              <path
                d="M 28 -26 Q 34 -16 28 -12 Q 22 -16 28 -26 Z"
                fill="#38BDF8"
                stroke={pal.outline}
                strokeWidth="1.5"
              />
            )}
          </g>
        </g>

        {/* Front Leg (Left) */}
        <g transform={`translate(106, 232) rotate(${rot('leftUpperLeg')})`}>
          <rect x="-10" y="0" width="20" height="62" rx="10" fill={pal.secondary} stroke={pal.outline} strokeWidth="2.5" />
          <g transform={`translate(0, 58) rotate(${rot('leftLowerLeg')})`}>
            <rect x="-9" y="0" width="18" height="58" rx="9" fill={pal.secondary} stroke={pal.outline} strokeWidth="2.5" />
            <g transform={`translate(0, 56) rotate(${rot('leftFoot')})`}>
              <rect x="-10" y="-4" width="32" height="16" rx="7" fill={pal.outline} />
            </g>
          </g>
        </g>

        {/* Front Arm (Left) */}
        <g transform={`translate(98, 145) rotate(${rot('leftUpperArm')})`}>
          <rect x="-8" y="0" width="16" height="54" rx="8" fill={pal.primary} stroke={pal.outline} strokeWidth="2.5" />
          <g transform={`translate(0, 50) rotate(${rot('leftLowerArm')})`}>
            <rect x="-7" y="0" width="14" height="48" rx="7" fill={pal.skin} stroke={pal.outline} strokeWidth="2.5" />
            <circle cx="0" cy="50" r="9" fill={pal.skin} stroke={pal.outline} strokeWidth="2.5" />
          </g>
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 3. High-Level Character, Action, Animator, Facial & Path Components
// ============================================================================
export interface CharacterProps extends Omit<CharacterRigProps, 'pose'> {
  actions?: CharacterActionConfig[];
  pose?: CharacterPoseType;
  animationStyle?: AnimationStyleName;
}

export const Character: React.FC<CharacterProps> = ({
  actions,
  pose: explicitPose,
  animationStyle = 'cartoon',
  isTalking: explicitTalking,
  ...rigProps
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const evaluatedPose = actions
    ? evaluateActions(actions, frame, fps, animationStyle)
    : explicitPose ?? evaluateActionPose('idle', frame, fps, { style: animationStyle });

  const isTalking =
    explicitTalking ??
    Boolean(
      actions?.some((a) => {
        const s = a.startFrame ?? 0;
        const e = a.endFrame ?? (a.duration ? s + a.duration : Infinity);
        return a.action === 'talk' && frame >= s && frame <= e;
      })
    );

  return <CharacterRig {...rigProps} pose={evaluatedPose} isTalking={isTalking} />;
};

export const CharacterPose: React.FC<{
  pose: CharacterPoseType;
  children: (pose: CharacterPoseType) => React.ReactNode;
}> = ({ pose, children }) => <>{children(pose)}</>;

export const CharacterAction: React.FC<{
  action: ActionPresetName;
  startFrame?: number;
  duration?: number;
  speed?: number;
  intensity?: number;
  direction?: 1 | -1;
  animationStyle?: AnimationStyleName;
  children: (pose: CharacterPoseType) => React.ReactNode;
}> = ({
  action,
  startFrame = 0,
  duration = 60,
  speed = 1,
  intensity = 1,
  direction = 1,
  animationStyle = 'cartoon',
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = evaluateActionPose(action, frame, fps, {
    startFrame,
    duration,
    speed,
    intensity,
    direction,
    style: animationStyle,
  });
  return <>{children(pose)}</>;
};

export const CharacterAnimator: React.FC<{
  actions: CharacterActionConfig[];
  animationStyle?: AnimationStyleName;
  children: (pose: CharacterPoseType) => React.ReactNode;
}> = ({ actions, animationStyle = 'cartoon', children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = evaluateActions(actions, frame, fps, animationStyle);
  return <>{children(pose)}</>;
};

export const FacialAnimator: React.FC<{
  timeline: Array<{ startFrame: number; endFrame: number; expression: ExpressionName; eyeDirection?: [number, number] }>;
  children: (facial: FacialState) => React.ReactNode;
}> = ({ timeline, children }) => {
  const frame = useCurrentFrame();
  const active = timeline.find((t) => frame >= t.startFrame && frame <= t.endFrame);
  return <>{children({ expression: active?.expression ?? 'neutral', eyeDirection: active?.eyeDirection })}</>;
};

export const LipSyncAnimator: React.FC<{
  cues: LipSyncCue[];
  children: (cues: LipSyncCue[], isTalking: boolean) => React.ReactNode;
}> = ({ cues, children }) => {
  const frame = useCurrentFrame();
  const active = cues.some((c) => frame >= c.startFrame && frame <= c.endFrame);
  return <>{children(cues, active)}</>;
};

export const AnimationClip: React.FC<{
  name: ActionPresetName;
  startFrame?: number;
  duration?: number;
  style?: AnimationStyleName;
  children: (pose: CharacterPoseType) => React.ReactNode;
}> = ({ name, startFrame = 0, duration = 60, style = 'cartoon', children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = evaluateActionPose(name, frame, fps, { startFrame, duration, style });
  return <>{children(pose)}</>;
};

export const AnimationBlend: React.FC<{
  base: CharacterPoseType;
  layers: Array<{ pose: CharacterPoseType; weight: number }>;
  children: (blended: CharacterPoseType) => React.ReactNode;
}> = ({ base, layers, children }) => {
  const blended = blendPoses(base, layers);
  return <>{children(blended)}</>;
};

export const IKController: React.FC<{
  origin: [number, number];
  target: [number, number];
  upperLength: number;
  lowerLength: number;
  bendDirection?: 1 | -1;
  children: (angles: { upperAngle: number; lowerAngle: number; reached: boolean }) => React.ReactNode;
}> = ({ origin, target, upperLength, lowerLength, bendDirection = 1, children }) => {
  const res = solveTwoBoneIK(origin, target, upperLength, lowerLength, bendDirection);
  return <>{children(res)}</>;
};

export interface Waypoint {
  frame: number;
  x: number;
  y: number;
  scale?: number;
}

export const CharacterPath: React.FC<{
  waypoints: Waypoint[];
  autoFlip?: boolean;
  children: (state: { x: number; y: number; scale: number; flipX: boolean }) => React.ReactNode;
}> = ({ waypoints, autoFlip = true, children }) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return <>{children({ x: 960, y: 800, scale: 1, flipX: false })}</>;
  if (waypoints.length === 1) {
    const wp = waypoints[0];
    return <>{children({ x: wp.x, y: wp.y, scale: wp.scale ?? 1, flipX: false })}</>;
  }

  const frames = waypoints.map((w) => w.frame);
  const xs = waypoints.map((w) => w.x);
  const ys = waypoints.map((w) => w.y);
  const scales = waypoints.map((w) => w.scale ?? 1);

  const x = interpolate(frame, frames, xs, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(frame, frames, ys, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scale = interpolate(frame, frames, scales, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  let flipX = false;
  if (autoFlip) {
    for (let i = 0; i < waypoints.length - 1; i++) {
      if (frame >= waypoints[i].frame && frame <= waypoints[i + 1].frame) {
        if (waypoints[i + 1].x < waypoints[i].x) flipX = true;
        break;
      }
    }
  }

  return <>{children({ x, y, scale, flipX })}</>;
};
