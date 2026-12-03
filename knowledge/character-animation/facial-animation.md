# Facial Animation & Expression Design

> "The eyes lead the body; the eyebrows sell the thought."

---

## 1. Expression Design & Asymmetry
- **Explanation**: Crafting clear emotional states (`neutral`, `happy`, `sad`, `angry`, `surprised`, `focused`) using brow angle, eyelid aperture, pupil scale, and mouth curvature—favoring slight asymmetry for natural warmth.
- **Why it matters**: Symmetrical, static faces look like mannequins even when the body moves.
- **Practical use cases**: Character dialogue, reactions to UI events, emotional beats.
- **Examples**: Raising one brow slightly higher during a `think` or `surprised` beat; narrowing pupils slightly on shock.
- **Common mistakes**: Moving only the mouth while eyes and brows stay frozen.
- **Quality criteria**: Expression is readable at medium shot distance without zooming in.
- **Implementation in pro-motion**: Use `FacialAnimator` (`runtime/character/facial.ts`) with `ExpressionName` presets and smooth transition frames.

## 2. Deterministic Blinks & Eye Darts
- **Explanation**: Natural blinking every ~90–140 frames (3–4.5s at 30fps) lasting 4–6 frames (fast close 2 frames, 1 frame closed, 2–3 frames open), plus subtle eye darts before head turns.
- **Why it matters**: Keeps characters alive during holds without random jitter.
- **Practical use cases**: Any character on screen for more than 2 seconds.
- **Examples**: Placing a blink right on a head-turn breakdown frame to hide the snap and feel organic.
- **Common mistakes**: Rapid robotic blinking every 20 frames or using `Math.random()` (breaks Remotion determinism!).
- **Quality criteria**: Blinks are 100% deterministic from `useCurrentFrame()` and never distract from key dialogue beats.
- **Implementation in pro-motion**: `FacialAnimator` computes deterministic blink intervals and eye-target offsets from frame index.

---

## References
- Osipa, J. (2010). *Stop Staring: Facial Modeling and Animation Done Right*. Sybex.
- Pro-Motion `runtime/character/facial.ts`
