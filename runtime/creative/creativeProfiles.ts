export interface CreativeProfile {
  id: string;
  name: string;
  description: string;
  artStyle: string;
  colorPalette: {
    background: string;
    surface: string;
    primaryText: string;
    mutedText: string;
    accentPrimary: string;
    accentSecondary: string;
    semanticSuccess: string;
    semanticWarning: string;
  };
  typography: {
    displayFont: string;
    bodyFont: string;
    monoFont: string;
    headlineScale: number;
    minBodyPx: number;
  };
  illustrationStyle: string;
  characterDesignRules: string;
  shapeLanguage: {
    cornerRadiusPx: number;
    strokeWidthPx: number;
    motif: 'geometric' | 'organic' | 'angular' | 'minimal';
  };
  compositionRules: {
    gridColumns: number;
    safeMarginPx: number;
    negativeSpaceTarget: string;
  };
  motionPersonality: 'snappy' | 'editorial' | 'playful' | 'dramatic' | 'measured';
  animationTiming: {
    springPreset: 'snappy' | 'smooth' | 'bouncy' | 'heavy';
    defaultStaggerFrames: number;
    stepFrames: 1 | 2 | 3;
  };
  transitionLanguage: string[];
  cameraLanguage: {
    defaultFov: number;
    preferredMoves: string[];
    motivationRule: string;
  };
  lighting: string;
  texture: string;
  soundIdentity: {
    timbre: string;
    sfxDensity: 'minimal' | 'moderate' | 'layered';
    musicStyle: string;
    targetLufs: number;
  };
}

export const BUILTIN_CREATIVE_PROFILES: Record<string, CreativeProfile> = {
  'technical-explainer': {
    id: 'technical-explainer',
    name: 'Technical Infrastructure & DevOps',
    description: 'High-clarity dark-mode schematic style for software architectures and pipelines.',
    artStyle: 'Isometric & Flat Vector Schematic',
    colorPalette: {
      background: '#0B0F17',
      surface: '#161F30',
      primaryText: '#F8FAFC',
      mutedText: '#94A3B8',
      accentPrimary: '#00D2FF',
      accentSecondary: '#F59E0B',
      semanticSuccess: '#10B981',
      semanticWarning: '#EF4444',
    },
    typography: {
      displayFont: 'Space Grotesk',
      bodyFont: 'Inter',
      monoFont: 'JetBrains Mono',
      headlineScale: 2.2,
      minBodyPx: 24,
    },
    illustrationStyle: 'Clean 2px hairline vector nodes with subtle directional glow',
    characterDesignRules: 'Minimal geometric mascots or abstract packet avatars',
    shapeLanguage: { cornerRadiusPx: 8, strokeWidthPx: 2, motif: 'geometric' },
    compositionRules: { gridColumns: 12, safeMarginPx: 96, negativeSpaceTarget: '35%' },
    motionPersonality: 'snappy',
    animationTiming: { springPreset: 'snappy', defaultStaggerFrames: 4, stepFrames: 1 },
    transitionLanguage: ['wipe', 'zoom', 'object-driven'],
    cameraLanguage: {
      defaultFov: 45,
      preferredMoves: ['pan', 'push-in', 'tracking'],
      motivationRule: 'Track active data packet or isolate bottleneck node.',
    },
    lighting: 'Cool directional blueprint rim light on obsidian ground',
    texture: 'Subtle 1px coordinate grid + 2% film grain',
    soundIdentity: {
      timbre: 'Crisp percussive clicks, soft filtered whooshes, clean harmonic chimes',
      sfxDensity: 'moderate',
      musicStyle: 'Minimal pulse electronics (110-120 BPM), ducked -10dB under VO',
      targetLufs: -14,
    },
  },
  'swiss-editorial': {
    id: 'swiss-editorial',
    name: 'Swiss International Editorial',
    description: 'High-contrast typographic precision with asymmetric grid discipline.',
    artStyle: 'Swiss Modernist Typography',
    colorPalette: {
      background: '#FFFFFF',
      surface: '#F1F5F9',
      primaryText: '#0F172A',
      mutedText: '#475569',
      accentPrimary: '#002FA7',
      accentSecondary: '#FF3000',
      semanticSuccess: '#059669',
      semanticWarning: '#DC2626',
    },
    typography: {
      displayFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      monoFont: 'JetBrains Mono',
      headlineScale: 2.8,
      minBodyPx: 26,
    },
    illustrationStyle: 'Stark geometric shapes, hairline dividers, zero blur',
    characterDesignRules: 'None (typography and pure form carry the narrative)',
    shapeLanguage: { cornerRadiusPx: 0, strokeWidthPx: 2, motif: 'minimal' },
    compositionRules: { gridColumns: 12, safeMarginPx: 108, negativeSpaceTarget: '45%' },
    motionPersonality: 'editorial',
    animationTiming: { springPreset: 'smooth', defaultStaggerFrames: 3, stepFrames: 1 },
    transitionLanguage: ['wipe', 'match-cut'],
    cameraLanguage: {
      defaultFov: 38,
      preferredMoves: ['static', 'pan'],
      motivationRule: 'Static architectural framing; pan only to traverse grid columns.',
    },
    lighting: 'Flat high-contrast print lighting',
    texture: 'Subtle paper grain (3% opacity)',
    soundIdentity: {
      timbre: 'Warm analog paper ticks, subtle low thuds',
      sfxDensity: 'minimal',
      musicStyle: 'Acoustic/minimalist piano or marimba pulse',
      targetLufs: -14,
    },
  },
  'anime-action': {
    id: 'anime-action',
    name: 'Anime-Inspired Dynamic Action',
    description: 'High-contrast key poses, 2s/1s timing contrast, speed lines, and impact frames.',
    artStyle: 'Stylized Cel-Shaded 2D Action',
    colorPalette: {
      background: '#0F172A',
      surface: '#1E293B',
      primaryText: '#F8FAFC',
      mutedText: '#CBD5E1',
      accentPrimary: '#38BDF8',
      accentSecondary: '#F97316',
      semanticSuccess: '#22C55E',
      semanticWarning: '#EF4444',
    },
    typography: {
      displayFont: 'Space Grotesk',
      bodyFont: 'Inter',
      monoFont: 'JetBrains Mono',
      headlineScale: 2.5,
      minBodyPx: 26,
    },
    illustrationStyle: 'Tapered ink outlines, hard 2-tone cel shadows, dramatic rim highlights',
    characterDesignRules: '5.5-7 head proportions, strong C/S-curve line of action, expressive eyes',
    shapeLanguage: { cornerRadiusPx: 4, strokeWidthPx: 3, motif: 'angular' },
    compositionRules: { gridColumns: 12, safeMarginPx: 96, negativeSpaceTarget: '30%' },
    motionPersonality: 'dramatic',
    animationTiming: { springPreset: 'snappy', defaultStaggerFrames: 2, stepFrames: 2 },
    transitionLanguage: ['zoom', 'object-driven', 'wipe'],
    cameraLanguage: {
      defaultFov: 58,
      preferredMoves: ['push-in', 'tracking', 'low-angle'],
      motivationRule: 'Camera stays on 1s while character snaps on 2s/3s; whip on impacts.',
    },
    lighting: 'High-contrast dramatic key + sharp colored rim light',
    texture: 'Directional speed lines, 2-frame impact flashes, atmospheric dust',
    soundIdentity: {
      timbre: 'Layered sub-bass impacts, sharp air whooshes, silence before strikes',
      sfxDensity: 'layered',
      musicStyle: 'Dynamic orchestral/synth hybrid with clear silence drops',
      targetLufs: -14,
    },
  },
  'cartoon-character': {
    id: 'cartoon-character',
    name: 'Cartoon Character & Story Explainer',
    description: 'Appealing rounded silhouettes, volume-preserving squash/stretch, and lip-sync.',
    artStyle: 'Vibrant Cutout Vector Cartoon',
    colorPalette: {
      background: '#FEFCE8',
      surface: '#FFFFFF',
      primaryText: '#1E293B',
      mutedText: '#64748B',
      accentPrimary: '#0284C7',
      accentSecondary: '#F59E0B',
      semanticSuccess: '#16A34A',
      semanticWarning: '#DC2626',
    },
    typography: {
      displayFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      monoFont: 'JetBrains Mono',
      headlineScale: 2.2,
      minBodyPx: 26,
    },
    illustrationStyle: 'Warm rounded vector shapes with consistent 3px dark-slate outlines',
    characterDesignRules: '2.5-3.5 head proportions, overlapping joint caps, expressive brows',
    shapeLanguage: { cornerRadiusPx: 16, strokeWidthPx: 3, motif: 'organic' },
    compositionRules: { gridColumns: 12, safeMarginPx: 96, negativeSpaceTarget: '35%' },
    motionPersonality: 'playful',
    animationTiming: { springPreset: 'bouncy', defaultStaggerFrames: 4, stepFrames: 1 },
    transitionLanguage: ['parallax', 'object-driven', 'cross-dissolve'],
    cameraLanguage: {
      defaultFov: 45,
      preferredMoves: ['tracking', 'medium', 'close-up'],
      motivationRule: 'Maintain 180-degree screen direction and generous lead room.',
    },
    lighting: 'Warm daylight soft shadows',
    texture: 'Clean vector fills with subtle ground contact shadows',
    soundIdentity: {
      timbre: 'Tactile foley footsteps, playful pops, clear VO dialogue',
      sfxDensity: 'moderate',
      musicStyle: 'Upbeat acoustic/pluck groove ducked under speech',
      targetLufs: -14,
    },
  },
  'cinematic-3d-product': {
    id: 'cinematic-3d-product',
    name: 'Cinematic 3D Hardware & Product',
    description: 'Studio turntable lighting, calibrated PBR metals/glass, and telephoto optics.',
    artStyle: '3D Studio PBR Showcase',
    colorPalette: {
      background: '#0B0F17',
      surface: '#1E293B',
      primaryText: '#F8FAFC',
      mutedText: '#CBD5E1',
      accentPrimary: '#38BDF8',
      accentSecondary: '#E2E8F0',
      semanticSuccess: '#10B981',
      semanticWarning: '#F59E0B',
    },
    typography: {
      displayFont: 'Space Grotesk',
      bodyFont: 'Inter',
      monoFont: 'JetBrains Mono',
      headlineScale: 2.4,
      minBodyPx: 24,
    },
    illustrationStyle: 'Physical 3D meshes paired with razor-sharp 2D callout annotations',
    characterDesignRules: 'N/A (industrial hardware & exploded mechanical assemblies)',
    shapeLanguage: { cornerRadiusPx: 6, strokeWidthPx: 1.5, motif: 'geometric' },
    compositionRules: { gridColumns: 12, safeMarginPx: 96, negativeSpaceTarget: '40%' },
    motionPersonality: 'measured',
    animationTiming: { springPreset: 'heavy', defaultStaggerFrames: 5, stepFrames: 1 },
    transitionLanguage: ['zoom', 'cross-dissolve'],
    cameraLanguage: {
      defaultFov: 32,
      preferredMoves: ['orbit', 'push-in', 'dolly'],
      motivationRule: 'Slow deliberate orbit/dolly to reveal bevels and specular highlights.',
    },
    lighting: 'Studio 3-point rig (warm key, cool fill, crisp titanium rim)',
    texture: 'PBR brushed metal, matte slate, frosted glass transmission',
    soundIdentity: {
      timbre: 'Deep mechanical latches, subtle sub-risers, clean precision ticks',
      sfxDensity: 'moderate',
      musicStyle: 'Atmospheric cinematic synth pulse',
      targetLufs: -14,
    },
  },
  'space-science': {
    id: 'space-science',
    name: 'Astrophysics & Celestial Mechanics',
    description: 'Deep void black, solar accretion amber, and relativistic cyan (Zero purple).',
    artStyle: '2D/3D Hybrid Scientific Visualization',
    colorPalette: {
      background: '#020204',
      surface: '#0F172A',
      primaryText: '#F8FAFC',
      mutedText: '#94A3B8',
      accentPrimary: '#FF6B00',
      accentSecondary: '#00E5FF',
      semanticSuccess: '#10B981',
      semanticWarning: '#FFB700',
    },
    typography: {
      displayFont: 'Space Grotesk',
      bodyFont: 'Inter',
      monoFont: 'JetBrains Mono',
      headlineScale: 2.5,
      minBodyPx: 24,
    },
    illustrationStyle: 'High-contrast astronomical schematics & volumetric 3D bodies',
    characterDesignRules: 'N/A',
    shapeLanguage: { cornerRadiusPx: 4, strokeWidthPx: 1.5, motif: 'geometric' },
    compositionRules: { gridColumns: 12, safeMarginPx: 96, negativeSpaceTarget: '45%' },
    motionPersonality: 'measured',
    animationTiming: { springPreset: 'heavy', defaultStaggerFrames: 6, stepFrames: 1 },
    transitionLanguage: ['zoom', 'cross-dissolve'],
    cameraLanguage: {
      defaultFov: 50,
      preferredMoves: ['orbit', 'pull-back', 'push-in'],
      motivationRule: 'Scale reveals via smooth orbital pull-back or dolly push-in.',
    },
    lighting: 'High-contrast directional solar key + Rayleigh rim glow',
    texture: 'Star dust particles + subtle 2% grain',
    soundIdentity: {
      timbre: 'Deep sub-bass rumbles, tonal harmonic drones, crisp telemetry pings',
      sfxDensity: 'moderate',
      musicStyle: 'Ambient cosmic synth & strings',
      targetLufs: -14,
    },
  },
};

export function getCreativeProfile(id: string): CreativeProfile | undefined {
  return BUILTIN_CREATIVE_PROFILES[id];
}

export function mergeCreativeProfile(
  baseId: string,
  overrides: Partial<CreativeProfile>
): CreativeProfile {
  const base = BUILTIN_CREATIVE_PROFILES[baseId] ?? BUILTIN_CREATIVE_PROFILES['technical-explainer'];
  return {
    ...base,
    ...overrides,
    colorPalette: { ...base.colorPalette, ...overrides.colorPalette },
    typography: { ...base.typography, ...overrides.typography },
    shapeLanguage: { ...base.shapeLanguage, ...overrides.shapeLanguage },
    compositionRules: { ...base.compositionRules, ...overrides.compositionRules },
    animationTiming: { ...base.animationTiming, ...overrides.animationTiming },
    cameraLanguage: { ...base.cameraLanguage, ...overrides.cameraLanguage },
    soundIdentity: { ...base.soundIdentity, ...overrides.soundIdentity },
  };
}
