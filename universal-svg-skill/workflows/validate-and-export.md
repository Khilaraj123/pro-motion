# Workflow: Validate, Headless Render & Export Pipelines

This workflow defines the automated technical validation, headless multi-engine rasterization, and multi-format packaging pipelines for Level 4 SVG assets.

---

## 1. Automated Technical Validation Pipeline

Before exporting, every SVG asset must execute the four core validation scripts:

```powershell
# 1. XML Well-Formedness, Namespace, ViewBox & Security Audit
python scripts/validate_svg.py path/to/asset.svg

# 2. Duplicate ID & Kebab-Case Naming Check
python scripts/check_ids.py path/to/asset.svg

# 3. URL Reference Integrity & Orphan Defs Check
python scripts/check_references.py path/to/asset.svg

# 4. Viewport Bounding Box & Overflow Check
python scripts/inspect_bounds.py path/to/asset.svg
```

### Exit Codes & Remediation:
- **Code 0 (Pass)**: Asset satisfies Level 4 technical rules.
- **Code 1 (Fail)**: Script prints exact line numbers and XML elements causing failure. Agent must fix defects and re-run until all 4 scripts return 0.

---

## 2. Headless Rendering & Multi-Engine Previews

Visual inspection requires rasterizing the vector graphic to pixels. Universal SVG Studio discovers and utilizes available renderers through `scripts/render_preview.py`:

```powershell
python scripts/render_preview.py --input path/to/asset.svg --output path/to/preview.png --width 1024 --height 1024 --bg "#10141b"
```

### Engine Discovery Order:
1. **Inkscape MCP Server**: If running in an Antigravity environment with Inkscape MCP, calls `open_document` and `export`.
2. **Inkscape CLI**: If `inkscape` is installed in system PATH, calls `inkscape --export-filename=...`.
3. **Resvg / CairoSVG**: If Python bindings are available (`import resvg`, `import cairosvg`), performs high-speed native rasterization.
4. **Playwright / Headless Chromium**: If headless browser tools are present, loads SVG in DOM and takes a full-resolution screenshot.
5. **Python PIL / Fallback**: Generates bounding and layout verification diagnostics.

---

## 3. Production Export Artifacts

For each completed asset, generate the standard delivery suite:

1. **`master.svg`**: Unminified, beautifully formatted SVG containing semantic layers and Inkscape metadata for human editors.
2. **`optimized.svg`**: Minified SVG with comments, editor namespaces, and whitespace stripped for production web/app bundles.
3. **`preview_dark.png`**: High-resolution ($1024 \times 1024$ or $2048 \times 2048$) PNG preview rendered against dark backdrop (`#10141b`).
4. **`preview_light.png`**: High-resolution PNG preview rendered against light backdrop (`#FFFFFF` or `#F4F5F7`) to verify contrast and silhouette edges.
5. **`manifest.json`**: Delivery manifest adhering strictly to `schemas/svg-manifest.schema.json`.
6. **`rig.json`** (Optional): Skeletal joint and pivot tree for 2D cutout animation engines.
