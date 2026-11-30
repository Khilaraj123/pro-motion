---
name: universal-svg-skill
description: Universal SVG Studio — Master skill for professional vector design, SVG engineering, multi-view asset creation, skeletal character rigging, component libraries, visual quality assurance, and production delivery. Use for creating, refining, auditing, validating, or exporting any vector graphic or SVG asset across any style, target platform, or medium.
---

# Universal SVG Studio (`universal-svg-skill`)

> **Central Philosophy**: An AI agent must behave like a multidisciplinary vector designer, SVG engineer, and production artist—not simply a system that writes raw SVG markup. Every asset produced must be structurally sound, aesthetically refined, standards-compliant, and production-ready.

---

## 1. Operating Principles

1. **Tool Independence**
   The skill never strictly requires a single tool (such as Inkscape, a specific MCP server, or a proprietary harness). Instead, the agent discovers available capabilities in its environment and dynamically selects the best toolchain (native code, Python scripts, CLI tools, headless browsers, or MCP servers).

2. **SVG-First Generation**
   Deliverables are real, clean, editable vector geometry. Never embed raster bitmaps (e.g. `<image href="data:image/png;base64,..."/>`) masquerading as vector art. Raster files are references only.

3. **Deterministic Engineering**
   Use structured geometry, reusable primitives, design tokens, mathematical curves, and deterministic transformations. Avoid reckless hallucination of random path coordinates.

4. **Render-Based Quality Assurance**
   Visual inspection is mandatory whenever image rendering and vision tools are available. An asset is never deemed production-ready on code inspection alone without raster previewing and visual verification.

5. **Progressive Complexity**
   Scale process to fit scope. Do not engineer a 15-layer skeletal rig for a simple UI icon; conversely, do not generate a single monolithic `<path>` for an animatable character.

6. **Preservation of User Intent**
   Honor the user's requested style, palette, canvas aspect ratio, and naming requirements. Provide expert defaults only when specifications are unconstrained.

---

## 2. Environment & Capability Discovery

Before initiating work, execute the 7-point capability audit:

```
┌─────────────────────────────────────────────────────────────┐
│               CAPABILITY DISCOVERY AUDIT                    │
├─────────────────────────┬───────────────────────────────────┤
│ Capability              │ Detection Method / Primary Tool   │
├─────────────────────────┼───────────────────────────────────┤
│ 1. File I/O             │ Read/Write tools, filesystem APIs │
│ 2. XML Parsing          │ Python xml.etree, defusedxml      │
│ 3. Script Execution     │ Shell / terminal runner (python)  │
│ 4. SVG Rasterization    │ Inkscape MCP / CLI, Cairo, Resvg  │
│ 5. Vision Inspection    │ Image-reading tools (read_file)   │
│ 6. Reference Ingestion  │ Image inspection tools, web URLs  │
│ 7. Format Export        │ Inkscape, rsvg-convert, Cairo     │
└─────────────────────────┴───────────────────────────────────┘
```

If rasterization or vision inspection tools are absent, the agent must inform the user that visual QA was limited to structural validation.

---

## 3. The 12 Core Capabilities

```
                  ┌─────────────────────────────────────┐
                  │ 01. Creative Brief Interpretation   │
                  └──────────────────┬──────────────────┘
                                     ▼
                  ┌─────────────────────────────────────┐
                  │ 02. Art Direction & Style Pillars   │
                  └──────────────────┬──────────────────┘
                                     ▼
                  ┌─────────────────────────────────────┐
                  │ 03. Reference Analysis & Audit      │
                  └──────────────────┬──────────────────┘
                                     ▼
        ┌────────────────────────────┴────────────────────────────┐
        ▼                                                         ▼
┌───────────────────────────────────┐             ┌───────────────────────────────────┐
│ 04. Deterministic Geometry        │             │ 05. Robust SVG Architecture       │
│     Paths, curves, booleans       │             │     Layers, defs, IDs, viewBoxes  │
└─────────────────┬─────────────────┘             └─────────────────┬─────────────────┘
        │                                                         │
        └────────────────────────────┬────────────────────────────┘
                                     ▼
        ┌────────────────────────────┼────────────────────────────┐
        ▼                            ▼                            ▼
┌──────────────────┐       ┌──────────────────┐       ┌───────────────────────┐
│ 06. Typography   │       │ 07. Component    │       │ 08. Accessibility &   │
│     Outlines vs  │       │     Systems      │       │     Portability       │
│     live fonts   │       │     Pivots/slots │       │     ARIA, WCAG, sanit.│
└────────┬─────────┘       └────────┬─────────┘       └───────────┬───────────┘
         │                          │                             │
         └──────────────────────────┼─────────────────────────────┘
                                    ▼
                  ┌─────────────────────────────────────┐
                  │ 09. Visual Refinement & Balance     │
                  └──────────────────┬──────────────────┘
                                     ▼
                  ┌─────────────────────────────────────┐
                  │ 10. Render-Based Visual QA          │
                  └──────────────────┬──────────────────┘
                                     ▼
                  ┌─────────────────────────────────────┐
                  │ 11. Technical Validation (Scripts)  │
                  └──────────────────┬──────────────────┘
                                     ▼
                  ┌─────────────────────────────────────┐
                  │ 12. Production Packaging & Delivery │
                  └─────────────────────────────────────┘
```

1. **Creative Brief Interpretation**: Extract purpose, target medium, dimensions, aspect ratio, style archetypes, palette restrictions, and delivery criteria into structured briefs (`schemas/design-brief.schema.json`).
2. **Art Direction**: Formulate cohesive visual language, silhouette rules, lighting models (key, rim, bounce), and shape language.
3. **Reference Analysis**: Deconstruct raster or vector references to extract essential anatomy, landmarks, palette tokens, and authentic motifs while avoiding verbatim tracing.
4. **Deterministic Geometry**: Construct Bézier paths with intentional control handles ($C^0, C^1, C^2$ continuity), compound shapes, and precise radii without messy float noise.
5. **SVG Architecture**: Enforce clean namespaces, semantic grouping, centralized `<defs>`, consistent IDs, and viewport bounds.
6. **Typography**: Master live `<text>` vs vector outlines, font stacks, optical kerning, and text flow across renderers.
7. **Component Systems**: Structure modular, reusable assets with standardized pivot anchors `(data-pivot-x, data-pivot-y)` and swappable slots.
8. **Accessibility & Portability**: Provide ARIA roles, `<title>`, `<desc>`, WCAG-compliant contrast ratios, and standalone self-contained portability.
9. **Visual Refinement**: Balance positive/negative space, optical alignment, and stroke hierarchy.
10. **Render-Based Visual QA**: Execute iterative test renders, evaluating output against the 8 Universal Quality Gates.
11. **Technical Validation**: Run deterministic verification scripts (`validate_svg.py`, `check_ids.py`, `check_references.py`, `inspect_bounds.py`).
12. **Production Delivery**: Package source SVGs, raster previews, manifests (`schemas/svg-manifest.schema.json`), and engine metadata.

---

## 4. Level 4 Asset Quality Benchmark

Every final asset produced must pass the **Level 4 Production Matrix**:

### A. Technical Standards
- [ ] **XML Well-Formedness**: Zero parsing errors, valid namespace declarations (`xmlns`, `xmlns:xlink`, `xmlns:inkscape`).
- [ ] **Unique & Semantic IDs**: No duplicate IDs; IDs follow kebab-case naming with category prefixes (`layer-`, `grad-`, `filter-`, `path-`).
- [ ] **Reference Integrity**: Every `url(#id)` matches an existing element in `<defs>`. No orphan definitions or circular references.
- [ ] **Coordinate Precision**: Coordinates rounded to $\le 2$ decimal places. No float noise (e.g. `124.0000000001`).
- [ ] **Zero Dead Markup**: No empty `<g>` tags, unused filters, or disconnected scratchpad paths.
- [ ] **ViewBox Discipline**: `viewBox` matches design coordinates; `width`/`height` set to `100%` or target export dimensions.
- [ ] **No Inadvertent Rasterization**: Clean vector paths throughout; no base64 embedded bitmaps in place of vector geometry.
- [ ] **Portability & Security**: No external script execution, no external font/image URLs that break offline.

### B. Visual & Compositional Standards
- [ ] **Silhouette Readability**: Distinctive, readable silhouette when viewed as pure black fill.
- [ ] **Compositional Balance**: Intentional focal point, optical centering, and calibrated negative space.
- [ ] **Light & Shadow Physics**: Consistent primary key light angle, believable secondary bounce, and controlled emissive bloom.
- [ ] **Stroke Consistency**: Uniform stroke weights or deliberate hierarchical scale; round/bevel joins matched to style.
- [ ] **Harmonious Palette**: Systematic color palette built from defined tokens with WCAG-compliant contrast.
- [ ] **Scale Resilience**: Legible at icon scale ($24 \times 24$) and crisp at billboard scale ($4096 \times 4096$).

### C. Delivery & Packaging Standards
- [ ] **Master Source SVG**: Human-readable, formatted SVG file.
- [ ] **Raster Previews**: High-resolution PNG preview rendered against dark and light backdrops.
- [ ] **Manifest & Metadata**: Companion `manifest.json` complying with `schemas/svg-manifest.schema.json`.
- [ ] **Rigging / Engine Data**: When producing game art, companion `rig.json` or slot definitions.

---

## 5. Repository Structure & Resource Routing

```
universal-svg-skill/
├── SKILL.md                                 # Master skill guide (this file)
│
├── references/                              # Deep technical & aesthetic foundations
│   ├── svg-fundamentals.md                  # XML, namespaces, viewBox, coordinates, defs
│   ├── svg-compatibility.md                 # Renderers, browser quirks, game engines, security
│   ├── geometry-and-paths.md                # Bézier math, arcs, compound paths, fill-rules
│   ├── typography.md                        # Live text vs outlines, font stacks, layout
│   ├── accessibility.md                     # ARIA, screen readers, contrast ratios, semantics
│   ├── visual-design-principles.md          # Hierarchy, palettes, lighting, style archetypes
│   └── production-standards.md              # Checklists, optimization, clean delivery specs
│
├── workflows/                               # Step-by-step production pipelines
│   ├── create-from-brief.md                 # Intake to delivery from text specifications
│   ├── create-from-reference.md             # Deconstructing reference art into original vectors
│   ├── refine-existing-svg.md               # Auditing, cleaning, and refactoring dirty SVGs
│   ├── create-component-library.md          # Modular, parametric vector asset catalogs
│   ├── validate-and-export.md               # Scripted validation and multi-format export
│   └── visual-qa.md                         # Autonomous headless render-inspection loop
│
├── specializations/                         # Domain-specific implementation blueprints
│   ├── illustration.md                      # Editorial, hero graphics, layered scenes
│   ├── icons-and-logos.md                   # Pixel-grid icons, symbol marks, lockups
│   ├── character-design.md                  # Multi-view characters, cultural motifs
│   ├── diagrams-and-infographics.md         # Flowcharts, technical schemas, data charts
│   ├── ui-graphics.md                       # Badges, empty states, avatars, UI accents
│   ├── animation-assets.md                  # Skeletal rigs, concentric overlap caps, pivots
│   ├── game-art.md                          # Sprites, isometric assets, environment props
│   └── print-design.md                      # High-DPI vectors, bleed margins, CMYK prep
│
├── schemas/                                 # JSON Schema definitions for validation
│   ├── design-brief.schema.json             # Structured intake brief schema
│   ├── svg-manifest.schema.json             # Delivery manifest schema
│   └── component.schema.json                # Reusable modular component schema
│
├── scripts/                                 # Deterministic validation & automation utilities
│   ├── validate_svg.py                      # XML syntax, namespace, viewBox & security audit
│   ├── check_ids.py                         # Duplicate ID & naming convention validator
│   ├── check_references.py                  # url(#id) reference & orphan defs auditor
│   ├── inspect_bounds.py                    # Path bounding box & viewport overflow checker
│   └── render_preview.py                    # Headless multi-engine SVG-to-PNG renderer
│
└── examples/                                # Reference Level 4 production assets
    ├── simple-icon/                         # Pixel-grid aligned vector icon & manifest
    ├── editorial-illustration/              # Layered editorial scene with rich lighting
    ├── infographic/                         # Accessible technical diagram with callouts
    ├── character-rig/                       # 15-layer 2D character with overlap caps & rig.json
    └── logo-system/                         # Complete brand mark with lockups & guides
```

---

## 6. Workflow Dispatch Guide

When a task arrives, select the appropriate workflow and specialization:

| User Task / Scenario | Primary Workflow | Specialized Guide |
| :--- | :--- | :--- |
| "Create an illustration / icon from a description" | `workflows/create-from-brief.md` | Match domain in `specializations/` |
| "Recreate or modernize this reference image in vector" | `workflows/create-from-reference.md` | `specializations/illustration.md` or `character-design.md` |
| "Fix, clean up, or optimize an existing SVG file" | `workflows/refine-existing-svg.md` | `references/production-standards.md` |
| "Build a reusable vector component library" | `workflows/create-component-library.md` | `specializations/animation-assets.md` |
| "Verify, validate, and export vector deliverables" | `workflows/validate-and-export.md` | `references/production-standards.md` |
| "Run autonomous visual critique and quality assurance"| `workflows/visual-qa.md` | `references/visual-design-principles.md` |
| "Design an animatable 2D cutout character with pivots"| `workflows/create-from-brief.md` | `specializations/animation-assets.md` |
| "Create brand logos and lockups" | `workflows/create-from-brief.md` | `specializations/icons-and-logos.md` |
| "Build technical diagrams or infographics" | `workflows/create-from-brief.md` | `specializations/diagrams-and-infographics.md` |
