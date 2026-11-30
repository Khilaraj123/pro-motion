import { Easing } from 'remotion';

/** Custom cubic-bezier easings for non-spring interpolation */
export const EASINGS = {
  /** Power4 Out: Extremely rapid snap that glides to a stop */
  expoOut: Easing.bezier(0.16, 1, 0.3, 1),

  /** Smooth S-Curve: Balanced acceleration and deceleration */
  easeInOutQuad: Easing.bezier(0.45, 0, 0.55, 1),

  /** Back Out: Slight overshoot before settling */
  backOut: Easing.bezier(0.34, 1.56, 0.64, 1),

  /** Anticipation: Slight pull back before shooting forward */
  anticipate: Easing.bezier(0.36, 0, 0.66, -0.56),
};

/** Stagger calculation helper */
export function getStaggerDelay(index: number, frameDelay: number = 3): number {
  return index * frameDelay;
}
