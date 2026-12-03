# Quality Assurance, Render Inspection & Production Profiles

> "Inspect rendered frames and playback—never rely solely on TypeScript compilation or code inspection."

---

## 1. Production Quality Profiles (`fast`, `standard`, `premium`)
| Dimension | Fast | Standard | Premium |
| :--- | :--- | :--- | :--- |
| **Animation** | Simpler entrances, reusable templates | Thoughtful principles (easing, stagger, overlap) | Character acting, breakdowns, smear/impact frames |
| **Camera** | Static or basic 2D pan/zoom | Motivated `CameraDirector` shot presets | Multi-axis 2D/3D rigs, rack focus, match cuts |
| **2D/3D Integration** | Pure 2D or basic 3D primitives | Hybrid overlays & `LightingRig` | Advanced 2D/3D compositing, custom shaders/GLB |
| **Sound Design** | Optional single music bed | Synced primary SFX + ducked music | Layered SFX (sub/mid/air), foley, ambience, VO mix |
| **QA & Previews** | Fast preview stills + `tsc` | Frame-by-frame keyframe check + playback | Multiple visual refinement passes + full critique |

## 2. Adapting to Hardware & Render Constraints
- Detect GPU/CPU/Blender availability (`node scripts/check-blender.js`).
- If hardware is constrained, downscale preview renders (`--scale=0.5`), use procedural Three.js fallbacks instead of heavy Blender bakes, and reduce `ParticleField3D` counts while preserving essential visual hierarchy and readability.

---

## References
- Pro-Motion `runtime/creative/productionProfiles.ts`
- Pro-Motion `workflows/quality-assurance.md`
