# Workflow: Autonomous Visual QA Feedback Loop

> [!IMPORTANT]
> **Core Principle**: Never claim an illustration, character, or vector asset is visually excellent on code inspection alone. Visual QA requires rendering the vector file to a bitmap and inspecting the rendered image using vision tools.

---

## 1. The Closed-Loop Feedback Architecture

```
┌──────────────────┐       ┌────────────────────┐       ┌────────────────────┐
│  1. Generate /   │ ────> │  2. Render Raster  │ ────> │  3. Vision Model   │
│     Update SVG   │       │     PNG Preview    │       │     Inspection     │
└──────────────────┘       └────────────────────┘       └─────────┬──────────┘
         ▲                                                        │
         │             ┌────────────────────┐                     ▼
         └──────────── │  5. Targeted       │ <──── ┌────────────────────┐
                       │     Fix Script     │       │  4. 8-Category     │
                       └────────────────────┘       │     Defect Audit   │
                                                    └────────────────────┘
```

1. **Render Preview**: Call `scripts/render_preview.py` to produce a high-resolution PNG preview ($1024 \times 1024$) on both dark (`#10141b`) and light (`#FFFFFF`) backgrounds.
2. **Vision Inspection**: Call `read_file` on the exported preview PNG.
3. **Audit the 8 Universal QA Categories**: Systematically check each category for defects.
4. **Targeted Fix**: Formulate exact coordinate, path, or shader corrections. Re-render and inspect until all gates pass.

---

## 2. The 8 Universal QA Categories

Unlike character-only critique loops, Universal SVG Studio enforces 8 domain-agnostic quality gates:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   THE 8 UNIVERSAL QA QUALITY GATES                     │
├───────────────────┬────────────────────────────────────────────────────┤
│ Category          │ Inspection Checkpoints & Defect Criteria           │
├───────────────────┼────────────────────────────────────────────────────┤
│ 1. Structural     │ No broken shapes, missing defs, or XML parse errors│
├───────────────────┼────────────────────────────────────────────────────┤
│ 2. Geometric      │ No unwanted path intersections, pinching, or       │
│                   │ awkward gaps; concentric caps conceal joints       │
├───────────────────┼────────────────────────────────────────────────────┤
│ 3. Visual         │ Iconic silhouette readability; balanced negative   │
│                   │ space; clear focal point; intentional proportions  │
├───────────────────┼────────────────────────────────────────────────────┤
│ 4. Styling        │ Consistent stroke weights; directional key lighting│
│                   │ (45° top-right); multi-tier bloom on glowing cores │
├───────────────────┼────────────────────────────────────────────────────┤
│ 5. Typography     │ Crisp text rendering; zero horizontal overflow;    │
│                   │ correct baseline alignment and letter spacing      │
├───────────────────┼────────────────────────────────────────────────────┤
│ 6. Portability    │ Self-contained assets; zero external dependencies; │
│                   │ consistent rendering across dark & light backdrops │
├───────────────────┼────────────────────────────────────────────────────┤
│ 7. Accessibility  │ WCAG AA contrast (>= 4.5:1 text, >= 3:1 shapes);   │
│                   │ multi-modal encoding; valid <title> and <desc>     │
├───────────────────┼────────────────────────────────────────────────────┤
│ 8. Delivery       │ Master SVG, high-res previews, and companion       │
│                   │ manifest.json / rig.json metadata are complete     │
└───────────────────┴────────────────────────────────────────────────────┘
```

---

## 3. Targeted Remediation Tactics

### A. Defect: Bulbous Protrusions at Articulated Joints
- **Cause**: Overlap cap radius $R$ is larger than the limb's sleeve contour, or cap center does not match the rotation axis.
- **Remediation**: Reduce cap radius $R$ by $3\text{--}5\text{px}$ or translate cap center $(cx, cy)$ inward so it sits strictly within the limb boundary in default bind pose.

### B. Defect: Floating Limb or Detached Weapon Grip
- **Cause**: Forearm terminal coordinates do not coincide with weapon hilt pivot.
- **Remediation**: Query weapon grip pivot $(X, Y)$ and snap the wrist / palm path coordinates directly over the grip center, drawing fingers overlapping the hilt.

### C. Defect: Inverted or Disjointed Lighting
- **Cause**: Rim stroke applied to a bottom-left shadow edge while key light is top-right.
- **Remediation**: Audit all `stroke="url(#grad-electric-rim)"` paths; move rim highlights exclusively to top and right-facing edges.
