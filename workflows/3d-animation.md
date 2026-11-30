# 3D Animation & Deterministic Motion Workflow

## 1. Golden Rule of 3D Animation in Remotion
> **NEVER use unconstrained real-time loops like `requestAnimationFrame` or mutable delta-time accumulators.**
> All 3D transformations, rotations, camera motions, and material animations MUST be pure functions of `useCurrentFrame()`.

Deterministic animation ensures:
1. Frame-perfect headless renders (`npx remotion render`).
2. Exact scrubbing in Remotion Player.
3. Flawless audio-visual synchronization without jitter.

---

## 2. Core Mathematical Formulations

### Continuous Linear Rotation
```tsx
const frame = useCurrentFrame();
const rotY = frame * speed; // e.g., 0.015 rad/frame
<group rotation={[0, rotY, 0]}>...</group>
```

### Sinusoidal Oscillation (Floating / Levitation)
```tsx
const frame = useCurrentFrame();
const y = Math.sin(frame * frequency) * amplitude;
<group position={[x, y, z]}>...</group>
```

### Keyframe Interpolation with Clamping
```tsx
import { interpolate } from 'remotion';

const frame = useCurrentFrame();
const cameraZ = interpolate(frame, [0, 90, 240, 300], [8.0, 5.5, 5.5, 7.5], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: (t) => t * (2 - t), // Quad ease out
});
```

### Physics-Based Spring Transitions
```tsx
import { spring, useVideoConfig } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const explosionProgress = spring({
  frame: frame - 45, // starts at frame 45
  fps,
  config: { damping: 14, stiffness: 100, mass: 1 },
});
```

---

## 3. Camera Choreography Patterns

### A. Orbiting Camera
```tsx
const angle = interpolate(frame, [0, 300], [0, Math.PI]);
const radius = 6.0;
const camX = radius * Math.cos(angle);
const camZ = radius * Math.sin(angle);

<CinematicCamera basePos={[camX, 1.5, camZ]} lookAt={[0, 0, 0]} />
```

### B. Zoom-Push Through Layered Scene
```tsx
const camZ = interpolate(frame, [0, 180], [12, 3], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

### C. Procedural Micro-Jitter (Cinematic Handheld Feel)
```tsx
const shakeX = (Math.sin(frame * 0.4) + Math.cos(frame * 0.7)) * 0.015;
const shakeY = (Math.cos(frame * 0.5) + Math.sin(frame * 0.8)) * 0.015;
```
