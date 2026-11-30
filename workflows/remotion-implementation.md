# Workflow 04: Remotion Implementation Architecture

> "Clean Remotion code treats time as a first-class mathematical coordinate."

---

## 1. Composition File Hierarchy

Structure your Remotion code cleanly into separated concerns:

```
src/
├── Root.tsx                      # Composition definitions (dimensions, fps, duration)
├── compositions/
│   └── HttpRequestExplainer.tsx   # Top-level timeline & sequence coordinator
├── scenes/
│   ├── Scene01_ClientHook.tsx
│   ├── Scene02_KestrelGateway.tsx
│   ├── Scene03_MiddlewarePipeline.tsx
│   ├── Scene04_EndpointExecution.tsx
│   └── Scene05_ReturnJourney.tsx
├── components/                   # Reusable UI & diagram elements
└── theme/
    └── tokens.ts                 # Colors, fonts, spacing, spring presets
```

---

## 2. Core Remotion Best Practices

### 1. Clamping Interpolations
Always provide `extrapolateLeft: 'clamp'` and `extrapolateRight: 'clamp'` to prevent values from blowing past targets:
```tsx
const opacity = interpolate(frame, [0, 15], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

### 2. Relative Frame Calculations in Sequences
Inside a `<Sequence from={120} durationInFrames={150}>`, calling `useCurrentFrame()` returns the **local relative frame** (starting from 0).
Never add the sequence offset manually inside the child component.

### 3. GPU Acceleration & Transform Isolation
- Always animate `transform` (`translateX`, `translateY`, `scale`, `rotate`) and `opacity`.
- Avoid animating `top`, `left`, `width`, or `margin` directly, which triggers CPU layout reflows and stuttering.
- Add `willChange: 'transform, opacity'` on high-frequency animated layers.

---

## 3. Spring Composition Pattern

```tsx
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SNAPPY } from '../theme/tokens';

export const NodeBadge: React.FC<{ label: string; delay?: number }> = ({ label, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <div
      style={{
        transform: `scale(${progress})`,
        opacity: progress,
      }}
    >
      {label}
    </div>
  );
};
```
