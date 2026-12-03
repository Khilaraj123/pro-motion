import { ExpressionName, FacialState, LipSyncCue, VisemeShape } from './types';

export interface ResolvedFacialParams {
  blink: number;
  eyeX: number;
  eyeY: number;
  eyebrowOffset: number;
  eyebrowTilt: number;
  mouthPath: string;
  mouthOpen: number;
  blushOpacity: number;
  sweatDrop: boolean;
}

const VISEME_PATHS: Record<VisemeShape, string> = {
  rest: 'M -12 0 Q 0 3 12 0',
  A: 'M -13 -2 Q 0 -4 13 -2 Q 11 14 0 14 Q -11 14 -13 -2 Z',
  E: 'M -15 -1 Q 0 -3 15 -1 Q 13 6 0 7 Q -13 6 -15 -1 Z',
  I: 'M -14 0 Q 0 -1 14 0 Q 12 4 0 5 Q -12 4 -14 0 Z',
  O: 'M -8 -5 Q 0 -9 8 -5 Q 10 8 0 10 Q -10 8 -8 -5 Z',
  U: 'M -6 -4 Q 0 -7 6 -4 Q 7 6 0 7 Q -7 6 -6 -4 Z',
  M: 'M -13 0 Q 0 1 13 0',
  F: 'M -13 -1 Q 0 -2 13 -1 Q 11 3 0 3 Q -11 3 -13 -1 Z',
  L: 'M -11 -2 Q 0 -4 11 -2 Q 9 9 0 9 Q -9 9 -11 -2 Z',
};

const EXPRESSION_PRESETS: Record<
  ExpressionName,
  { eyebrowOffset: number; eyebrowTilt: number; mouthPath: string; blushOpacity: number; sweatDrop: boolean }
> = {
  neutral: {
    eyebrowOffset: 0,
    eyebrowTilt: 0,
    mouthPath: 'M -11 0 Q 0 3 11 0',
    blushOpacity: 0,
    sweatDrop: false,
  },
  happy: {
    eyebrowOffset: -2,
    eyebrowTilt: -5,
    mouthPath: 'M -14 -2 Q 0 13 14 -2 Q 0 3 -14 -2 Z',
    blushOpacity: 0.35,
    sweatDrop: false,
  },
  sad: {
    eyebrowOffset: 2,
    eyebrowTilt: 14,
    mouthPath: 'M -11 6 Q 0 -4 11 6',
    blushOpacity: 0,
    sweatDrop: false,
  },
  angry: {
    eyebrowOffset: 4,
    eyebrowTilt: -18,
    mouthPath: 'M -12 4 Q 0 -3 12 4',
    blushOpacity: 0,
    sweatDrop: false,
  },
  surprised: {
    eyebrowOffset: -6,
    eyebrowTilt: 4,
    mouthPath: 'M -8 -6 Q 0 -10 8 -6 Q 10 9 0 10 Q -10 9 -8 -6 Z',
    blushOpacity: 0,
    sweatDrop: true,
  },
  confused: {
    eyebrowOffset: -3,
    eyebrowTilt: 16,
    mouthPath: 'M -11 2 Q -4 -2 0 2 Q 5 6 11 1',
    blushOpacity: 0,
    sweatDrop: true,
  },
};

/**
 * Deterministic blink curve based on frame index (blinks every ~110 frames for 6 frames).
 */
export function computeDeterministicBlink(frame: number, intervalFrames = 110, seed = 0): number {
  const shifted = frame + seed * 37;
  const cycle = ((shifted % intervalFrames) + intervalFrames) % intervalFrames;
  if (cycle >= 0 && cycle <= 6) {
    // Smooth close and reopen triangle curve
    return cycle <= 3 ? cycle / 3 : (6 - cycle) / 3;
  }
  return 0;
}

/**
 * Resolves timed lip-sync cues or generates deterministic speech visemes when talking.
 */
export function evaluateLipSync(
  frame: number,
  cues?: LipSyncCue[],
  isTalking = false
): { viseme: VisemeShape; mouthOpen: number } {
  if (cues && cues.length > 0) {
    const active = cues.find((c) => frame >= c.startFrame && frame <= c.endFrame);
    if (active) {
      return { viseme: active.viseme, mouthOpen: active.intensity ?? 1 };
    }
    return { viseme: 'rest', mouthOpen: 0 };
  }

  if (!isTalking) {
    return { viseme: 'rest', mouthOpen: 0 };
  }

  // Deterministic syllable sequence for procedural talking
  const sequence: VisemeShape[] = ['A', 'M', 'O', 'E', 'L', 'I', 'U', 'M', 'A', 'F'];
  const step = Math.floor(frame / 4);
  const viseme = sequence[step % sequence.length];
  const mouthOpen = viseme === 'M' || viseme === 'rest' ? 0.15 : 0.85;
  return { viseme, mouthOpen };
}

/**
 * Resolves full facial state combining expression preset, blink, eye direction, and lip-sync.
 */
export function resolveFacialState(
  frame: number,
  facial: FacialState = {},
  options: { autoBlink?: boolean; blinkSeed?: number; isTalking?: boolean; lipSyncCues?: LipSyncCue[] } = {}
): ResolvedFacialParams {
  const expr = EXPRESSION_PRESETS[facial.expression ?? 'neutral'] || EXPRESSION_PRESETS.neutral;
  const autoBlinkVal = options.autoBlink !== false ? computeDeterministicBlink(frame, 110, options.blinkSeed ?? 0) : 0;
  const blink = Math.max(facial.blink ?? 0, autoBlinkVal);

  const lip = evaluateLipSync(frame, options.lipSyncCues, options.isTalking);
  const activeViseme = facial.viseme ?? lip.viseme;
  const mouthPath = activeViseme !== 'rest' ? VISEME_PATHS[activeViseme] : expr.mouthPath;

  return {
    blink,
    eyeX: (facial.eyeDirection?.[0] ?? 0) * 4,
    eyeY: (facial.eyeDirection?.[1] ?? 0) * 3,
    eyebrowOffset: facial.eyebrowOffset ?? expr.eyebrowOffset,
    eyebrowTilt: facial.eyebrowTilt ?? expr.eyebrowTilt,
    mouthPath,
    mouthOpen: facial.mouthOpen ?? lip.mouthOpen,
    blushOpacity: expr.blushOpacity,
    sweatDrop: expr.sweatDrop,
  };
}
