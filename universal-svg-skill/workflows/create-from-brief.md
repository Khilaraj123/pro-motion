# Workflow: Create SVG Asset from Creative Brief

This workflow guides the end-to-end creation of production-grade vector artwork from text requests, user descriptions, or structured design briefs.

---

## 1. Overview Pipeline

```
[ Step 1: Brief Ingestion ] ──> [ Step 2: Capability Audit ] ──> [ Step 3: Art Direction Spec ]
                                                                             │
                                                                             ▼
[ Step 6: Visual QA Loop  ] <── [ Step 5: Vector Engineering] <── [ Step 4: Geometry Blockout ]
            │
            ▼
[ Step 7: Technical Validation ] ──> [ Step 8: Production Packaging ]
```

---

## 2. Step-by-Step Procedure

### Step 1: Brief Ingestion & Parameter Extraction
Extract the design parameters into a structured document conforming to `schemas/design-brief.schema.json`:
- **Subject & Purpose**: What is the core subject? (e.g. Hero character, cybersecurity emblem, cloud data flow).
- **Target Medium**: Web, mobile, game engine, or print prepress?
- **Dimensions & Aspect Ratio**: Canvas grid units (e.g. $1024 \times 1024$ for characters, $24 \times 24$ for icons, $1920 \times 1080$ for banner).
- **Style Archetype**: Obsidian & Neon, Minimalist Flat, Editorial Metaphor, Comic / Action Game, or Clean Corporate.

### Step 2: Environment Capability Audit
Check local capabilities:
- Can we write files?
- Are XML validation scripts available (`scripts/validate_svg.py`)?
- Is headless SVG rasterization available (`render_preview.py`, Inkscape MCP, or Cairo)?
- Is vision image inspection available (`read_file`)?

### Step 3: Art Direction & Palette Tokenization
Define all color tokens, gradients, and filters before writing paths:
1. Select 3 to 5 core colors with high chromatic harmony and WCAG contrast.
2. Group all tokens into a centralized `<defs>` block.
3. Establish lighting angle (e.g. key light from top-right $45^\circ$, rim light `#85A3FC`, bounce light `#4862A0`).

### Step 4: Geometric Blockout & Proportions
Draft the major compositional masses before interior detailing:
- For characters: Establish ground line ($Y \approx 940$), head/crown ($Y \approx 100\text{--}240$), belt/pelvis ($Y \approx 450$).
- For icons: Align to pixel grid (16, 24, 32, 64px) with minimum $2\text{px}$ padding.
- For diagrams: Establish left-to-right or top-to-bottom layout rhythm with consistent node margins.

### Step 5: Vector Engineering & Layer Assembly
1. Author clean Bézier curves ($C$, $S$, $Q$, $A$) with round join/cap definitions where appropriate.
2. If the asset is animatable or modular, organize into standard layers (`inkscape:groupmode="layer"`) and add pivot metadata (`data-pivot-x`, `data-pivot-y`).
3. Apply concentric overlap caps to articulating joints ($R=14\text{--}28\text{px}$) to prevent gap separation.
4. Close all filled contours with `Z`.

### Step 6: Autonomous Visual QA Feedback Loop
1. Execute `scripts/render_preview.py` to rasterize a high-resolution PNG preview.
2. Call `read_file` on the preview image to visually inspect the rendered pixels.
3. Audit against the 8 Universal QA Categories (see `workflows/visual-qa.md`).
4. If defects are spotted (silhouette weakness, awkward overlaps, inverted lighting), formulate precise geometric edits, re-render, and inspect again.

### Step 7: Technical Script Validation
Run deterministic Python verification:
```powershell
python scripts/validate_svg.py path/to/asset.svg
python scripts/check_ids.py path/to/asset.svg
python scripts/check_references.py path/to/asset.svg
python scripts/inspect_bounds.py path/to/asset.svg
```

### Step 8: Packaging & Delivery
Assemble output deliverables:
- Formatted master source SVG.
- High-resolution rendered PNG previews (dark and light backgrounds).
- Delivery manifest conforming to `schemas/svg-manifest.schema.json`.
- Skeletal `rig.json` (if game or animation character).
