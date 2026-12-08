export type CreativeDiscipline =
  | 'animation'
  | 'motion-graphics'
  | 'character-animation'
  | 'cinematography'
  | 'visual-design'
  | 'sound-design'
  | 'storytelling'
  | 'three-dimensional-design'
  | 'production';

export interface KnowledgeModuleEntry {
  id: string;
  discipline: CreativeDiscipline;
  path: string;
  title: string;
  keywords: string[];
  summary: string;
}

export const KNOWLEDGE_CATALOG: KnowledgeModuleEntry[] = [
  // Animation
  {
    id: 'animation-twelve-principles',
    discipline: 'animation',
    path: 'knowledge/animation/twelve-principles.md',
    title: 'The 12 Classical Principles of Animation',
    keywords: ['squash', 'stretch', 'anticipation', 'staging', 'pose', 'follow-through', 'overlap', 'slow-in', 'slow-out', 'arcs', 'secondary', 'timing', 'exaggeration', 'solid-drawing', 'appeal', 'remotion'],
    summary: 'All 12 Disney principles with why/when to use, Remotion implementation, mistakes, and QA criteria.',
  },
  {
    id: 'animation-timing-spacing',
    discipline: 'animation',
    path: 'knowledge/animation/timing-and-spacing.md',
    title: 'Timing, Spacing, Ease Curves & Weight',
    keywords: ['timing', 'spacing', 'ease', 'spring', 'mass', 'stiffness', 'damping', 'weight', 'momentum', 'cycle', 'loop'],
    summary: 'Timing vs spacing charts, spring mass calibration, and seamless periodic animation cycles.',
  },
  {
    id: 'animation-keyframes-breakdowns',
    discipline: 'animation',
    path: 'knowledge/animation/keyframes-and-breakdowns.md',
    title: 'Keyframes, Breakdowns & Motion Continuity',
    keywords: ['keyframe', 'key', 'breakdown', 'in-between', 'straight-ahead', 'pose-to-pose', 'continuity', 'velocity'],
    summary: 'Defining key storytelling poses, arc breakdowns, and velocity handoffs across cuts.',
  },
  {
    id: 'animation-character-acting',
    discipline: 'animation',
    path: 'knowledge/animation/character-acting.md',
    title: 'Character Acting & Pose Readability',
    keywords: ['acting', 'silhouette', 'pose', 'line-of-action', 'eye-lead', 'dynamic', 'contrapposto'],
    summary: 'Silhouette tests, C/S-curve lines of action, and eye-lead character acting.',
  },
  {
    id: 'animation-secondary-motion',
    discipline: 'animation',
    path: 'knowledge/animation/secondary-motion.md',
    title: 'Secondary Motion, Follow-Through & Recovery',
    keywords: ['secondary', 'follow-through', 'overlap', 'anticipation', 'recovery', 'hair', 'cloth', 'stagger'],
    summary: 'Lagging appendages, delayed child springs, and cushioned action recovery.',
  },
  {
    id: 'animation-squash-stretch',
    discipline: 'animation',
    path: 'knowledge/animation/squash-and-stretch.md',
    title: 'Squash, Stretch & Exaggeration',
    keywords: ['squash', 'stretch', 'volume', 'smear', 'exaggeration', 'impact', 'bounce'],
    summary: 'Volume-preserving scaleX/scaleY math and 1-2 frame smear streaks.',
  },

  // Motion Graphics
  {
    id: 'mg-kinetic-typography',
    discipline: 'motion-graphics',
    path: 'knowledge/motion-graphics/kinetic-typography.md',
    title: 'Kinetic Typography & Motion Hierarchy',
    keywords: ['typography', 'text', 'kinetic', 'headline', 'hierarchy', 'readability', 'caption', 'title'],
    summary: 'Focal ordering, mask reveals, and safe hold durations for readable motion text.',
  },
  {
    id: 'mg-transitions',
    discipline: 'motion-graphics',
    path: 'knowledge/motion-graphics/transitions.md',
    title: 'Graphic Transitions, Masking & Morphing',
    keywords: ['transition', 'mask', 'reveal', 'morph', 'clip-path', 'wipe', 'continuity'],
    summary: 'Intentional graphic wipes, masked reveals, and SVG path morphing.',
  },
  {
    id: 'mg-easing',
    discipline: 'motion-graphics',
    path: 'knowledge/motion-graphics/easing.md',
    title: 'Easing, Interpolation & Stagger',
    keywords: ['easing', 'interpolate', 'bezier', 'stagger', 'rhythm', 'pacing', 'clamp'],
    summary: 'Non-linear easing curves and 2-6 frame stagger choreography.',
  },
  {
    id: 'mg-composition',
    discipline: 'motion-graphics',
    path: 'knowledge/motion-graphics/composition.md',
    title: 'Motion Composition & 2D/3D Hybrids',
    keywords: ['shape', 'composition', 'balance', 'abstract', 'hybrid', '2d', '3d', 'overlay'],
    summary: 'Consistent shape language and combining crisp 2D overlays with 3D WebGL scenes.',
  },
  {
    id: 'mg-information',
    discipline: 'motion-graphics',
    path: 'knowledge/motion-graphics/information-animation.md',
    title: 'Data Visualization & Motion Branding',
    keywords: ['data', 'chart', 'infographic', 'counter', 'progress', 'branding', 'ui', 'interface', 'explainer'],
    summary: 'Progressive data reveals, honest scale, and brand-consistent UI micro-interactions.',
  },

  // Character & Anime
  {
    id: 'char-cartoon',
    discipline: 'character-animation',
    path: 'knowledge/character-animation/cartoon-principles.md',
    title: 'Cartoon & Character Animation Principles',
    keywords: ['cartoon', 'character', 'mascot', 'silhouette', 'proportion', 'cutout', 'puppet', 'smear', 'impact'],
    summary: 'Character shape language, cutout rigs, smear/impact frames, and prop interaction.',
  },
  {
    id: 'char-anime',
    discipline: 'character-animation',
    path: 'knowledge/character-animation/anime-techniques.md',
    title: 'Anime-Inspired Animation Techniques',
    keywords: ['anime', 'sakuga', '2s', '3s', 'limited', 'speed-lines', 'impact-frame', 'streak', 'perspective', 'action', 'atmosphere'],
    summary: 'Animate-on-2s/3s timing contrast, speed lines, impact frames, and craft-vs-identity ethics.',
  },
  {
    id: 'char-facial',
    discipline: 'character-animation',
    path: 'knowledge/character-animation/facial-animation.md',
    title: 'Facial Animation & Expression Design',
    keywords: ['face', 'facial', 'expression', 'blink', 'eye', 'brow', 'emotion'],
    summary: 'Asymmetric expressions, deterministic blinks, and eye-lead timing.',
  },
  {
    id: 'char-body-mechanics',
    discipline: 'character-animation',
    path: 'knowledge/character-animation/body-mechanics.md',
    title: 'Body Mechanics: Walks, Runs, Jumps & Gestures',
    keywords: ['walk', 'run', 'jump', 'fall', 'gesture', 'wave', 'point', 'locomotion', 'stride', 'cycle'],
    summary: '4-phase walk cycles, flight-phase runs, parabolic jumps, and grounded foot placement.',
  },
  {
    id: 'char-rigging',
    discipline: 'character-animation',
    path: 'knowledge/character-animation/rigging.md',
    title: 'Rigging, Pivots & Inverse Kinematics',
    keywords: ['rig', 'rigging', 'ik', 'inverse-kinematics', 'pivot', 'joint', 'svg', 'bone'],
    summary: 'Cutout joint hierarchies, overlap caps, and two-bone IK constraints.',
  },
  {
    id: 'char-lip-sync',
    discipline: 'character-animation',
    path: 'knowledge/character-animation/lip-sync.md',
    title: 'Mouth Shapes & Lip Synchronization',
    keywords: ['lip-sync', 'lipsync', 'mouth', 'viseme', 'dialogue', 'speech', 'voiceover'],
    summary: 'Viseme mapping and ±1 frame dialogue sync with LipSyncAnimator.',
  },

  // Cinematography
  {
    id: 'cine-shot-types',
    discipline: 'cinematography',
    path: 'knowledge/cinematography/shot-types.md',
    title: 'Shot Sizes, Framing & Camera Angles',
    keywords: ['shot', 'framing', 'establishing', 'wide', 'medium', 'close-up', 'ots', 'pov', 'angle', 'low-angle', 'high-angle'],
    summary: 'Shot size vocabulary (EWS to ECU) and psychological camera angles.',
  },
  {
    id: 'cine-composition',
    discipline: 'cinematography',
    path: 'knowledge/cinematography/composition.md',
    title: 'Cinematographic Composition & Depth',
    keywords: ['rule-of-thirds', 'symmetry', 'asymmetry', 'leading-lines', 'negative-space', 'depth', 'parallax', 'foreground'],
    summary: 'Rule of thirds, lead room, negative space, and multi-plane parallax depth.',
  },
  {
    id: 'cine-camera-movement',
    discipline: 'cinematography',
    path: 'knowledge/cinematography/camera-movement.md',
    title: 'Camera Movement, Optics & Motivation',
    keywords: ['camera', 'dolly', 'truck', 'pan', 'tilt', 'crane', 'orbit', 'tracking', 'rack-focus', 'dof', 'lens', 'fov'],
    summary: 'Motivated camera moves, lens FOV selection, and 2D/3D camera rigs.',
  },
  {
    id: 'cine-continuity',
    discipline: 'cinematography',
    path: 'knowledge/cinematography/continuity.md',
    title: 'Shot Continuity, Screen Direction & Match Cuts',
    keywords: ['continuity', 'screen-direction', '180-degree', 'blocking', 'match-cut', 'prop'],
    summary: '180-degree rule, consistent screen direction, and match-cut bridging.',
  },
  {
    id: 'cine-storytelling',
    discipline: 'cinematography',
    path: 'knowledge/cinematography/visual-storytelling.md',
    title: 'Visual Storytelling with the Camera',
    keywords: ['intent', 'storytelling', 'camera-director', 'reveal', 'focus'],
    summary: 'Intent-driven shot selection mapped to CameraDirector presets.',
  },

  // Visual Design
  {
    id: 'vd-svg-studio',
    discipline: 'visual-design',
    path: 'universal-svg-skill/SKILL.md',
    title: 'Universal SVG Studio (SVG Asset Creation)',
    keywords: ['svg', 'vector', 'illustration', 'icon', 'logo', 'diagram', 'character-rig', 'universal-svg-skill', 'validate-svg'],
    summary: 'Master workflow for creating, rigging, validating, and previewing all custom SVG assets.',
  },
  {
    id: 'vd-color',
    discipline: 'visual-design',
    path: 'knowledge/visual-design/color-theory.md',
    title: 'Color Theory, Harmony & Accessibility',
    keywords: ['color', 'palette', 'contrast', 'wcag', '60-30-10', 'harmony', 'accessibility'],
    summary: '60-30-10 color allocation, WCAG contrast ratios, and anti-vibecoding palettes.',
  },
  {
    id: 'vd-typography',
    discipline: 'visual-design',
    path: 'knowledge/visual-design/typography.md',
    title: 'Typography, Font Pairing & Video Readability',
    keywords: ['font', 'pairing', 'typography', 'safe-zone', 'legibility', 'scale'],
    summary: 'Font pairing roles, minimum video sizes, and Title Safe margins.',
  },
  {
    id: 'vd-hierarchy',
    discipline: 'visual-design',
    path: 'knowledge/visual-design/hierarchy.md',
    title: 'Visual Hierarchy, Grids & Spacing',
    keywords: ['hierarchy', 'grid', 'spacing', 'balance', 'alignment', 'layout'],
    summary: '8px/16px spacing grids, 12-column structure, and focal hierarchy.',
  },
  {
    id: 'vd-shape',
    discipline: 'visual-design',
    path: 'knowledge/visual-design/shape-language.md',
    title: 'Shape Language, Texture & Material Appearance',
    keywords: ['shape', 'illustration', 'texture', 'grain', 'lighting', 'material'],
    summary: 'Consistent corner radii, stroke weights, film grain, and tactile depth.',
  },
  {
    id: 'vd-art-direction',
    discipline: 'visual-design',
    path: 'knowledge/visual-design/art-direction.md',
    title: 'Art Direction & Creative Profiles',
    keywords: ['art-direction', 'design-system', 'brand', 'profile', 'consistency', 'style'],
    summary: '14-point visual direction and reusable CreativeProfile configurations.',
  },

  // Sound Design
  {
    id: 'sfx-fundamentals',
    discipline: 'sound-design',
    path: 'knowledge/sound-design/fundamentals.md',
    title: 'Sound Design Fundamentals & Silence',
    keywords: ['sound', 'audio', 'tonal', 'silence', 'contrast', 'emotion'],
    summary: 'Matching audio timbre to visual style and using silence for dramatic contrast.',
  },
  {
    id: 'sfx-foley',
    discipline: 'sound-design',
    path: 'knowledge/sound-design/foley.md',
    title: 'Foley, Ambience & UI Sounds',
    keywords: ['foley', 'ambience', 'environment', 'footsteps', 'ui', 'click', 'room-tone'],
    summary: 'Physical foley, low-level ambient beds, and restrained UI ticks.',
  },
  {
    id: 'sfx-layering',
    discipline: 'sound-design',
    path: 'knowledge/sound-design/audio-layering.md',
    title: 'Audio Layering: Whooshes, Impacts & Risers',
    keywords: ['whoosh', 'impact', 'riser', 'glitch', 'layering', 'sfx', 'transition'],
    summary: 'Sub/mid/air frequency layering for hero moments without SFX spam.',
  },
  {
    id: 'sfx-mixing',
    discipline: 'sound-design',
    path: 'knowledge/sound-design/mixing.md',
    title: 'Audio Mixing, Loudness & Voiceover Clarity',
    keywords: ['mix', 'mixing', 'lufs', 'loudness', 'compression', 'stereo', 'pan', 'voiceover', 'ducking'],
    summary: 'Voiceover ducking, -14 LUFS target, frequency separation, and J/L-cuts.',
  },
  {
    id: 'sfx-sync',
    discipline: 'sound-design',
    path: 'knowledge/sound-design/synchronization.md',
    title: 'Audio-Visual Synchronization & Music Sync',
    keywords: ['sync', 'synchronization', 'bpm', 'beat', 'music', 'frame'],
    summary: '±1-2 frame transient alignment and BPM-to-frame beat calculation.',
  },

  // Storytelling
  {
    id: 'story-structure',
    discipline: 'storytelling',
    path: 'knowledge/storytelling/story-structure.md',
    title: 'Story Structure & Hooks',
    keywords: ['story', 'structure', 'hook', 'narrative', 'opening', 'ending', 'arc'],
    summary: '0-3s visual hooks, causal progression, and strong openings/endings.',
  },
  {
    id: 'story-storyboard',
    discipline: 'storytelling',
    path: 'knowledge/storytelling/storyboarding.md',
    title: 'Storyboarding, Shot Lists & Metaphors',
    keywords: ['storyboard', 'shot-list', 'metaphor', 'plan', 'scene'],
    summary: 'Breaking scripts into visual beats, metaphors, and framed shot lists.',
  },
  {
    id: 'story-pacing',
    discipline: 'storytelling',
    path: 'knowledge/storytelling/pacing.md',
    title: 'Scene Pacing & Information Density',
    keywords: ['pacing', 'density', 'attention', 'rhythm', 'duration', 'readability'],
    summary: 'One core idea per shot and refreshing visual state every 2-4 seconds.',
  },
  {
    id: 'story-editing',
    discipline: 'storytelling',
    path: 'knowledge/storytelling/editing.md',
    title: 'Editing: Continuity, Montage & Match Cuts',
    keywords: ['editing', 'cut', 'montage', 'match-cut', 'continuity', 'action'],
    summary: 'Cutting on action, rhythmic montages, and visual continuity.',
  },
  {
    id: 'story-transitions',
    discipline: 'storytelling',
    path: 'knowledge/storytelling/transitions.md',
    title: 'Narrative Transitions',
    keywords: ['transition', 'cut', 'dissolve', 'wipe', 'narrative'],
    summary: 'Selecting transitions for narrative meaning rather than tech demos.',
  },

  // 3D Design
  {
    id: '3d-modeling',
    discipline: 'three-dimensional-design',
    path: 'knowledge/three-dimensional-design/modeling.md',
    title: '3D Modeling, Sculta & Asset Routing',
    keywords: ['3d', '2.5d', 'sculta', 'modeling', 'topology', 'glb', 'gltf', 'cad', 'gear', 'enclosure', 'extrude', 'boolean', 'blender', 'procedural', 'mesh'],
    summary: 'Sculta headless 3D/2.5D .glb generation, procedural Three.js, verified GLB models, and Blender bridge.',
  },
  {
    id: '3d-lighting',
    discipline: 'three-dimensional-design',
    path: 'knowledge/three-dimensional-design/lighting.md',
    title: '3D Lighting, Mood & Volumetrics',
    keywords: ['3d', 'lighting', 'three-point', 'key', 'fill', 'rim', 'volumetric', 'fog', 'shadow'],
    summary: 'Key/Fill/Rim lighting rigs and atmospheric depth.',
  },
  {
    id: '3d-materials',
    discipline: 'three-dimensional-design',
    path: 'knowledge/three-dimensional-design/materials.md',
    title: '3D Materials & PBR',
    keywords: ['3d', 'material', 'pbr', 'metalness', 'roughness', 'glass', 'transmission', 'texture'],
    summary: 'Physically based metalness/roughness calibration with MaterialLibrary.',
  },
  {
    id: '3d-camera',
    discipline: 'three-dimensional-design',
    path: 'knowledge/three-dimensional-design/camera.md',
    title: '3D Camera Optics & Determinism',
    keywords: ['3d', 'camera', 'fov', 'optics', 'perspective', 'clip', 'deterministic'],
    summary: 'FOV selection, clip planes, and pure useCurrentFrame() camera control.',
  },
  {
    id: '3d-compositing',
    discipline: 'three-dimensional-design',
    path: 'knowledge/three-dimensional-design/compositing.md',
    title: '3D Particles, 2D/3D Compositing & Optimization',
    keywords: ['3d', 'particle', 'compositing', 'hybrid', 'simulation', 'optimization', 'performance'],
    summary: 'Deterministic particles, 2D/3D hybrid overlays, and WebGL performance.',
  },

  // Production
  {
    id: 'prod-workflow',
    discipline: 'production',
    path: 'knowledge/production/workflow.md',
    title: '13-Step Production Pipeline',
    keywords: ['workflow', 'pipeline', 'brief', 'checklist', 'production', 'pre-production'],
    summary: 'End-to-end 13-step pipeline and complex-video production documents.',
  },
  {
    id: 'prod-qa',
    discipline: 'production',
    path: 'knowledge/production/quality-assurance.md',
    title: 'QA, Render Inspection & Quality Profiles',
    keywords: ['qa', 'quality', 'fast', 'standard', 'premium', 'hardware', 'preview', 'inspect'],
    summary: 'Fast/Standard/Premium production profiles and hardware adaptation.',
  },
  {
    id: 'prod-critique',
    discipline: 'production',
    path: 'knowledge/production/critique-checklist.md',
    title: 'Structured Creative Critique Checklist',
    keywords: ['critique', 'review', 'severity', 'visual-design', 'audit'],
    summary: '5-dimension critique rubric with severity and automatable flags.',
  },
  {
    id: 'prod-delivery',
    discipline: 'production',
    path: 'knowledge/production/delivery-standards.md',
    title: 'Final Delivery & Technical Standards',
    keywords: ['delivery', 'export', 'render', 'aspect-ratio', 'fps', 'safe-zone', 'lufs'],
    summary: 'Final encode specs, 9:16/16:9 safe zones, and render verification.',
  },
];

export interface KnowledgeQueryOptions {
  query?: string;
  disciplines?: CreativeDiscipline[];
  maxResults?: number;
}

export interface KnowledgeQueryResult {
  entry: KnowledgeModuleEntry;
  score: number;
}

/**
 * Context-aware retrieval: returns only the knowledge modules relevant to the
 * requested disciplines and/or scene description keywords.
 */
export function queryKnowledge(options: KnowledgeQueryOptions): KnowledgeQueryResult[] {
  const { query = '', disciplines, maxResults = 8 } = options;
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter((t) => t.length > 1);

  const disciplineSet = disciplines && disciplines.length > 0 ? new Set(disciplines) : null;

  const scored: KnowledgeQueryResult[] = [];
  for (const entry of KNOWLEDGE_CATALOG) {
    if (disciplineSet && !disciplineSet.has(entry.discipline)) {
      continue;
    }

    let score = disciplineSet ? 2 : 0;
    if (tokens.length > 0) {
      const haystack = `${entry.title} ${entry.summary} ${entry.keywords.join(' ')}`.toLowerCase();
      for (const token of tokens) {
        if (entry.keywords.some((k) => k === token || k.includes(token))) {
          score += 3;
        } else if (haystack.includes(token)) {
          score += 1;
        }
      }
    } else if (disciplineSet) {
      score += 1;
    }

    if (score > 0) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, maxResults);
}
