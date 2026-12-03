# 3D Modeling, Topology & Asset Pipelines

> "Clean geometry and appropriate polygon budgets keep WebGL renders deterministic and fast."

---

## 1. Modeling, Topology & Procedural vs. GLB Assets
- **Topology**: Even quad/tri distribution, clean edge bevels (catching specular highlights!), and manifold meshes without flipped normals.
- **Asset Routing**:
  - Use **Procedural Three.js** (`runtime/three/geometry/SpecializedGeometry.tsx`) for geometric primitives, planets, server racks, CPUs, and abstract forms.
  - Use **Verified GLB Models** (`assets/3d/manifest.json`, validated by `node scripts/validate-models.js`) for organic/hero props (`damaged-helmet.glb`, `apollo-lunar-module.glb`, `cesium-man.glb`).
  - Use **Blender Bridge** (`scripts/check-blender.js`, `workflows/blender-workflow.md`) when custom hard-surface or sculpted meshes are required and Blender is installed.
- **Common mistakes**: Unbeveled 90° box edges (look CG-flat); importing 50MB unoptimized meshes into WebGL without decimation.
- **Quality criteria**: Models auto-center cleanly, maintain consistent scale, and render without z-fighting or backface culling artifacts.

---

## References
- Pro-Motion `docs/3d-architecture.md`, `docs/model-library.md`
- Three.js Documentation: [https://threejs.org/docs/](https://threejs.org/docs/)
