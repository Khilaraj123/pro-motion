# Workflow: Create Reusable Vector Component Library

This workflow defines the architecture, authoring process, parameterization, and cataloging of modular SVG components (weapons, headgear, garments, limbs, props, and UI widgets).

---

## 1. The 4 Principles of Modular Vector Components

Every component added to a production vector library must satisfy four technical criteria:

1. **Self-Contained Geometry**: The component can be translated, rotated, and scaled independently without breaking external dependencies.
2. **Standardized Anchor / Pivot**: The component defines an explicit $(0, 0)$ origin or connection pivot point (e.g., weapon hilt grip center, headgear neck collar midpoint).
3. **Parametric Styling (Design Tokens)**: Fill colors, strokes, and glow effects reference shared semantic CSS classes or gradient tokens rather than hardcoded random hex strings.
4. **Slot Compatibility**: The component maps directly to standard rigging slots (`slot-head`, `slot-torso`, `slot-weapon-right`, `slot-hip-skirt`).

---

## 2. Component Authoring Standards

### A. Local Coordinate Origin
Author each component centered around its attachment pivot $(0, 0)$:
- **Weapon (Kukri, Sword)**: Origin $(0, 0)$ placed at the center of the grip handle where the character's hand wraps around the hilt.
- **Headgear (Dhaka Topi, Helmet)**: Origin $(0, 0)$ placed at the base center of the skull/brow line where it sits on the head.
- **Chest Garment (Daura Vest)**: Origin $(0, 0)$ placed at the neck collar notch.

### B. Embedding in Master Assets
When instantiating the component inside a full illustration or character rig:
```xml
<!-- Placed via explicit transform translate to match skeletal bone pivot -->
<g id="component-kukri-blade-01"
   data-component-id="comp-kukri-v2"
   data-pivot-x="685"
   data-pivot-y="520"
   transform="translate(685, 520) rotate(-15)">
  
  <!-- Hilt Pommel & Grip -->
  <path id="kukri-pommel" d="M -8 18 L 8 18 L 6 32 L -6 32 Z" fill="#08070A" stroke="#351E1A" stroke-width="1.5" />
  <!-- Cho / Kauda Notch -->
  <path id="kukri-kauda" d="M -4 4 L 4 4 L 2 10 L -2 10 Z" fill="#000000" />
  <!-- Stepped Spine & Glowing Recurve Belly -->
  <path id="kukri-blade-body" d="M 0 0 C 20 -40, 80 -120, 160 -180 C 120 -100, 40 -20, 0 0 Z"
        fill="url(#grad-blade-energy)" stroke="#85A3FC" stroke-width="2" />
</g>
```

---

## 3. Component Catalog Metadata Schema

Every component in the library is accompanied by a metadata record conforming to `schemas/component.schema.json`:

```json
{
  "component_id": "comp_kukri_blade_v2",
  "name": "Legendary Glowing Kukri",
  "category": "weapon",
  "slot_compatibility": ["weapon_slot_r", "weapon_slot_l", "prop_back_sheath"],
  "anchor_pivot": { "x": 0.0, "y": 0.0 },
  "bounding_box": { "min_x": -15.0, "min_y": -220.0, "max_x": 180.0, "max_y": 35.0 },
  "parameters": [
    { "param_name": "blade_glow_color", "type": "color", "default_value": "#5CE1E6" },
    { "param_name": "spine_color", "type": "color", "default_value": "#000000" },
    { "param_name": "rim_highlight", "type": "color", "default_value": "#85A3FC" }
  ],
  "dependencies": {
    "required_defs": ["grad-blade-energy", "filter-cyan-glow"]
  }
}
```

---

## 4. Assembling Characters from the Library

When instantiating a new character or prop variation:
1. Load component JSON specifications.
2. Verify that all required `<defs>` (gradients, filters) are present in the target SVG master `<defs>`.
3. Wrap each component in a `<g>` positioned with `transform="translate(bone_x, bone_y)"`.
4. Ensure layering order conforms to the 15 standard rigging layers (`specializations/animation-assets.md`).
