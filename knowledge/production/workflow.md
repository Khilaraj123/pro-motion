# Professional Production Pipeline

> "Great motion graphics are engineered through disciplined pre-production, not improvised in JSX."

---

## 1. The 13-Step Production Pipeline
1. **Interpret the creative brief** (goals, constraints, duration, aspect ratio).
2. **Identify audience & communication objective** (the single core takeaway).
3. **Develop concept & visual direction** (select/create a `CreativeProfile`).
4. **Create a storyboard** (visual beats, metaphors, scene flow).
5. **Define shot list & scene structure** (framing, durations in frames, transitions).
6. **Plan characters, props, environments & assets** (SVG, GLB, Blender, fonts).
7. **Define animation & camera direction** (apply Principle Application Engine per scene).
8. **Define sound design & music direction** (BPM, SFX cues, ambience, VO ducking).
9. **Implement Remotion compositions** (deterministic pure functions of `useCurrentFrame()`).
10. **Render previews** (low-res/keyframe stills + proxy video).
11. **Perform visual & audio quality checks** (inspect rendered frames & playback—never code alone!).
12. **Revise and refine** (log structured critique issues & apply fixes).
13. **Render final output** (delivery-standard encode & verify).

## 2. Complex-Video Production Documents
For complex/multi-scene or `premium` videos, produce separate structured documents in the project's production folder:
- `creative-brief.md`
- `visual-direction.md` (or `creative-profile.json`)
- `storyboard.md`
- `shot-list.md`
- `asset-list.md`
- `animation-plan.md`
- `camera-plan.md`
- `sound-design-plan.md`
- `production-checklist.md`

---

## References
- Pro-Motion `workflows/ideation.md`, `workflows/storyboard.md`, `workflows/remotion-implementation.md`
