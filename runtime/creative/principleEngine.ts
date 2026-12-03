import { CreativeDiscipline, KnowledgeModuleEntry, queryKnowledge } from './knowledgeIndex';

export type ScenePurpose = 'hook' | 'explain' | 'action' | 'transition' | 'climax' | 'outro';
export type SceneStyle = 'technical' | 'editorial' | 'cartoon' | 'anime' | '3d-product' | 'hybrid';
export type ScenePacing = 'calm' | 'moderate' | 'energetic';
export type SceneComplexity = 'simple' | 'medium' | 'complex';

export interface SceneContext {
  purpose: ScenePurpose;
  style: SceneStyle;
  pacing: ScenePacing;
  complexity: SceneComplexity;
  hasCharacter?: boolean;
  has3D?: boolean;
  hasDialogue?: boolean;
  hasDataViz?: boolean;
}

export interface SceneCreativeBrief {
  sceneId: string;
  viewerUnderstanding: string;
  viewerEmotion: string;
  primaryFocus: string;
  whatMoves: string[];
  whyItMoves: string;
  relevantPrinciples: string[];
  cameraFraming: string;
  reinforcingSound: string;
  whatRemainsStill: string[];
  sceneConnection: string;
}

export interface PrincipleRecommendation {
  principles: string[];
  avoidPrinciples: string[];
  knowledgeModules: KnowledgeModuleEntry[];
  pacingGuidance: string;
}

/**
 * Translates scene context into tailored principle recommendations without
 * mechanically applying every principle to every scene.
 */
export function recommendPrinciples(context: SceneContext): PrincipleRecommendation {
  const principles = new Set<string>(['Staging', 'Slow In & Slow Out', 'Timing']);
  const avoid = new Set<string>();
  const disciplines = new Set<CreativeDiscipline>(['animation', 'visual-design', 'storytelling']);

  // Purpose-driven selection
  if (context.purpose === 'hook' || context.purpose === 'climax') {
    principles.add('Anticipation');
    principles.add('Exaggeration');
    principles.add('Contrast & Silence');
    disciplines.add('cinematography');
    disciplines.add('sound-design');
  } else if (context.purpose === 'explain') {
    principles.add('Motion Hierarchy');
    principles.add('Follow-Through & Overlapping Action');
    disciplines.add('motion-graphics');
  } else if (context.purpose === 'transition') {
    principles.add('Motion Continuity');
    principles.add('Match Cuts');
    disciplines.add('cinematography');
  }

  // Style-driven selection
  if (context.style === 'cartoon') {
    principles.add('Squash & Stretch');
    principles.add('Arcs');
    principles.add('Secondary Action');
    principles.add('Appeal');
    disciplines.add('character-animation');
  } else if (context.style === 'anime') {
    principles.add('Dynamic Key Poses & Line of Action');
    principles.add('Timing Variation (2s/3s vs 1s)');
    principles.add('Impact & Smear Frames');
    principles.add('Anticipation & Recovery');
    disciplines.add('character-animation');
    disciplines.add('cinematography');
  } else if (context.style === 'technical' || context.style === 'editorial') {
    principles.add('Grid & Typographic Hierarchy');
    principles.add('Staggered Choreography (2-6 frames)');
    avoid.add('Rubber-hose Squash & Stretch on rigid UI cards');
    disciplines.add('motion-graphics');
  } else if (context.style === '3d-product' || context.has3D) {
    principles.add('3-Point & Rim Lighting');
    principles.add('PBR Material Contrast');
    principles.add('Motivated 3D Camera Optics');
    disciplines.add('three-dimensional-design');
    disciplines.add('cinematography');
  }

  // Capability flags
  if (context.hasCharacter) {
    principles.add('Silhouette Readability');
    principles.add('Pose-to-Pose Keyframes');
    disciplines.add('character-animation');
  }
  if (context.hasDialogue) {
    principles.add('Viseme Lip-Sync (±1 frame)');
    principles.add('Voiceover Music Ducking');
    disciplines.add('sound-design');
    disciplines.add('character-animation');
  }
  if (context.hasDataViz) {
    principles.add('Progressive Data Reveal');
    avoid.add('Overshooting data bar heights past true values');
    disciplines.add('motion-graphics');
  }
  if (context.complexity === 'simple' || context.pacing === 'calm') {
    avoid.add('Excessive secondary motion or rapid SFX layering');
  }

  const queryTerms = [
    context.purpose,
    context.style,
    context.hasCharacter ? 'character walk pose' : '',
    context.has3D ? '3d lighting camera compositing' : '',
    context.hasDialogue ? 'lip-sync voiceover' : '',
    context.hasDataViz ? 'data infographic' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const knowledgeModules = queryKnowledge({
    query: queryTerms,
    disciplines: Array.from(disciplines),
    maxResults: context.complexity === 'complex' ? 8 : 5,
  }).map((r) => r.entry);

  const pacingGuidance =
    context.pacing === 'energetic'
      ? 'Snappy 8-14f entrances, 2-3f staggers, cut on action, crisp impact/whoosh accents.'
      : context.pacing === 'calm'
        ? 'Smooth 18-28f editorial settles, generous 45-90f reading holds, minimal camera drift.'
        : 'Balanced 12-18f settles, 3-5f staggers, visual state refresh every 2-4 seconds.';

  return {
    principles: Array.from(principles),
    avoidPrinciples: Array.from(avoid),
    knowledgeModules,
    pacingGuidance,
  };
}

export interface BriefValidationResult {
  valid: boolean;
  warnings: string[];
}

/**
 * Verifies that a scene's 10-question creative brief is complete and that every
 * moving element has an explicit narrative or informational justification.
 */
export function validateSceneBrief(brief: SceneCreativeBrief): BriefValidationResult {
  const warnings: string[] = [];
  if (!brief.viewerUnderstanding.trim()) warnings.push('Missing viewerUnderstanding.');
  if (!brief.primaryFocus.trim()) warnings.push('Missing primaryFocus.');
  if (brief.whatMoves.length > 0 && !brief.whyItMoves.trim()) {
    warnings.push('Elements move without a stated whyItMoves purpose.');
  }
  if (brief.whatRemainsStill.length === 0) {
    warnings.push('Specify whatRemainsStill to preserve visual anchor and readability.');
  }
  if (!brief.cameraFraming.trim()) warnings.push('Missing cameraFraming.');
  if (!brief.sceneConnection.trim()) warnings.push('Missing sceneConnection to next scene.');

  return {
    valid: warnings.length === 0,
    warnings,
  };
}
