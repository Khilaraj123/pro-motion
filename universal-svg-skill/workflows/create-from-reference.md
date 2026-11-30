# Workflow: Create SVG Asset from Reference Artwork

This workflow guides the process of analyzing, decomposing, and translating reference art (concept art, raster sketches, photos, or legacy vector files) into original, production-grade vector artwork.

---

## 1. Operating Rules for Reference Artwork

> [!IMPORTANT]
> **Strict Anti-Cheating Rule**: Never embed the raster reference file inside the SVG tag using `<image href="data:image/png;base64,...">` and label it an SVG asset! Deliverables must consist of 100% genuine, mathematically defined vector geometry.

1. **Interpret, Do Not Auto-Trace blindly**: Naive automatic bitmap tracers produce bloated, messy paths with millions of chaotic anchor points and zero architectural hierarchy.
2. **Deconstruct to Essential Pillars**: Extract the core visual identity (silhouette, proportions, color palette, cultural motifs, lighting physics) and reconstruct with intentional geometric precision.
3. **Multi-View Coherence**: When creating alternate views (e.g. Side profile from a Front reference), preserve exact landmark heights, color tokens, and signature accessories.

---

## 2. Deconstruction Protocol

```
┌────────────────────────────────────────────────────────┐
│             REFERENCE DECONSTRUCTION MATRIX            │
├───────────────────┬────────────────────────────────────┤
│ Pillar            │ Analysis Questions & Extraction    │
├───────────────────┼────────────────────────────────────┤
│ 1. Silhouette     │ What is the iconic outer contour?  │
│                   │ Is it bulky, agile, angular, soft? │
├───────────────────┼────────────────────────────────────┤
│ 2. Proportions    │ Landmark ratios (Head:Body ratio,  │
│                   │ shoulder width, ground plane)      │
├───────────────────┼────────────────────────────────────┤
│ 3. Palette Tokens │ Base fill, crease shadow, primary  │
│                   │ rim light, emissive aura, accents  │
├───────────────────┼────────────────────────────────────┤
│ 4. Line Language  │ Stroke-heavy vs. shape/fill-based; │
│                   │ sharp faceted angles vs soft curves│
├───────────────────┼────────────────────────────────────┤
│ 5. Cultural Motifs│ Specific cultural garments, hats,  │
│                   │ weapons, insignia, engravings      │
└───────────────────┴────────────────────────────────────┘
```

---

## 3. Case Study: Deconstructing "Gurkha Arashi"

When analyzing reference character art for the Gurkha Arashi warrior:

### 1. Visual Audit
- **Silhouette**: Lean, athletic martial artist stance, low center of gravity.
- **Cultural Garments**:
  - *Dhaka Topi*: Traditional angular origami peak with raked rear slope.
  - *Daura Wrap*: Sleeveless martial crossover vest with V-neck wrap line.
  - *Patuka Belt*: Wide cloth waist sash holding weapon holster.
  - *Kachhad Skirt*: Pleated martial wrap hanging over upper thighs.
- **Iconic Weapon**: *Kukri* blade featuring the traditional *Cho / Kauda* (cow-hoof notch) at the bolster, stepped heavy spine, and broad recurve cutting belly.
- **Lighting & Energy**: Pure obsidian black body silhouette with electric-blue rim lighting (`#85A3FC`), cyan glowing eyes/blade (`#5CE1E6`), and flowing crimson scarf tails (`#A8242E`).

### 2. Multi-View Projection (Front to Side View)
When constructing the Side Profile view from a Front reference:
- **Preserve Ground Line**: Maintain ground contact at $Y=934\text{--}955$.
- **Preserve Proportions**: Head top at $Y \approx 75$, belt line at $Y \approx 445$, knee joints at $Y \approx 710$.
- **Dynamic Posture Shift**: Shift from symmetrical standing guard to an athletic forward lunge (front leg bent forward, rear leg braced back, weapon extended ready to strike, scarf billowing backward in trailing inertia).
- **Rigging Integrity**: Conceal hip pivots under the Kachhad skirt; use concentric overlap caps on shoulder, elbow, and knee joints.

---

## 4. Execution Steps
1. Inspect reference file using `read_file`.
2. Document visual pillars and color hex values into a design brief.
3. Block out the silhouette with clean Bézier curves.
4. Author distinct layers conforming to rigging standards (`specializations/animation-assets.md`).
5. Render PNG preview and visually verify similarity and polish via `workflows/visual-qa.md`.
