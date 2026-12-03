# Pro-Motion Creative Knowledge Base Index

> **Context-Aware Retrieval**: Do NOT load all files into every prompt. Use `node scripts/query-knowledge.js --query "<scene description>"` or `--disciplines <list>` (or `queryKnowledge()` in `runtime/creative/knowledgeIndex.ts`) to retrieve only the modules relevant to the current scene.

---

## Disciplines & Modules

### 1. Animation Principles (`knowledge/animation/`)
- [`twelve-principles.md`](animation/twelve-principles.md) — All 12 classical principles with Remotion implementation & QA criteria.
- [`timing-and-spacing.md`](animation/timing-and-spacing.md) — Timing/spacing charts, ease curves, weight & momentum, cycles.
- [`keyframes-and-breakdowns.md`](animation/keyframes-and-breakdowns.md) — Key poses, breakdowns, in-betweens, motion continuity.
- [`character-acting.md`](animation/character-acting.md) — Silhouette readability, line of action, dynamic posing, eye lead.
- [`secondary-motion.md`](animation/secondary-motion.md) — Follow-through, overlapping action, anticipation & recovery.
- [`squash-and-stretch.md`](animation/squash-and-stretch.md) — Volume preservation, motion exaggeration, smear frames.

### 2. Motion Graphics & Kinetic Design (`knowledge/motion-graphics/`)
- [`kinetic-typography.md`](motion-graphics/kinetic-typography.md) — Motion hierarchy, kinetic type, readability.
- [`transitions.md`](motion-graphics/transitions.md) — Graphic transitions, masking, reveals, shape morphing.
- [`easing.md`](motion-graphics/easing.md) — Easing curves, staggered animation, pacing rhythm.
- [`composition.md`](motion-graphics/composition.md) — Shape language, balance, abstract motion, 2D/3D hybrid graphics.
- [`information-animation.md`](motion-graphics/information-animation.md) — Data visualization, infographics, motion branding, UI animation.

### 3. Character & Anime-Inspired Animation (`knowledge/character-animation/`)
- [`cartoon-principles.md`](character-animation/cartoon-principles.md) — Character design, proportions, cutout/puppet animation, smear & impact frames.
- [`anime-techniques.md`](character-animation/anime-techniques.md) — Dynamic poses, 2s/3s limited animation, speed lines, impact frames, atmospheric FX (craft vs. studio identity).
- [`facial-animation.md`](character-animation/facial-animation.md) — Expression design, deterministic blinks, eye darts.
- [`body-mechanics.md`](character-animation/body-mechanics.md) — Walk/run cycles, jumps, falls, gestures.
- [`rigging.md`](character-animation/rigging.md) — Cutout joint hierarchies, pivot caps, IK (`runtime/character/`).
- [`lip-sync.md`](character-animation/lip-sync.md) — Viseme shapes and `LipSyncAnimator` synchronization.

### 4. Cinematography (`knowledge/cinematography/`)
- [`shot-types.md`](cinematography/shot-types.md) — Shot sizes (EWS to ECU, OTS, POV) and camera angles.
- [`composition.md`](cinematography/composition.md) — Rule of thirds, symmetry, leading lines, negative space, depth.
- [`camera-movement.md`](cinematography/camera-movement.md) — Dolly, truck, pan, tilt, crane, orbit, tracking, rack focus, lens optics.
- [`continuity.md`](cinematography/continuity.md) — Screen direction, 180-degree rule, blocking, match cuts.
- [`visual-storytelling.md`](cinematography/visual-storytelling.md) — Selecting shots by storytelling intent (`CameraDirector`).

### 5. Visual Design & Art Direction (`knowledge/visual-design/`)
- [`color-theory.md`](visual-design/color-theory.md) — 60-30-10 rule, harmony, WCAG contrast, anti-vibecoding.
- [`typography.md`](visual-design/typography.md) — Font pairing, scale hierarchy, video safe zones.
- [`hierarchy.md`](visual-design/hierarchy.md) — Grid systems, spacing rhythm, focal balance.
- [`shape-language.md`](visual-design/shape-language.md) — Consistent geometry, illustration styles, texture, material appearance.
- [`art-direction.md`](visual-design/art-direction.md) — 14-point visual direction & reusable `CreativeProfile` systems.

### 6. Sound Design & Audio Production (`knowledge/sound-design/`)
- [`fundamentals.md`](sound-design/fundamentals.md) — Tonal sound design, choosing sounds, silence & contrast.
- [`foley.md`](sound-design/foley.md) — Foley, ambience, environmental beds, UI interaction sounds.
- [`audio-layering.md`](sound-design/audio-layering.md) — Whooshes, impacts, risers, glitches, layering without excess.
- [`mixing.md`](sound-design/mixing.md) — Frequency management, LUFS loudness, stereo panning, VO ducking.
- [`synchronization.md`](sound-design/synchronization.md) — ±1–2 frame sync, BPM beat alignment, Remotion `<Audio>` cues.

### 7. Storytelling & Editing (`knowledge/storytelling/`)
- [`story-structure.md`](storytelling/story-structure.md) — Hooks, causal narrative progression, openings & endings.
- [`storyboarding.md`](storytelling/storyboarding.md) — Storyboards, shot lists, visual metaphors.
- [`pacing.md`](storytelling/pacing.md) — Scene pacing, information density, viewer attention.
- [`editing.md`](storytelling/editing.md) — Continuity, montage, match cuts, cutting on action.
- [`transitions.md`](storytelling/transitions.md) — Narrative-driven transitions.

### 8. 3D Production & VFX (`knowledge/three-dimensional-design/`)
- [`modeling.md`](three-dimensional-design/modeling.md) — Topology, procedural Three.js vs. GLB vs. Blender bridge.
- [`lighting.md`](three-dimensional-design/lighting.md) — 3-point lighting, environmental rigs, volumetric depth.
- [`materials.md`](three-dimensional-design/materials.md) — PBR metalness/roughness/transmission (`MaterialLibrary`).
- [`camera.md`](three-dimensional-design/camera.md) — FOV optics, clip planes, deterministic 3D cameras.
- [`compositing.md`](three-dimensional-design/compositing.md) — Deterministic particles, 2D/3D compositing, optimization.

### 9. Production, QA & Delivery (`knowledge/production/`)
- [`workflow.md`](production/workflow.md) — 13-step production pipeline & complex-video production docs.
- [`quality-assurance.md`](production/quality-assurance.md) — `fast`/`standard`/`premium` profiles & hardware adaptation.
- [`critique-checklist.md`](production/critique-checklist.md) — 5-dimension structured creative critique.
- [`delivery-standards.md`](production/delivery-standards.md) — Aspect ratios, fps, loudness, safe zones, final verification.

### Legacy / Core References (Preserved)
- [`animation-principles.md`](animation-principles.md), [`color-theory.md`](color-theory.md), [`typography-guide.md`](typography-guide.md), [`composition-guide.md`](composition-guide.md), [`design-principles.md`](design-principles.md), [`storytelling-guide.md`](storytelling-guide.md), [`accessibility.md`](accessibility.md), [`REFERENCES.md`](REFERENCES.md).
