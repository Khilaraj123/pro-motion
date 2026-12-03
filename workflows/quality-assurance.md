# Workflow 06: Quality Assurance & Visual Refinement

> "QA is the difference between a student project and a studio-grade production."

---

## 1. Frame-by-Frame QA Checklist

Run through this checklist before approving any rendered video:

### 1. Typography & Readability
- [ ] Is all text within Title Safe Zones (at least 96px from edges in 1080p)?
- [ ] Does every headline remain visible for at least 45 frames after settling?
- [ ] Are font sizes legible on mobile devices (minimum 24px for body, 18px for code)?
- [ ] Is there any font clipping caused by insufficient line-height or overflow hidden bounds?

### 2. Motion & Physics
- [ ] Are animations free of harsh linear stops?
- [ ] Do entrances feature appropriate anticipation or spring damping?
- [ ] Are sequential items staggered by 2–6 frames rather than popping simultaneously?
- [ ] Does the visual velocity conserve direction across transitions?

### 3. Color & Contrast
- [ ] Does text maintain at least 4.5:1 contrast against dynamic backgrounds?
- [ ] Are glowing blooms restrained (no blown-out highlights obscuring adjacent text)?
- [ ] Are semantic colors consistent (e.g. green always indicates success/client response)?

### 4. Technical Diagnostics
- [ ] No dropped frames or jitter during intense SVG path morphs.
- [ ] Audio/SFX cues hit within ±2 frames of the visual impact.
- [ ] Video renders without browser console warnings or unhandled promise rejections.

---

## 2. Iterative Refinement Loop

If a scene feels sluggish or chaotic during playback:
1. **If Sluggish**: Reduce entrance durations by 20% (increase spring stiffness from 120 to 180).
2. **If Chaotic**: Increase stagger delays between child elements and dim background decorative layers.
3. **If Disjointed**: Add a shared visual anchor or persistent camera move connecting the two scenes.

---

## 3. Structured Creative Critique (Mandatory Frame & Playback Inspection)

> [!IMPORTANT]
> Never rely solely on TypeScript compilation or code inspection. Always render preview frames (`scripts/generate-preview.js`) and inspect playback before approving output.

Use `buildCritiqueReport()` and `formatCritiqueMarkdown()` from `runtime/creative/critique.ts` to audit all **5 dimensions**:
1. **Visual Design**: Balanced composition, clear hierarchy, readable typography, harmonious colors (no unrequested purple), consistent `CreativeProfile`.
2. **Animation**: Appropriate timing & spacing, natural easing, anticipation/follow-through where needed, expressive characters, mechanical believability, no unnecessary busyness.
3. **Cinematography**: Motivated camera movement, intent-driven framing, clear attention direction, coherent transitions, maintained continuity.
4. **Sound**: ±2 frame SFX sync, clear dialogue/VO, balanced/ducked music, no excessive SFX spam, intentional use of silence.
5. **Storytelling**: Clear message, every shot contributes, appropriate pacing.

Log every issue with `dimension`, `severity` (`critical` | `major` | `minor`), `explanation`, `suggestedCorrection`, and `automatable` (`true` | `false`).
