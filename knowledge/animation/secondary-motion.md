# Secondary Motion, Follow-Through & Anticipation/Recovery

> "Nothing in nature stops all at once."

---

## 1. Follow-Through & Overlapping Action
- **Explanation**: Primary mass stops first; flexible, attached, or lighter elements (hair, coat tails, antennae, UI sub-labels) overshoot slightly and settle 3–8 frames later.
- **Why it matters**: Separates organic, tactile motion from rigid PowerPoint-style slides.
- **When to use it**: Character hair/clothing, multi-layer cards, articulated rigs, 3D antenna/flags.
- **When not to use it**: Single solid shapes or ultra-crisp 1-frame brutalist cuts.
- **Practical examples**: When a character lands from a jump, torso hits at frame 20, knees compress at 21–23, hair/scarf whips down at 22–26.
- **Implementation in Remotion**: Drive secondary SVG layers or child React nodes with a delayed `spring({ frame: frame - 4, config: { stiffness: 120, damping: 14 } })`.
- **Common mistakes**: Secondary motion oscillating forever or moving faster than the primary body.
- **Quality-check criteria**: Secondary parts lag behind acceleration and overshoot deceleration cleanly.

## 2. Anticipation & Recovery
- **Explanation**: *Anticipation* prepares the action (coil); *Recovery* absorbs the recoil after the action (settle back into neutral).
- **Why it matters**: Without recovery, high-energy moves end in an unnatural brick-wall freeze.
- **When to use it**: Punches, dashes, heavy slams, dramatic text slams.
- **When not to use it**: Continuous loops or gentle ambient fades.
- **Practical examples**: A headline slams in from scale `1.4 -> 0.96` (impact) -> `1.0` (recovery over 6 frames).
- **Implementation in Remotion**: Use underdamped `spring()` or explicit 3-keyframe `interpolate()` with a slight overshoot before settle.
- **Common mistakes**: Skipping recovery so an impact freezes abruptly.
- **Quality-check criteria**: Every energetic action has both a wind-up and a cushioned settle.

---

## References
- Thomas, F., & Johnston, O. (1981). *The Illusion of Life*.
- Pro-Motion `presets/springs.ts`
