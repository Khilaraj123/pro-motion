import { JointConstraints } from './types';

export interface TwoBoneIKResult {
  upperAngle: number; // degrees
  lowerAngle: number; // degrees
  reached: boolean;
}

/**
 * Clamps a joint angle in degrees to its optional rig constraints.
 */
export function clampJointAngle(angle: number, constraints?: JointConstraints): number {
  if (!constraints) return angle;
  let result = angle;
  if (typeof constraints.minAngle === 'number') {
    result = Math.max(constraints.minAngle, result);
  }
  if (typeof constraints.maxAngle === 'number') {
    result = Math.min(constraints.maxAngle, result);
  }
  return result;
}

/**
 * Deterministic analytical 2-bone Inverse Kinematics solver in 2D.
 * Computes upper and lower limb angles (in degrees, relative to +Y downward limb axis).
 */
export function solveTwoBoneIK(
  origin: [number, number],
  target: [number, number],
  upperLength: number,
  lowerLength: number,
  bendDirection: 1 | -1 = 1
): TwoBoneIKResult {
  const dx = target[0] - origin[0];
  const dy = target[1] - origin[1];
  const rawDist = Math.hypot(dx, dy);

  const minDist = Math.max(0.001, Math.abs(upperLength - lowerLength) + 0.001);
  const maxDist = upperLength + lowerLength - 0.001;
  const clampedDist = Math.min(maxDist, Math.max(minDist, rawDist));

  // Base angle relative to straight-down (+Y) vector
  const baseAngle = Math.atan2(dx, dy);

  // Law of cosines for upper bone offset
  const cosUpper =
    (upperLength * upperLength + clampedDist * clampedDist - lowerLength * lowerLength) /
    (2 * upperLength * clampedDist);
  const upperOffset = Math.acos(Math.min(1, Math.max(-1, cosUpper)));

  // Law of cosines for interior knee/elbow angle
  const cosKnee =
    (upperLength * upperLength + lowerLength * lowerLength - clampedDist * clampedDist) /
    (2 * upperLength * lowerLength);
  const interiorKnee = Math.acos(Math.min(1, Math.max(-1, cosKnee)));

  const upperRad = baseAngle - bendDirection * upperOffset;
  const lowerRad = bendDirection * (Math.PI - interiorKnee);

  const radToDeg = 180 / Math.PI;
  return {
    upperAngle: -upperRad * radToDeg,
    lowerAngle: -lowerRad * radToDeg,
    reached: rawDist <= maxDist,
  };
}
