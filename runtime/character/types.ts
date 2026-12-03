export type ExpressionName =
  | 'neutral'
  | 'happy'
  | 'sad'
  | 'angry'
  | 'surprised'
  | 'confused';

export type VisemeShape =
  | 'rest'
  | 'A'
  | 'E'
  | 'I'
  | 'O'
  | 'U'
  | 'M'
  | 'F'
  | 'L';

export type AnimationStyleName =
  | 'anime'
  | 'cartoon'
  | 'educational'
  | 'cutout'
  | 'motion-comic'
  | 'hybrid';

export type ActionPresetName =
  | 'idle'
  | 'walk'
  | 'run'
  | 'jump'
  | 'fall'
  | 'wave'
  | 'point'
  | 'talk'
  | 'think'
  | 'laugh'
  | 'cry'
  | 'nod'
  | 'shakeHead'
  | 'lookAround'
  | 'sit'
  | 'stand'
  | 'turnAround';

export interface JointConstraints {
  minAngle?: number;
  maxAngle?: number;
  stiffness?: number;
}

export interface BoneTransform {
  x?: number;
  y?: number;
  rotation?: number;
  scaleX?: number;
  scaleY?: number;
}

export interface RigBone {
  id: string;
  name: string;
  partKey?: string;
  pivot: [number, number];
  position?: [number, number];
  defaultRotation?: number;
  zIndex?: number;
  constraints?: JointConstraints;
  svgContent?: string;
  viewBox?: string;
  children?: RigBone[];
}

export interface RigConfig {
  characterId: string;
  name: string;
  version: string;
  viewBox: { width: number; height: number };
  groundPlaneY: number;
  root: RigBone;
}

export interface CharacterPose {
  rootOffset?: [number, number];
  rootScale?: [number, number];
  bones: Record<string, BoneTransform>;
  squashStretch?: [number, number];
  smearIntensity?: number;
}

export interface FacialState {
  expression?: ExpressionName;
  blink?: number; // 0 (open) to 1 (closed)
  eyeDirection?: [number, number]; // [-1..1, -1..1]
  eyebrowOffset?: number; // -1 to 1
  eyebrowTilt?: number; // degrees
  viseme?: VisemeShape;
  mouthOpen?: number; // 0 to 1
}

export interface LipSyncCue {
  startFrame: number;
  endFrame: number;
  viseme: VisemeShape;
  intensity?: number;
}

export interface CharacterActionConfig {
  action: ActionPresetName;
  startFrame?: number;
  endFrame?: number;
  duration?: number;
  speed?: number;
  direction?: 1 | -1;
  intensity?: number;
  weight?: number;
  loop?: boolean;
}

export interface StyleProfile {
  name: AnimationStyleName;
  squashAmount: number;
  overshoot: number;
  anticipation: number;
  stepSnappiness: number;
  smearThreshold: number;
  defaultFramerateStep?: number; // e.g., 2 for animating on 2s in anime/cutout
}

export interface CharacterMetadata {
  id: string;
  name: string;
  style: AnimationStyleName;
  sourceSvg: string;
  rigFile: string;
  viewBox: { width: number; height: number };
  coordinateSystem: string;
  parts: Record<string, string>;
  supportedExpressions: ExpressionName[];
  supportedClips: ActionPresetName[];
  license: string;
  author?: string;
}
