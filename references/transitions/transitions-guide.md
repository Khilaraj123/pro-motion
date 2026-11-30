# Transition Design Guide: Continuity, Energy, and Match Cuts

> "Bad transitions feel like random PowerPoint wipes. Great transitions preserve narrative momentum."

---

## 1. Principles of Transition Design

1. **Conservation of Motion**: If Scene 1 ends with motion traveling rightward, Scene 2 must enter with rightward velocity.
2. **Subject Continuity**: Carry a visual anchor (the "golden thread") across the boundary.
3. **Transition Timing**: Transitions in 30s-60s explainers should rarely exceed **10 to 18 frames** (0.33s - 0.6s at 30fps). Longer transitions drag pacing.

---

## 2. Transition Taxonomy in Remotion

### 1. The Match Cut (Highest Production Value)
- **Concept**: An element in Scene A transforms into an identical shape in Scene B.
- **Example**: An incoming HTTP packet (small cyan pill) expands into the central ASP.NET Core middleware pipeline container.
- **Implementation**: Interpolate width, height, and border-radius while keeping center coordinates locked.

### 2. The Camera Push / Infinite Zoom
- **Concept**: The camera dives directly into an aperture (e.g., inside a chip, inside a database cylinder).
- **Implementation**: `scale(1 -> 8)` on Scene A while fading out opacity, while Scene B scales from `0.2 -> 1.0` and fades in.

### 3. The Graphic Wipe / Shutter
- **Concept**: A branded geometric bar or series of vertical blinds slices across the frame.
- **Implementation**: Staggered `translateY(-100% -> 0% -> 100%)` across 3 to 5 column strips.

### 4. The Digital Glitch / Flash Cut
- **Concept**: A 2-frame RGB channel shift or black/white invert at the exact split point.
- **Implementation**: Remotion `Sequence` with 2-frame duration applying `filter: invert(1)` or CSS chromatic aberration.

---

## 3. Transition Code Snippet (Reusable Shutter)

```tsx
import { interpolate, useCurrentFrame } from 'remotion';

export const ShutterTransition: React.FC<{
  progress: number; // 0 to 1
  strips?: number;
}> = ({ progress, strips = 5 }) => {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', pointerEvents: 'none' }}>
      {Array.from({ length: strips }).map((_, i) => {
        const stripDelay = (i / strips) * 0.3;
        const stripProgress = Math.min(1, Math.max(0, (progress - stripDelay) / 0.7));
        const y = interpolate(stripProgress, [0, 0.5, 1], [-100, 0, 100]);
        return (
          <div
            key={i}
            style={{
              flex: 1,
              backgroundColor: '#0F172A',
              borderRight: '1px solid #1E293B',
              transform: `translateY(${y}%)`,
            }}
          />
        );
      })}
    </div>
  );
};
```
