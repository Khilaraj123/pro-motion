# 3D Camera Optics, Perspective & Depth

> "FOV and camera distance control how monumental or intimate a 3D object feels."

---

## 1. Camera Optics & Perspective
- **Field of View (FOV)**:
  - `24°–35°` (Telephoto): Clean product hero shots (`cinematicProduct`), minimal perspective distortion, flattering proportions.
  - `45°–55°` (Normal): Balanced architectural and character scenes (`CharacterIn3DCityDemo`).
  - `65°–80°` (Wide): Dramatic space scale, fast fly-throughs, exaggerated speed.
- **Clip Planes & Depth**: Keep `near` >= `0.1` and `far` <= `1000` (avoid `0.0001` to `100000`, which causes depth-buffer z-fighting).
- **Deterministic Camera Motion**: All camera positions/targets MUST be pure functions of `useCurrentFrame()`—never `useFrame((state, delta) => ...)` mutable accumulators!
- **Implementation in pro-motion**: Use `CameraController3D`, `OrbitCamera`, `CameraZoom`, `CameraPan`, `CinematicCamera` (`runtime/three/cameras/CameraSystems.tsx`).

---

## References
- Pro-Motion `workflows/3d-animation.md`
- Pro-Motion `runtime/three/cameras/CameraSystems.tsx`
