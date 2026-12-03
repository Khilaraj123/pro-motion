# Squash & Stretch and Motion Exaggeration

> "Squash and stretch gives weight and elasticity; exaggeration makes the intent unmistakable."

---

## 1. Volume-Preserving Squash & Stretch
- **Explanation**: Stretching along the direction of travel during peak speed and squashing perpendicular to impact while keeping `scaleX * scaleY ≈ 1`.
- **Why it matters**: Communicates softness, speed, and physical collision.
- **When to use it**: Bouncing balls, jumping characters, playful UI badges, cartoon impacts.
- **When not to use it**: Hard mechanical/metallic hardware, serious financial charts, architectural CAD.
- **Practical examples**:
  - Peak fall velocity: `scaleX = 0.85, scaleY = 1.18`
  - Ground contact: `scaleX = 1.25, scaleY = 0.80`
  - Settle: `scaleX = 1.00, scaleY = 1.00`
- **Implementation in Remotion**:
  ```ts
  const scaleX = interpolate(impactProgress, [0, 0.5, 1], [1, 1.25, 1]);
  const scaleY = 1 / scaleX;
  ```
  Apply with `transformOrigin: '50% 100%'` for ground contacts.
- **Common mistakes**: Scaling without preserving volume (looks like shrinking/growing); wrong `transformOrigin` causing the object to float off the ground.
- **Quality-check criteria**: Contact point stays planted on the floor; volume reads as constant.

## 2. Motion Exaggeration & Smear Frames
- **Explanation**: Briefly elongating or duplicating geometry for 1–2 frames during extreme velocity (smear frame) to bridge large spatial gaps smoothly.
- **Why it matters**: Prevents strobing at 24/30fps during fast whips, punches, or dashes.
- **When to use it**: Fast cartoon/anime swings, rapid UI whip-transitions.
- **When not to use it**: Slow, contemplative camera moves or photorealistic 3D.
- **Practical examples**: Stretching a swinging arm or sliding card horizontally (`scaleX: 1.6, opacity: 0.7`) for 2 frames at peak velocity.
- **Implementation in Remotion**: Conditionally render a stretched SVG/CSS blur-streak for `frame >= peakStart && frame <= peakEnd` (1–2 frames).
- **Common mistakes**: Leaving a smear frame visible for 5+ frames (reads as a deformed shape instead of motion).
- **Quality-check criteria**: Unnoticeable as a static distortion at normal playback speed, yet makes fast motion feel silky.

---

## References
- Williams, R. (2001). *The Animator's Survival Kit*.
- Blair, P. (1994). *Cartoon Animation*. Walter Foster.
