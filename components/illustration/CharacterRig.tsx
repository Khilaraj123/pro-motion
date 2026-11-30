import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface CharacterJoints {
  headRotate?: number;
  torsoRotate?: number;
  leftArmRotate?: number;
  rightArmRotate?: number;
  leftLegRotate?: number;
  rightLegRotate?: number;
}

export interface CharacterRigProps {
  x?: number;
  y?: number;
  scale?: number;
  joints?: CharacterJoints;
  breathing?: boolean;
  breathingSpeed?: number;
  skinColor?: string;
  suitColor?: string;
  accentColor?: string;
  style?: React.CSSProperties;
}

/**
 * CharacterRig: Animate vector characters with articulated limbs,
 * skeletal joint rotations, and idle breathing loops.
 */
export const CharacterRig: React.FC<CharacterRigProps> = ({
  x = 960,
  y = 540,
  scale = 1,
  joints = {},
  breathing = true,
  breathingSpeed = 0.08,
  skinColor = '#FBBF24',
  suitColor = '#1E293B',
  accentColor = '#38BDF8',
  style,
}) => {
  const frame = useCurrentFrame();

  const breathCycle = breathing ? Math.sin(frame * breathingSpeed) * 2 : 0;
  const torsoBreathScale = breathing ? 1 + Math.sin(frame * breathingSpeed) * 0.02 : 1;

  const {
    headRotate = 0,
    torsoRotate = 0,
    leftArmRotate = 0,
    rightArmRotate = 0,
    leftLegRotate = 0,
    rightLegRotate = 0,
  } = joints;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg width="200" height="360" viewBox="0 0 200 360" style={{ overflow: 'visible' }}>
        {/* Shadow */}
        <ellipse cx="100" cy="350" rx="45" ry="10" fill="rgba(0, 0, 0, 0.4)" />

        {/* Back Leg (Right) */}
        <g transform={`translate(115, 230) rotate(${rightLegRotate})`}>
          <rect x="-8" y="0" width="16" height="110" rx="8" fill={suitColor} />
          <rect x="-8" y="100" width="28" height="18" rx="6" fill="#0F172A" />
        </g>

        {/* Back Arm (Right) */}
        <g transform={`translate(125, 120) rotate(${rightArmRotate})`}>
          <rect x="-6" y="0" width="12" height="90" rx="6" fill={suitColor} />
          <circle cx="0" cy="90" r="7" fill={skinColor} />
        </g>

        {/* Torso */}
        <g transform={`translate(100, 180) rotate(${torsoRotate}) scale(1, ${torsoBreathScale}) translate(-100, -180)`}>
          <rect x="70" y="110" width="60" height="120" rx="16" fill={suitColor} />
          {/* Chest Badge / Armor Detail */}
          <rect x="85" y="125" width="30" height="12" rx="4" fill={accentColor} />
        </g>

        {/* Head */}
        <g transform={`translate(100, 85 + ${breathCycle}) rotate(${headRotate})`}>
          <circle cx="0" cy="0" r="32" fill={suitColor} />
          {/* Visor / Helmet Face */}
          <path d="M -22 -6 Q 0 -12 22 -6 Q 22 14 0 14 Q -22 14 -22 -6 Z" fill={accentColor} />
        </g>

        {/* Front Leg (Left) */}
        <g transform={`translate(85, 230) rotate(${leftLegRotate})`}>
          <rect x="-8" y="0" width="16" height="110" rx="8" fill={suitColor} />
          <rect x="-8" y="100" width="28" height="18" rx="6" fill="#0F172A" />
        </g>

        {/* Front Arm (Left) */}
        <g transform={`translate(75, 120) rotate(${leftArmRotate})`}>
          <rect x="-6" y="0" width="12" height="90" rx="6" fill={suitColor} />
          <circle cx="0" cy="90" r="7" fill={skinColor} />
        </g>
      </svg>
    </div>
  );
};
