# Workflow 07: Illustration-Driven Motion Workflow & Phased Approval

> "In custom illustration projects, never write animation code before the user has approved the visual assets and layer hierarchy."

---

## The 5-Phase Production Pipeline

When building an illustration-driven motion clip (such as a 20-second video about black holes or a character story), the agent **must work in strict sequential phases**:

```
[Phase 1: Concept & Storyboard]
               │
               ▼
[Phase 2: Vector Art & Layer Authoring] (Using universal-svg-skill)
               │
               ▼
   🛑 ══ USER APPROVAL CHECKPOINT ══ 🛑
   Present SVG previews & color palette.
   WAIT FOR USER APPROVAL BEFORE PROCEEDING.
               │
               ▼ (Approved)
[Phase 3: Remotion Scene & Rig Construction]
               │
               ▼
[Phase 4: Spring Physics, Orbits & Camera Motion]
               │
               ▼
[Phase 5: Rendering, Frame Inspection & Delivery]
```

---

## Phase 1: Creative Direction & Storyboarding
1. **Identify the Core Phenomenon**: What physical or emotional concept is being communicated?
2. **Draft the 600-Frame Beat Sheet (for 20s @ 30fps)**:
   - Act I (0–150): The establishing environment & cosmic anchor.
   - Act II (140–350): Core mechanics (e.g. accretion disk rotation, relativistic Doppler shift).
   - Act III (340–480): Climax & secondary dynamics (e.g. relativistic jets, photon sphere).
   - Act IV (470–600): The Point of No Return & architectural summary.
3. **Commit to a Color Palette (STRICT ANTI-VIBECODING)**:
   - **BANNED**: Generic purple, magenta gradients, floating glass blobs.
   - **REQUIRED**: Contextual astrophysical tones (Void Obsidian `#020204`, Accretion Amber `#FF6B00`, `#FFB700`, Jet Cyan `#00E5FF`).

---

## Phase 2: Vector Art & Layer Authoring (Universal SVG Engine)
1. Use the built-in [universal-svg-skill](../universal-svg-skill/) to author clean, standards-compliant SVGs.
2. Decompose the illustration into isolated, z-ordered layers:
   - `singularity.svg` (The central shadow & photon ring)
   - `accretion-disk.svg` (Lensed light arcs & horizontal matter bands)
   - `relativistic-jet.svg` (Collimated polar plasma outflows)
   - `gravitational-lens.svg` (Warped spacetime grid)
3. Validate all SVGs using `node scripts/validate-assets.js`.

---

## 🛑 Phase 2 Checkpoint: The User Approval Protocol
> **CRITICAL AGENT INSTRUCTION**:
> You MUST stop and present your vector designs to the user before writing Remotion code.

### What to Present to the User:
1. **Layer Hierarchy**: List the decomposed SVG layers and their visual roles.
2. **Color Palette Rationale**: Explain why these specific colors were chosen (and note compliance with the anti-vibecoding rule).
3. **Storyboard Beat Sheet**: Summarize how each layer will move across the timeline.
4. **Direct Question**: Ask the user:
   > *"Here are the custom vector illustrations and layer breakdown for [Project Name]. Please review the visual direction and color palette. Would you like any adjustments to the silhouettes, colors, or composition before I proceed with the Remotion animation code?"*

Do NOT jump ahead to Remotion component authoring until the user confirms.

---

## Phase 3: Remotion Scene Construction
Once approved:
1. Wrap the world in `<CameraController>` for zoom, pan, and cinematic tilt.
2. Construct the layered stage using `<SceneComposition>` and `<VectorScene>`.
3. Add celestial mechanics using `<OrbitAnimation>` for matter packets and photon rings.
4. Inject cosmic atmosphere using `<ParticleField>` (avoiding high-frequency strobe).

---

## Phase 4: Dynamic Animation & Physics
1. Bind camera transforms to smooth mathematical curves (`interpolate()`).
2. Add subtle camera micro-shake during high-energy phenomena (e.g. relativistic jet eruption).
3. Coordinate typography reveals with `<EditorialTitle>` and `<KineticHeadline>`.

---

## Phase 5: Rendering & Quality Assurance
1. Extract preview stills at 25%, 50%, 75% using `node scripts/generate-preview.js`.
2. Verify:
   - [ ] No generic purple or vibecoded elements present.
   - [ ] Accretion disk and orbits occlude properly behind the singularity.
   - [ ] Text remains legible for at least 45 frames.
   - [ ] Render video using:
     ```bash
     npx remotion render src/index.ts BlackHoleClip out/black-hole.mp4 --pixel-format yuv420p --crf 18
     ```
