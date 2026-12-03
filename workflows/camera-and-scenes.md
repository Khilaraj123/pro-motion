# Camera Direction, Scene Continuity & Hybrid 2D/3D Workflow

## 1. Intent-Based Camera Direction (`<CameraDirector>`)
Describe camera shots by cinematic intent (`establishing`, `wide`, `medium`, `close-up`, `extreme-close-up`, `over-the-shoulder`, `tracking`, `orbit`, `reveal`, `push-in`, `pull-back`, `top-down`):
```tsx
<CameraDirector
  shots={[
    { startFrame: 0, endFrame: 80, preset: 'wide', target: [960, 740] },
    { startFrame: 81, endFrame: 170, preset: 'push-in', target: [960, 620] },
    { startFrame: 171, endFrame: 235, preset: 'extreme-close-up', target: [960, 560] },
  ]}
>
  {children}
</CameraDirector>
```

---

## 2. Multi-Scene Continuity (`<SceneDirector>` & `<SceneTransition>`)
Coordinate multi-scene stories with seekable transitions (`cut`, `fade`, `cross-dissolve`, `wipe`, `zoom`, `match-cut`, `camera-driven`, `object-driven`, `morph`, `parallax`, `2d-to-3d`, `3d-to-2d`) while preserving character pose, carried props (`<AnimatedProp>`), and framing across cuts.

---

## 3. 2D Characters Inside 3D Worlds (`<HybridScene>` & `<CharacterIn3DWorld>`)
Combine `ThreeCanvas` 3D environments with articulated 2D characters:
- `strategy="overlay"`: Uses `projectWorldToScreen()` to lock the full articulated 2D `CharacterRig` (all joints, facial expressions, and lip-sync) to 3D world coordinates, perspective scale, and ground shadow.
- `strategy="billboard"` / `"svg-plane"`: Places a camera-facing 3D proxy plane inside the WebGL scene graph.
