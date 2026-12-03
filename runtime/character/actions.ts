import {
  ActionPresetName,
  AnimationStyleName,
  BoneTransform,
  CharacterActionConfig,
  CharacterPose,
  StyleProfile,
} from './types';

export const STYLE_PROFILES: Record<AnimationStyleName, StyleProfile> = {
  anime: {
    name: 'anime',
    squashAmount: 0.06,
    overshoot: 1.18,
    anticipation: 0.15,
    stepSnappiness: 1.35,
    smearThreshold: 0.65,
    defaultFramerateStep: 2, // Classic animate-on-2s snap
  },
  cartoon: {
    name: 'cartoon',
    squashAmount: 0.18,
    overshoot: 1.28,
    anticipation: 0.22,
    stepSnappiness: 1.1,
    smearThreshold: 0.55,
    defaultFramerateStep: 1,
  },
  educational: {
    name: 'educational',
    squashAmount: 0.03,
    overshoot: 1.04,
    anticipation: 0.05,
    stepSnappiness: 0.9,
    smearThreshold: 0.99,
    defaultFramerateStep: 1,
  },
  cutout: {
    name: 'cutout',
    squashAmount: 0.02,
    overshoot: 1.06,
    anticipation: 0.08,
    stepSnappiness: 1.0,
    smearThreshold: 0.99,
    defaultFramerateStep: 2,
  },
  'motion-comic': {
    name: 'motion-comic',
    squashAmount: 0.02,
    overshoot: 1.05,
    anticipation: 0.05,
    stepSnappiness: 0.75,
    smearThreshold: 0.99,
    defaultFramerateStep: 1,
  },
  hybrid: {
    name: 'hybrid',
    squashAmount: 0.08,
    overshoot: 1.12,
    anticipation: 0.12,
    stepSnappiness: 1.0,
    smearThreshold: 0.75,
    defaultFramerateStep: 1,
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Quantizes frame for "animated on 2s/3s" styles when configured.
 */
export function quantizeFrame(frame: number, step = 1): number {
  if (step <= 1) return frame;
  return Math.floor(frame / step) * step;
}

/**
 * Interpolates between two CharacterPoses cleanly.
 */
export function interpolatePose(a: CharacterPose, b: CharacterPose, t: number): CharacterPose {
  const clamped = Math.max(0, Math.min(1, t));
  const bones: Record<string, BoneTransform> = {};
  const keys = new Set([...Object.keys(a.bones), ...Object.keys(b.bones)]);

  keys.forEach((key) => {
    const ba = a.bones[key] || {};
    const bb = b.bones[key] || {};
    bones[key] = {
      x: lerp(ba.x ?? 0, bb.x ?? 0, clamped),
      y: lerp(ba.y ?? 0, bb.y ?? 0, clamped),
      rotation: lerp(ba.rotation ?? 0, bb.rotation ?? 0, clamped),
      scaleX: lerp(ba.scaleX ?? 1, bb.scaleX ?? 1, clamped),
      scaleY: lerp(ba.scaleY ?? 1, bb.scaleY ?? 1, clamped),
    };
  });

  const ra = a.rootOffset ?? [0, 0];
  const rb = b.rootOffset ?? [0, 0];
  const sa = a.squashStretch ?? [1, 1];
  const sb = b.squashStretch ?? [1, 1];

  return {
    rootOffset: [lerp(ra[0], rb[0], clamped), lerp(ra[1], rb[1], clamped)],
    squashStretch: [lerp(sa[0], sb[0], clamped), lerp(sa[1], sb[1], clamped)],
    smearIntensity: lerp(a.smearIntensity ?? 0, b.smearIntensity ?? 0, clamped),
    bones,
  };
}

/**
 * Blends multiple weighted poses additively over a base pose (e.g. walk + wave + talk).
 */
export function blendPoses(
  base: CharacterPose,
  layers: Array<{ pose: CharacterPose; weight: number }>
): CharacterPose {
  const result: CharacterPose = {
    rootOffset: [...(base.rootOffset ?? [0, 0])] as [number, number],
    squashStretch: [...(base.squashStretch ?? [1, 1])] as [number, number],
    smearIntensity: base.smearIntensity ?? 0,
    bones: {},
  };

  Object.entries(base.bones).forEach(([k, v]) => {
    result.bones[k] = { ...v };
  });

  for (const layer of layers) {
    const w = Math.max(0, Math.min(1, layer.weight));
    if (w <= 0.001) continue;

    if (layer.pose.rootOffset && result.rootOffset) {
      result.rootOffset[0] += layer.pose.rootOffset[0] * w;
      result.rootOffset[1] += layer.pose.rootOffset[1] * w;
    }

    if (layer.pose.squashStretch && result.squashStretch) {
      result.squashStretch[0] = lerp(result.squashStretch[0], layer.pose.squashStretch[0], w);
      result.squashStretch[1] = lerp(result.squashStretch[1], layer.pose.squashStretch[1], w);
    }

    result.smearIntensity = Math.max(
      result.smearIntensity ?? 0,
      (layer.pose.smearIntensity ?? 0) * w
    );

    Object.entries(layer.pose.bones).forEach(([boneId, bt]) => {
      const curr = result.bones[boneId] || {};
      result.bones[boneId] = {
        x: (curr.x ?? 0) + (bt.x ?? 0) * w,
        y: (curr.y ?? 0) + (bt.y ?? 0) * w,
        rotation: (curr.rotation ?? 0) + (bt.rotation ?? 0) * w,
        scaleX: lerp(curr.scaleX ?? 1, bt.scaleX ?? 1, w),
        scaleY: lerp(curr.scaleY ?? 1, bt.scaleY ?? 1, w),
      };
    });
  }

  return result;
}

/**
 * Evaluates a single deterministic CharacterPose for a given action preset and frame.
 */
export function evaluateActionPose(
  action: ActionPresetName,
  frame: number,
  fps: number,
  options: {
    speed?: number;
    intensity?: number;
    direction?: 1 | -1;
    style?: AnimationStyleName;
    startFrame?: number;
    duration?: number;
  } = {}
): CharacterPose {
  const {
    speed = 1,
    intensity = 1,
    direction = 1,
    style = 'cartoon',
    startFrame = 0,
    duration = 60,
  } = options;

  const profile = STYLE_PROFILES[style] || STYLE_PROFILES.cartoon;
  const localFrame = Math.max(0, frame - startFrame);
  const qFrame = quantizeFrame(localFrame, profile.defaultFramerateStep ?? 1);
  const tSec = (qFrame / fps) * speed;
  const amp = intensity * profile.overshoot;
  const dir = direction;

  switch (action) {
    case 'idle': {
      const breath = Math.sin(tSec * 2.5);
      return {
        rootOffset: [0, breath * 2.5 * intensity],
        squashStretch: [1 - breath * 0.015 * profile.squashAmount * 5, 1 + breath * 0.02 * profile.squashAmount * 5],
        bones: {
          torso: { rotation: breath * 1.2 * intensity, scaleY: 1 + breath * 0.015 },
          head: { rotation: -breath * 1.5 * intensity, y: breath * 1.2 },
          leftUpperArm: { rotation: 6 + breath * 2.5 },
          leftLowerArm: { rotation: -10 - breath * 2 },
          rightUpperArm: { rotation: -6 - breath * 2.5 },
          rightLowerArm: { rotation: 10 + breath * 2 },
        },
      };
    }

    case 'walk': {
      const cycle = tSec * Math.PI * 2.8;
      const swing = Math.sin(cycle);
      const liftL = Math.max(0, Math.cos(cycle));
      const liftR = Math.max(0, -Math.cos(cycle));
      const bob = Math.abs(Math.cos(cycle)) * -8 * intensity;

      return {
        rootOffset: [0, bob],
        squashStretch: [
          1 + Math.cos(cycle * 2) * profile.squashAmount * 0.35,
          1 - Math.cos(cycle * 2) * profile.squashAmount * 0.35,
        ],
        bones: {
          torso: { rotation: 5 * dir * intensity, y: bob * 0.3 },
          head: { rotation: -3 * dir + Math.sin(cycle * 2) * 2 },
          leftUpperLeg: { rotation: swing * 32 * amp },
          leftLowerLeg: { rotation: -liftL * 38 * amp },
          leftFoot: { rotation: liftL * 15 },
          rightUpperLeg: { rotation: -swing * 32 * amp },
          rightLowerLeg: { rotation: -liftR * 38 * amp },
          rightFoot: { rotation: liftR * 15 },
          leftUpperArm: { rotation: -swing * 26 * amp },
          leftLowerArm: { rotation: -18 - Math.max(0, -swing) * 14 },
          rightUpperArm: { rotation: swing * 26 * amp },
          rightLowerArm: { rotation: -18 - Math.max(0, swing) * 14 },
        },
      };
    }

    case 'run': {
      const cycle = tSec * Math.PI * 5.2;
      const swing = Math.sin(cycle);
      const liftL = Math.max(0, Math.cos(cycle));
      const liftR = Math.max(0, -Math.cos(cycle));
      const bob = Math.abs(Math.cos(cycle)) * -18 * intensity;

      return {
        rootOffset: [0, bob],
        squashStretch: [
          1 + Math.cos(cycle * 2) * profile.squashAmount * 0.7,
          1 - Math.cos(cycle * 2) * profile.squashAmount * 0.7,
        ],
        smearIntensity: profile.smearThreshold < 0.8 ? 0.65 * intensity : 0,
        bones: {
          torso: { rotation: 16 * dir * intensity },
          head: { rotation: -10 * dir },
          leftUpperLeg: { rotation: swing * 54 * amp },
          leftLowerLeg: { rotation: -liftL * 68 * amp },
          rightUpperLeg: { rotation: -swing * 54 * amp },
          rightLowerLeg: { rotation: -liftR * 68 * amp },
          leftUpperArm: { rotation: -swing * 55 * amp },
          leftLowerArm: { rotation: -65 },
          rightUpperArm: { rotation: swing * 55 * amp },
          rightLowerArm: { rotation: -65 },
        },
      };
    }

    case 'jump': {
      const p = Math.min(1, qFrame / Math.max(1, duration));
      // Anticipation (0..0.2), Launch & Arc (0.2..0.8), Landing squash (0.8..1.0)
      let yOffset = 0;
      let sx = 1;
      let sy = 1;
      let legBend = 0;
      let armLift = 0;

      if (p < 0.2) {
        const t = p / 0.2;
        yOffset = 14 * t * intensity;
        sx = 1 + profile.squashAmount * t;
        sy = 1 - profile.squashAmount * t;
        legBend = 32 * t;
        armLift = 20 * t;
      } else if (p < 0.82) {
        const t = (p - 0.2) / 0.62;
        const arc = Math.sin(t * Math.PI);
        yOffset = -120 * arc * intensity;
        sx = 1 - profile.squashAmount * 0.7 * arc;
        sy = 1 + profile.squashAmount * 0.85 * arc;
        legBend = -25 * arc;
        armLift = -135 * arc;
      } else {
        const t = (p - 0.82) / 0.18;
        const recover = Math.sin(t * Math.PI);
        yOffset = 18 * recover * intensity;
        sx = 1 + profile.squashAmount * 1.1 * recover;
        sy = 1 - profile.squashAmount * 1.1 * recover;
        legBend = 40 * recover;
        armLift = 15 * recover;
      }

      return {
        rootOffset: [0, yOffset],
        squashStretch: [sx, sy],
        smearIntensity: p > 0.2 && p < 0.75 ? 0.5 : 0,
        bones: {
          torso: { rotation: p < 0.2 ? 8 : -5 },
          head: { rotation: p < 0.2 ? 5 : -8 },
          leftUpperArm: { rotation: armLift },
          rightUpperArm: { rotation: armLift },
          leftUpperLeg: { rotation: -legBend * 0.6 },
          leftLowerLeg: { rotation: legBend },
          rightUpperLeg: { rotation: -legBend * 0.6 },
          rightLowerLeg: { rotation: legBend },
        },
      };
    }

    case 'fall': {
      const flutter = Math.sin(tSec * 14) * 14 * amp;
      return {
        rootOffset: [0, (localFrame * 3.5) * intensity],
        squashStretch: [0.92, 1.08],
        smearIntensity: 0.7,
        bones: {
          torso: { rotation: -12 * dir },
          head: { rotation: 15 * dir },
          leftUpperArm: { rotation: -145 + flutter },
          rightUpperArm: { rotation: -145 - flutter },
          leftUpperLeg: { rotation: 25 + flutter * 0.4 },
          rightUpperLeg: { rotation: -18 - flutter * 0.4 },
        },
      };
    }

    case 'wave': {
      const waveCycle = Math.sin(tSec * 10) * 26 * amp;
      return {
        bones: {
          rightUpperArm: { rotation: -128 * intensity },
          rightLowerArm: { rotation: -22 + waveCycle },
          head: { rotation: 6 + Math.sin(tSec * 5) * 3 },
          torso: { rotation: -3 },
        },
      };
    }

    case 'point': {
      const hold = Math.min(1, qFrame / 10);
      return {
        bones: {
          torso: { rotation: 6 * dir * hold },
          head: { rotation: -4 * dir * hold },
          rightUpperArm: { rotation: -88 * dir * hold },
          rightLowerArm: { rotation: -8 * dir * hold },
        },
      };
    }

    case 'talk': {
      const gesture = Math.sin(tSec * 6.5) * 14 * intensity;
      const headBob = Math.sin(tSec * 8.2) * 4 * intensity;
      return {
        bones: {
          head: { rotation: headBob },
          leftUpperArm: { rotation: -22 + gesture },
          leftLowerArm: { rotation: -48 + gesture * 0.6 },
          rightUpperArm: { rotation: -18 - gesture * 0.8 },
          rightLowerArm: { rotation: -40 - gesture * 0.5 },
        },
      };
    }

    case 'think': {
      const pulse = Math.sin(tSec * 2) * 2;
      return {
        bones: {
          head: { rotation: -12 + pulse },
          torso: { rotation: -4 },
          rightUpperArm: { rotation: -75 },
          rightLowerArm: { rotation: -85 },
          leftUpperArm: { rotation: 18 },
          leftLowerArm: { rotation: -35 },
        },
      };
    }

    case 'laugh': {
      const bounce = Math.abs(Math.sin(tSec * 14)) * 8 * intensity;
      return {
        rootOffset: [0, -bounce],
        bones: {
          torso: { rotation: -10 - bounce * 0.6 },
          head: { rotation: -16 - bounce * 0.8 },
          leftUpperArm: { rotation: -35 - bounce },
          rightUpperArm: { rotation: -35 - bounce },
        },
      };
    }

    case 'cry': {
      const sob = Math.sin(tSec * 12) * 4 * intensity;
      return {
        rootOffset: [0, 6 + Math.abs(sob) * 0.5],
        bones: {
          torso: { rotation: 14 },
          head: { rotation: 22 + sob },
          leftUpperArm: { rotation: -85 },
          leftLowerArm: { rotation: -70 },
          rightUpperArm: { rotation: -85 },
          rightLowerArm: { rotation: -70 },
        },
      };
    }

    case 'nod': {
      const nod = Math.sin(tSec * 9) * 14 * intensity;
      return {
        bones: {
          head: { rotation: nod, y: Math.max(0, nod) * 0.25 },
        },
      };
    }

    case 'shakeHead': {
      const shake = Math.sin(tSec * 11) * 10 * intensity;
      return {
        bones: {
          head: { x: shake, rotation: shake * 0.3 },
        },
      };
    }

    case 'lookAround': {
      const pan = Math.sin(tSec * 2.5) * 14 * intensity;
      return {
        bones: {
          head: { x: pan * 0.5, rotation: pan * 0.4 },
          torso: { rotation: pan * 0.15 },
        },
      };
    }

    case 'sit': {
      return {
        rootOffset: [0, 58],
        bones: {
          torso: { rotation: -4 },
          leftUpperLeg: { rotation: -82 },
          leftLowerLeg: { rotation: 84 },
          rightUpperLeg: { rotation: -82 },
          rightLowerLeg: { rotation: 84 },
          leftUpperArm: { rotation: -20 },
          leftLowerArm: { rotation: -45 },
          rightUpperArm: { rotation: -20 },
          rightLowerArm: { rotation: -45 },
        },
      };
    }

    case 'stand': {
      return {
        rootOffset: [0, 0],
        squashStretch: [1, 1],
        bones: {
          torso: { rotation: 0 },
          head: { rotation: 0 },
          leftUpperArm: { rotation: 5 },
          rightUpperArm: { rotation: -5 },
          leftUpperLeg: { rotation: 0 },
          rightUpperLeg: { rotation: 0 },
        },
      };
    }

    case 'turnAround': {
      const p = Math.min(1, qFrame / Math.max(1, duration));
      const scaleX = Math.cos(p * Math.PI);
      return {
        rootScale: [Math.abs(scaleX) < 0.08 ? 0.08 * Math.sign(scaleX || 1) : scaleX, 1],
        bones: {
          torso: { scaleX: Math.abs(scaleX) < 0.1 ? 0.1 : scaleX },
          head: { scaleX: Math.abs(scaleX) < 0.1 ? 0.1 : scaleX },
        },
      };
    }
  }
}

/**
 * Evaluates and blends an array of CharacterActionConfigs at a given frame.
 */
export function evaluateActions(
  actions: CharacterActionConfig[],
  frame: number,
  fps: number,
  style: AnimationStyleName = 'cartoon'
): CharacterPose {
  const base = evaluateActionPose('idle', frame, fps, { intensity: 0.4, style });
  const activeLayers: Array<{ pose: CharacterPose; weight: number }> = [];

  for (const cfg of actions) {
    const start = cfg.startFrame ?? 0;
    const end = cfg.endFrame ?? (cfg.duration ? start + cfg.duration : Infinity);
    if (frame < start || frame > end) continue;

    // Smooth 6-frame blend-in/blend-out envelope
    const fadeIn = Math.min(1, (frame - start) / 6);
    const fadeOut = end < Infinity ? Math.min(1, (end - frame) / 6) : 1;
    const envelope = Math.max(0, Math.min(fadeIn, fadeOut));
    const weight = (cfg.weight ?? 1) * envelope;

    const pose = evaluateActionPose(cfg.action, frame, fps, {
      speed: cfg.speed,
      intensity: cfg.intensity,
      direction: cfg.direction,
      style,
      startFrame: start,
      duration: cfg.duration ?? (end < Infinity ? end - start : 60),
    });

    activeLayers.push({ pose, weight });
  }

  return activeLayers.length > 0 ? blendPoses(base, activeLayers) : base;
}
