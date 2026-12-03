import type { CameraShotCue, CinematicShotPreset } from '../scene/CameraSystem';

export type ShotSize = 'EWS' | 'WS' | 'MS' | 'MCU' | 'CU' | 'ECU' | 'OTS' | 'POV';
export type CameraAngle = 'eye-level' | 'low-angle' | 'high-angle' | 'top-down' | 'dutch';
export type CameraMovementType =
  | 'static'
  | 'dolly'
  | 'truck'
  | 'pan'
  | 'tilt'
  | 'crane'
  | 'orbit'
  | 'tracking'
  | 'rack-focus';

export type StorytellingIntent =
  | 'establish'
  | 'explain'
  | 'dialogue'
  | 'emotion'
  | 'detail'
  | 'scale-reveal'
  | 'product-showcase'
  | 'cause-effect'
  | 'action';

export interface CinematographyPreset {
  intent: StorytellingIntent;
  shotPreset: CinematicShotPreset;
  shotSize: ShotSize;
  angle: CameraAngle;
  movement: CameraMovementType;
  recommendedFov: number;
  rationale: string;
}

export const CINEMATOGRAPHY_PRESETS: Record<StorytellingIntent, CinematographyPreset> = {
  establish: {
    intent: 'establish',
    shotPreset: 'establishing',
    shotSize: 'EWS',
    angle: 'eye-level',
    movement: 'pan',
    recommendedFov: 55,
    rationale: 'Orients the viewer in the environment or full system before details arrive.',
  },
  explain: {
    intent: 'explain',
    shotPreset: 'medium',
    shotSize: 'MS',
    angle: 'eye-level',
    movement: 'static',
    recommendedFov: 45,
    rationale: 'Keeps diagram labels and character gestures steady and effortless to read.',
  },
  dialogue: {
    intent: 'dialogue',
    shotPreset: 'medium',
    shotSize: 'MCU',
    angle: 'eye-level',
    movement: 'static',
    recommendedFov: 45,
    rationale: 'Frames facial expressions, lip-sync, and hand gestures with clear lead room.',
  },
  emotion: {
    intent: 'emotion',
    shotPreset: 'close-up',
    shotSize: 'CU',
    angle: 'eye-level',
    movement: 'dolly',
    recommendedFov: 35,
    rationale: 'Isolates facial micro-expressions and eliminates background distraction.',
  },
  detail: {
    intent: 'detail',
    shotPreset: 'extreme-close-up',
    shotSize: 'ECU',
    angle: 'eye-level',
    movement: 'dolly',
    recommendedFov: 30,
    rationale: 'Draws 100% attention to a critical mechanism, button click, or silicon die.',
  },
  'scale-reveal': {
    intent: 'scale-reveal',
    shotPreset: 'pull-back',
    shotSize: 'WS',
    angle: 'low-angle',
    movement: 'crane',
    recommendedFov: 58,
    rationale: 'Expands context outward to reframe scale and surprise the viewer.',
  },
  'product-showcase': {
    intent: 'product-showcase',
    shotPreset: 'orbit',
    shotSize: 'MS',
    angle: 'eye-level',
    movement: 'orbit',
    recommendedFov: 32,
    rationale: 'Revolves smoothly to prove 3D dimensionality and specular material quality.',
  },
  'cause-effect': {
    intent: 'cause-effect',
    shotPreset: 'over-the-shoulder',
    shotSize: 'OTS',
    angle: 'eye-level',
    movement: 'rack-focus',
    recommendedFov: 42,
    rationale: 'Connects foreground actor/source to background target in one spatial frame.',
  },
  action: {
    intent: 'action',
    shotPreset: 'tracking',
    shotSize: 'WS',
    angle: 'low-angle',
    movement: 'tracking',
    recommendedFov: 56,
    rationale: 'Follows kinetic subject velocity while preserving screen direction.',
  },
};

export function selectShotForIntent(intent: StorytellingIntent): CinematographyPreset {
  return CINEMATOGRAPHY_PRESETS[intent];
}

export function buildCameraCueFromIntent(
  intent: StorytellingIntent,
  startFrame: number,
  endFrame: number,
  target?: [number, number] | [number, number, number],
  intensity = 1
): CameraShotCue {
  const preset = selectShotForIntent(intent);
  return {
    startFrame,
    endFrame,
    preset: preset.shotPreset,
    target,
    intensity,
  };
}
