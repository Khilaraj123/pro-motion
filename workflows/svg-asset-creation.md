# Workflow: SVG Asset Creation (`universal-svg-skill`)

> **Mandatory Rule**: Whenever the user asks to create SVG assets—or whenever `pro-motion` needs custom SVG characters, illustrations, diagrams, icons, logos, or layered animation graphics—always read and follow [`universal-svg-skill/SKILL.md`](../universal-svg-skill/SKILL.md).

---

## 1. SVG Asset Routing Matrix

| Asset Type | `universal-svg-skill` Specialization | Pro-Motion Integration Target |
| :--- | :--- | :--- |
| **Animatable Characters & Mascots** | [`specializations/character-design.md`](../universal-svg-skill/specializations/character-design.md) & [`animation-assets.md`](../universal-svg-skill/specializations/animation-assets.md) | `node scripts/import-svg-character.js <input.svg> <name>` -> `SVGCharacterImporter` |
| **Custom Explainer Illustrations** | [`specializations/illustration.md`](../universal-svg-skill/specializations/illustration.md) | `assets/illustrations/` -> `VectorScene` / `DrawSVG` (after Phase 2 User Approval) |
| **Diagrams & Infographics** | [`specializations/diagrams-and-infographics.md`](../universal-svg-skill/specializations/diagrams-and-infographics.md) | `assets/illustrations/` -> `NodeReveal` / `LineConnector` |
| **Icons, Logos & UI Graphics** | [`specializations/icons-and-logos.md`](../universal-svg-skill/specializations/icons-and-logos.md) & [`ui-graphics.md`](../universal-svg-skill/specializations/ui-graphics.md) | `assets/icons/` / `assets/logos/` |

---

## 2. Production & Validation Pipeline

1. **Brief & Style**: Align with your active `CreativeProfile` (`runtime/creative/creativeProfiles.ts`) and `universal-svg-skill/schemas/design-brief.schema.json`.
2. **Author Clean Vector Geometry**:
   - No embedded base64 raster bitmaps (`<image href="data:image/png;base64,..."/>`).
   - Round coordinates to $\le 2$ decimal places; use semantic kebab-case IDs (`layer-`, `grad-`, `path-`).
   - For rigged characters, include named `<g>` parts (`head`, `torso`, `leftUpperArm`, etc.) and pivot anchors (`data-pivot-x`, `data-pivot-y`).
3. **Validate with `universal-svg-skill` Scripts**:
   ```bash
   python universal-svg-skill/scripts/validate_svg.py <asset.svg>
   python universal-svg-skill/scripts/check_ids.py <asset.svg>
   python universal-svg-skill/scripts/check_references.py <asset.svg>
   python universal-svg-skill/scripts/inspect_bounds.py <asset.svg>
   python universal-svg-skill/scripts/render_preview.py <asset.svg> --out <preview.png>
   ```
4. **Validate Project Assets**:
   ```bash
   node scripts/validate-assets.js
   ```
5. **Visual Inspection**: Always inspect the rendered PNG preview (or Remotion preview still) before animating.
