# Production Standards, Validation & Delivery Specifications

A Level 4 production SVG asset satisfies rigorous technical criteria for cross-platform rendering, file size efficiency, architectural cleanliness, and delivery packaging.

---

## 1. The Level 4 Production Asset Matrix

Every SVG asset produced must pass this definitive production matrix before delivery:

| Production Category | Requirement | Validation Rule |
| :--- | :--- | :--- |
| **XML Integrity** | Well-formed XML | No unclosed tags, escaped ampersands (`&amp;`), valid namespace declarations. |
| **Viewport & Bounds** | Exact `viewBox` | `viewBox="minX minY W H"` matching design coordinates; no unintended element clipping. |
| **ID Cleanliness** | Unique, semantic IDs | Every ID is unique, kebab-cased, and prefixed (`layer-*`, `grad-*`, `filter-*`, `path-*`). |
| **Reference Integrity**| Valid `url(#id)` | Every gradient, filter, clipPath, and mask reference exists in `<defs>`. Zero broken URLs. |
| **Markup Optimization**| Zero dead markup | No empty `<g></g>` groups, no unused `<filter>` or `<linearGradient>` tags. |
| **Coordinate Precision**| $\le 2$ decimal places | All coordinates rounded to maximum 2 decimals (e.g. `124.5` not `124.50284719284`). |
| **Portability** | Standalone self-contained | No external font URLs, no external image links, no `<script>` tags, no active handlers. |
| **Vector Purity** | 100% Vector Geometry | Zero base64 raster images embedded in place of actual vector shapes. |
| **Accessibility** | Semantic accessibility | Declares `role="img"`, `<title>`, and `<desc>` with WCAG AA compliant contrast. |
| **Raster Previews** | Visual evidence | High-resolution PNG preview rendered and visually inspected using vision models. |
| **Metadata Companion** | Structured Manifest | Includes `manifest.json` conforming to `schemas/svg-manifest.schema.json`. |

---

## 2. Standardized Delivery Directory Layout

When delivering complete multi-view assets, game characters, or component suites:

```
asset_package/
├── source/
│   ├── <asset_id>_master.svg        # Master editable vector source
│   ├── <asset_id>_front.svg         # Front view (if multi-view)
│   └── <asset_id>_side.svg          # Side profile view (if multi-view)
├── exports/
│   ├── <asset_id>_master.png        # High-res preview (dark background)
│   ├── <asset_id>_light.png         # High-res preview (light background)
│   └── <asset_id>_optimized.svg    # Production minified SVG (no editor metadata)
├── metadata/
│   ├── manifest.json                # Conforms to schemas/svg-manifest.schema.json
│   └── rig.json                     # Skeletal hierarchy & pivots (if game/animation asset)
└── reports/
    └── validation_report.json       # Output from automated validation scripts
```

---

## 3. Game Engine Rigging Metadata (`rig.json`)

When an asset is authored for 2D cutout skeletal animation (in Spine, Rigby2D, Defold, Godot, or Unity), deliver companion skeletal metadata:

```json
{
  "character": "Gurkha Arashi",
  "version": "2.0.0",
  "viewBox": { "width": 1024, "height": 1024 },
  "skeletal_hierarchy": {
    "root": {
      "name": "bone_root",
      "front_pivot": [512, 934],
      "side_pivot": [500, 955],
      "children": {
        "pelvis": {
          "name": "bone_pelvis",
          "front_pivot": [512, 465],
          "side_pivot": [500, 445],
          "layer": "06_Kachhad_Skirt",
          "children": {
            "torso": {
              "name": "bone_torso",
              "front_pivot": [512, 380],
              "side_pivot": [500, 430],
              "layer": "05_Torso",
              "rotation_limits": [-25, 25],
              "children": {
                "neck_head": {
                  "name": "bone_head",
                  "front_pivot": [512, 235],
                  "side_pivot": [500, 235],
                  "layer": "08_Head"
                },
                "shoulder_r": {
                  "name": "bone_arm_r_upper",
                  "front_pivot": [530, 245],
                  "side_pivot": [520, 250],
                  "layer": "10_Near_Arm_Right"
                }
              }
            }
          }
        }
      }
    }
  }
}
```

---

## 4. Performance & File Size Optimization

1. **Path Merging**: Where multiple paths share identical fills and strokes and do not need independent animation, combine them into a single compound path.
2. **Def Duplication**: Avoid defining the same linear gradient multiple times under different names. Reuse gradients across all layers.
3. **Decimal Truncation**: Truncating floating-point coordinates from 8 decimals down to 1 or 2 decimals reduces file size by 30%–50% without visible degradation:
   $$\text{Length}(\text{"512.18374921"}) = 12 \text{ bytes} \quad \longrightarrow \quad \text{Length}(\text{"512.2"}) = 5 \text{ bytes}$$
