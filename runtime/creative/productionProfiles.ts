export type QualityLevel = 'fast' | 'standard' | 'premium';

export interface HardwareConstraints {
  hasBlender?: boolean;
  lowMemory?: boolean;
  cpuCores?: number;
}

export interface ProductionProfile {
  level: QualityLevel;
  label: string;
  animationDepth: 'templates' | 'principles' | 'full-acting';
  cameraRigDepth: 'basic' | 'motivated' | 'cinematic-multi-axis';
  soundLayering: 'optional-bed' | 'synced-sfx' | 'layered-foley-mix';
  qaPasses: number;
  previewScale: number;
  maxParticles3D: number;
  enablePostEffects: boolean;
  requireSeparateProductionDocs: boolean;
  adaptedNotes: string[];
}

const BASE_PROFILES: Record<QualityLevel, Omit<ProductionProfile, 'adaptedNotes'>> = {
  fast: {
    level: 'fast',
    label: 'Fast Draft / Rapid Turnaround',
    animationDepth: 'templates',
    cameraRigDepth: 'basic',
    soundLayering: 'optional-bed',
    qaPasses: 1,
    previewScale: 0.5,
    maxParticles3D: 250,
    enablePostEffects: false,
    requireSeparateProductionDocs: false,
  },
  standard: {
    level: 'standard',
    label: 'Standard Studio Production',
    animationDepth: 'principles',
    cameraRigDepth: 'motivated',
    soundLayering: 'synced-sfx',
    qaPasses: 2,
    previewScale: 0.75,
    maxParticles3D: 800,
    enablePostEffects: true,
    requireSeparateProductionDocs: false,
  },
  premium: {
    level: 'premium',
    label: 'Premium Flagship Production',
    animationDepth: 'full-acting',
    cameraRigDepth: 'cinematic-multi-axis',
    soundLayering: 'layered-foley-mix',
    qaPasses: 3,
    previewScale: 1.0,
    maxParticles3D: 2000,
    enablePostEffects: true,
    requireSeparateProductionDocs: true,
  },
};

/**
 * Resolves a production profile and adapts render budgets to hardware constraints
 * without compromising visual hierarchy or readability.
 */
export function resolveProductionProfile(
  level: QualityLevel,
  constraints: HardwareConstraints = {}
): ProductionProfile {
  const base = BASE_PROFILES[level];
  const adaptedNotes: string[] = [];
  let maxParticles3D = base.maxParticles3D;
  let previewScale = base.previewScale;
  let enablePostEffects = base.enablePostEffects;

  if (constraints.lowMemory) {
    maxParticles3D = Math.min(maxParticles3D, 400);
    previewScale = Math.min(previewScale, 0.5);
    enablePostEffects = false;
    adaptedNotes.push('Low-memory mode: capped 3D particles at 400 and disabled heavy post-effects.');
  }

  if (constraints.cpuCores !== undefined && constraints.cpuCores <= 4) {
    previewScale = Math.min(previewScale, 0.65);
    adaptedNotes.push('Low-CPU mode: preview render scale reduced to <= 0.65 for faster feedback.');
  }

  if (constraints.hasBlender === false) {
    adaptedNotes.push('Blender absent: routing custom 3D assets to procedural Three.js & verified GLB manifest.');
  }

  return {
    ...base,
    maxParticles3D,
    previewScale,
    enablePostEffects,
    adaptedNotes,
  };
}
