# 3D Animation, Particles, 2D/3D Compositing & Optimization

> "Combine 3D depth with 2D precision—and keep every frame deterministic."

---

## 1. Animation Curves, Rigging, Particles & Simulations
- **Deterministic Rule**: Drive all 3D object transforms, morphs, skeletal animations, and `ParticleField3D` positions directly from `useCurrentFrame()` (e.g., `t = frame / fps`). Never use `Math.random()` inside render loops—use seeded deterministic hashes.
- **2D/3D Compositing**: Layer crisp 2D SVG/DOM annotations, characters, or HUDs over `<ThreeCanvas>` using `HybridScene`, `CharacterIn3DWorld`, `ThreeDWithText`, and `ThreeDWithAnnotations`.
- **Rendering Optimization**: Reuse geometries/materials (`useMemo`), limit shadow-map resolution to `1024–2048`, avoid heavy post-processing bloom passes in `fast` profile, and adapt particle counts to hardware constraints.

---

## References
- Pro-Motion `runtime/hybrid/`, `workflows/performance-optimization.md`, `workflows/3d-rendering.md`
- Remotion Three.js Best Practices: [https://www.remotion.dev/docs/three](https://www.remotion.dev/docs/three)
