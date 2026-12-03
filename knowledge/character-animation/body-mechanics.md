# Body Mechanics: Walks, Runs, Jumps & Gestures

> "Weight shift is the foundation of believable locomotion."

---

## 1. Walk & Run Cycles
- **Explanation**: A walk cycle has 4 key phases per step: **Contact** (heel strike, widest stride), **Down** (lowest hip, weight absorption), **Passing** (planted leg straight, swinging leg passes), **Up/High Point** (highest hip, push-off). A run adds an **airborne/flight** phase where both feet leave the ground.
- **Why it matters**: Without hip bob (Down/Up) and counter-rotation (arms swing opposite to legs), characters look like they are floating or moonwalking.
- **Practical use cases**: `CartoonParkDemo`, `ParallaxCityWalkDemo`, `CharacterIn3DCityDemo`.
- **Examples**: 24-frame walk cycle (12 frames per step) at 30fps; 16-frame run cycle (8 frames per step).
- **Common mistakes**: Foot sliding on the ground plane (horizontal world translation speed not matching stride length / cycle duration).
- **Quality criteria**: Planted foot stays locked to ground world coordinates during contact-to-push-off; arms and torso counter-rotate naturally.
- **Implementation in pro-motion**: Use `CharacterAction` (`walk`, `run`) paired with `CharacterPath` velocity calibrated to stride length.

## 2. Jumps, Falls & Gestures
- **Explanation**:
  - **Jump**: Anticipation crouch -> explosive extension (stretch) -> parabolic arc (hang time at apex) -> landing squash -> recovery.
  - **Gestures** (`wave`, `point`, `nod`, `think`): Lead with shoulder/elbow before wrist/hand; settle with overlapping follow-through.
- **Why it matters**: Parabolic hang time and landing squash sell gravity.
- **Practical use cases**: Platform hops, celebratory jumps, explainer host pointing at charts.
- **Examples**: `jump` action with 4-frame crouch, 14-frame arc, 3-frame squash on land.
- **Common mistakes**: Linear triangle-wave jump height (no hang time at apex).
- **Quality criteria**: Gravity curve `y(t)` flattens at apex and accelerates downward.
- **Implementation in pro-motion**: Use `actions.ts` presets (`jump`, `fall`, `wave`, `point`, `nod`, `shakeHead`, `sit`, `stand`).

---

## References
- Williams, R. (2001). *The Animator's Survival Kit* (Walks & Runs).
- Pro-Motion `runtime/character/actions.ts`
