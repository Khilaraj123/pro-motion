# Easing, Interpolation, Stagger & Rhythm

> "Rhythm is the invisible music of silent motion."

---

## 1. Easing & Interpolation
- **Explanation**: Mapping normalized time `t ∈ [0, 1]` through non-linear curves (`cubic-bezier`, `spring`) to control acceleration and deceleration.
- **Why it matters**: Easing defines the emotional temperature of motion—snappy curves feel technical and precise; soft curves feel calm and editorial.
- **Practical use cases**: Every `interpolate()` call for position, scale, opacity, rotation, or camera zoom.
- **Examples**:
  - Technical HUD: `cubic-bezier(0.16, 1, 0.3, 1)` (fast snap, long crisp settle).
  - Editorial glide: `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Common mistakes**: Using `Easing.linear` for UI slides; forgetting `extrapolateLeft: 'clamp', extrapolateRight: 'clamp'` in `interpolate()`.
- **Quality criteria**: Zero unintended overshoot outside bounds; smooth deceleration into rest.
- **Implementation in pro-motion**: Import curves from `presets/easings.ts` and physics from `presets/springs.ts`.

## 2. Staggered Animation & Pacing Rhythm
- **Explanation**: Offsetting the start frame of sibling elements by a consistent delta (typically 2–6 frames) to create a readable wave.
- **Why it matters**: Prevents visual clutter and guides scanning from top-left to bottom-right (or center outward).
- **Practical use cases**: Bullet lists, card grids, bar chart columns, node pipelines.
- **Examples**: `delay = index * 4` frames across a 5-card `CardStack`.
- **Common mistakes**: Staggering too slowly (15+ frames per item on a 10-item list = 5 seconds wasted).
- **Quality criteria**: Total stagger cascade completes within 0.4–1.0s while remaining clearly sequential.
- **Implementation in pro-motion**: Use `TextStagger` or `index * staggerFrames` inside `<Sequence from={...}>`.

---

## References
- Remotion `interpolate()` & `Easing`: [https://www.remotion.dev/docs/interpolate](https://www.remotion.dev/docs/interpolate)
- Pro-Motion `presets/easings.ts`, `presets/springs.ts`
