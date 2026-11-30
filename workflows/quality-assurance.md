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
