# Timing, Spacing, Ease Curves & Weight

> "Timing is *when* an action happens (frame count). Spacing is *where* the object is on each frame (distribution)."

---

## 1. Timing Charts & Spacing Charts
- **Explanation**: A timing chart marks keyframe numbers on a timeline; a spacing chart shows the spatial distance an object travels between consecutive frames.
- **Why it matters**: Two animations with identical 20-frame timing feel completely different depending on spacing (linear vs. ease-out vs. ease-in-out).
- **When to use it**: Planning any character gesture, UI transition, or camera move before writing `interpolate()`.
- **When not to use it**: Static holds.
- **Practical examples**:
  - *Ease-out* (fast start, slow settle): `[0, 45, 75, 90, 96, 99, 100]` — crisp UI entrance.
  - *Ease-in* (slow start, fast exit): `[0, 1, 4, 10, 25, 55, 100]` — object accelerating off-screen.
- **Implementation in Remotion**: Map spacing directly via `Easing.bezier(...)` or `spring()` presets in `presets/easings.ts` and `presets/springs.ts`.
- **Common mistakes**: Confusing slow timing with slow spacing; using identical linear spacing for all elements.
- **Quality-check criteria**: Scrubbing frame-by-frame shows progressive compression of distance near holds and expansion during peak velocity.

## 2. Weight & Momentum
- **Explanation**: Perceived mass is communicated through acceleration inertia (slow to start), deceleration resistance (slow to stop or heavy impact), and minimal bounce for heavy objects.
- **Why it matters**: Without weight, a giant 3D server rack feels like a hollow cardboard box.
- **When to use it**: Whenever objects of different sizes or materials share a scene.
- **When not to use it**: Abstract weightless HUD telemetry where instant response is desired.
- **Practical examples**:
  - *Light (0.2–0.5 mass)*: Notification dot, cursor, spark.
  - *Medium (0.8–1.2 mass)*: Content card, character torso.
  - *Heavy (2.0–5.0 mass)*: Monolithic 3D block, camera dolly, heavy door.
- **Implementation in Remotion**: Use `spring({ fps, frame, config: { mass, stiffness, damping } })` calibrated to object scale.
- **Common mistakes**: High bounce (`damping: 8`) on heavy industrial machinery.
- **Quality-check criteria**: Heavy elements resist sudden starts and settle with zero or minimal bounce; light elements snap quickly.

## 3. Animation Cycles
- **Explanation**: Seamless, looping motion (walk, run, idle breath, orbit, spinner) where the last frame flows back into the first frame without a visible seam.
- **Why it matters**: Enables continuous background motion and character locomotion across variable durations.
- **When to use it**: Walk/run cycles, idle breathing, rotating 3D planets, ambient floating particles.
- **When not to use it**: One-off narrative reactions or dramatic impacts.
- **Practical examples**: A 24-frame walk cycle at 30fps using `phase = (frame % cycleFrames) / cycleFrames * Math.PI * 2`.
- **Implementation in Remotion**: Drive cycles with periodic `Math.sin(phase)` / `Math.cos(phase)` functions of `useCurrentFrame()` so `f(0) === f(cycleFrames)`.
- **Common mistakes**: Off-by-one frame duplicates causing a 1-frame hitch at the loop boundary.
- **Quality-check criteria**: Scrubbing across the loop seam shows zero velocity discontinuity.

---

## References
- Williams, R. (2001). *The Animator's Survival Kit* (Timing & Spacing chapters).
- Remotion `spring()` & `Easing`: [https://www.remotion.dev/docs/spring](https://www.remotion.dev/docs/spring)
