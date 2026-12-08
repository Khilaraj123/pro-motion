# 3D Modeling, Topology & Asset Pipelines

> "Clean geometry and appropriate polygon budgets keep WebGL renders deterministic and fast."

---

## 1. Modeling, Topology & Procedural vs. GLB Assets
- **Topology**: Even quad/tri distribution, clean edge bevels (catching specular highlights!), and manifold meshes without flipped normals.
- **Asset Routing**:
  - Use **Sculta (`/sculta`)** (`workflows/sculta-3d-modeling.md`) as the primary generator when custom watertight 3D or 2.5D assets are needed (mechanical parts, gears, enclosures, pipes, lofts, extruded 2.5D shapes, `text3d`, multi-part `.glb` assemblies with PBR materials).
  - Use **Procedural Three.js** (`runtime/three/geometry/SpecializedGeometry.tsx`) for simple geometric primitives, planets, instanced particle fields, and frame-driven morphs.
  - Use **Verified GLB Models** (`assets/3d/manifest.json`, validated by `node scripts/validate-models.js`) for pre-existing hero props (`damaged-helmet.glb`, `apollo-lunar-module.glb`, `cesium-man.glb`).
  - Use **Blender Bridge** (`scripts/check-blender.js`, `workflows/blender-workflow.md`) only when organic sculpting or complex skeletal rigging is required and Blender is installed.
- **Common mistakes**: Unbeveled 90° box edges (look CG-flat); importing 50MB unoptimized meshes into WebGL without decimation.
- **Quality criteria**: Models auto-center cleanly, maintain consistent scale, and render without z-fighting or backface culling artifacts.

---

## References
- Pro-Motion `docs/3d-architecture.md`, `docs/model-library.md`
- Three.js Documentation: [https://threejs.org/docs/](https://threejs.org/docs/)
