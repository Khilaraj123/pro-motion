# Workflow: Sculta 3D & 2.5D Asset Generation (`/sculta`)

> "Use `/sculta` whenever a 3D or 2.5D scene/video needs custom watertight 3D models—from mechanical gears and enclosures to stylized props, extruded 2.5D vector geometry, and architectural assemblies."

---

## 1. Asset Routing Decision Matrix (3D & 2.5D)

Choose the right 3D asset source before writing scene code:

| Need | Best Tool | Why |
| :--- | :--- | :--- |
| **Existing Hero/Mascot Model** | Curated GLB Library (`assets/3d/manifest.json`) | Pre-verified CC0/CC-BY models (`damaged-helmet.glb`, `cesium-man.glb`, `fox.glb`). |
| **Custom Hard-Surface, Mechanical, Stylized Prop, or 2.5D Extrusion** | **Sculta (`/sculta`)** | Pure-Rust headless CAD/polyhedral engine (~5–17 ms). Generates strict watertight (`WT=ok NM=0`) `.glb` with PBR materials, transmission, emissives, and 4-view `.png` previews. |
| **Simple Abstract Primitives / 10k Particles** | Procedural Three.js (`SpecializedGeometry.tsx`) | Zero external files, frame-driven `InstancedMesh` or `MorphingObject3D`. |
| **Organic Sculpting / Complex Rigging** | Blender (`workflows/blender-workflow.md`) | Only when Blender is installed and organic character sculpting is required. |

---

## 2. When to Use Sculta in Pro-Motion
Use `/sculta` for:
- **3D Scenes & Product Showcases**: Custom hardware enclosures, gears, bolts, brackets, pipes, lofts, lenses, pedestals, and multi-part assemblies (`scene: true` / `--scene`).
- **2.5D Scenes & Isometric Motion**: Extruded 2D polygons (`extrude2d`), 3D vector typography (`text3d`), beveled isometric UI tiles, layered architectural blocks, and stylized low-poly props rendered with `isometric3D` or `HybridScene`.
- **Technical Explainers**: Exploded mechanical assemblies where each named part in Sculta exports with intact PBR materials into a single `.glb` or separate `.glb` parts.

---

## 3. Sculta -> Pro-Motion Pipeline

### Step 1: Model & Preview with Sculta
Use the **Sculta MCP** (`eval` + `export` with `scene: true`) or **Sculta CLI** (`sculta` or `npx -y sculta-3d`):
```bash
npx -y sculta-3d eval --strict --scene \
  --out assets/3d/models/custom/my-prop.glb \
  --render out/my-prop-preview.png <<'EOF'
base = box(2.4, 1.6, 0.3, z0=0)
  | bevel(vertical, 0.15, segs=3)
  | mat("slate", color=(0.12, 0.16, 0.24), metallic=0.2, roughness=0.55)
core = cyl(0.45, 0.4, segs=32, z0=0.3)
  | mat("cyan_glow", color=(0.0, 0.82, 1.0), emissive=(0.0, 0.82, 1.0), emissive_strength=1.5)
EOF
```

### Step 2: Verify Watertightness & Visual Preview
1. Confirm `WT=ok NM=0` from Sculta's `eval` output (never ship a non-manifold mesh).
2. Inspect `out/my-prop-preview.png` (4-view studio render) to verify proportions, bevels, and PBR colors.
3. Validate the binary `.glb` header:
   ```bash
   node scripts/validate-models.js
   ```

### Step 3: Load in Remotion (`<GLBModel>` / `HybridScene`)
Load the generated `.glb` in `runtime/three` or `runtime/hybrid`:
```tsx
import { staticFile } from 'remotion';
import { GLBModel, StudioEnvironment, OrbitCamera } from '../runtime/three';

// Inside <ThreeCanvas>:
<StudioEnvironment />
<OrbitCamera radius={5} speed={0.5} />
<GLBModel url={staticFile('assets/3d/models/custom/my-prop.glb')} scale={1} />
```
- **2.5D Scenes**: Pair `<GLBModel>` with `isometric3D` camera presets (`presets/3d/presets.ts`) or overlay crisp 2D typography/callouts using `ThreeDWithAnnotations` / `HybridScene` (`runtime/hybrid/`).
- **Coordinate Note**: Sculta uses Z-up meters; glTF `.glb` export automatically converts to Three.js Y-up meters.

---

## 4. Reference
- Full Sculta language & recipe reference: `/sculta` (`C:\Users\user\.gemini\config\skills\sculta\SKILL.md`)
- `knowledge/three-dimensional-design/modeling.md`
