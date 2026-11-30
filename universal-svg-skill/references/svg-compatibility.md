# SVG Compatibility, Target Renderers & Security Guide

Not all SVG renderers are created equal. A vector graphic that looks flawless in Google Chrome may break completely in Adobe Illustrator, Inkscape, Defold, or an iOS mobile container. This reference details cross-engine compatibility matrices, fragility points, and security hardening.

---

## 1. Renderer Landscape Overview

Vector graphics are consumed by five major classes of rendering engines:

1. **Modern Web Browsers (Blink, WebKit, Gecko)**:
   - Full support for SVG 1.1, partial SVG 2.0.
   - High tolerance for CSS variables, flex layout inside foreignObject, and blend modes.
2. **Desktop Vector Editors (Inkscape, Adobe Illustrator, Affinity Designer, CorelDRAW)**:
   - Strict XML parsers.
   - Inkscape: High fidelity, full SVG 1.1 support, proprietary layer and sodipodi namespaces.
   - Illustrator: Historically fragile with `clipPath` inside `<defs>`, transforms on gradients, and CSS styling. Prefers presentation attributes and flattened transforms.
3. **Game Engines (Defold, Godot, Unity Vector Graphics, Spine, PixiJS)**:
   - Most game engines do not run a full web layout engine. They parse paths into planar meshes (tessellation).
   - Unsupported: complex filter graphs (`feTurbulence`, `feDisplacementMap`), nested `foreignObject`, interactive scripts, complex CSS selectors.
   - Requirement: Pure paths, clean polygonal loops, simple linear/radial gradients, explicit pivots.
4. **Headless & Server-Side Renderers (Resvg, Cairo/CairoSVG, ImageMagick, Puppeteer/Playwright)**:
   - Resvg: Extremely fast, standards-compliant SVG 1.1/static SVG 2.0 rasterizer written in Rust. Excellent for headless CI/CD.
   - CairoSVG: Python-friendly, but can struggle with intricate filter chains and textPath.
   - Headless Chromium: 100% web-spec accurate, but requires headless browser overhead.
5. **Print Prepress / PostScript / PDF (Ghostscript, InDesign, RIP software)**:
   - Requires CMYK or high-contrast spot color compatibility, zero transparency blend artifacts, and converted outline fonts.

---

## 2. Feature Compatibility Matrix

| Feature | Blink/WebKit | Inkscape | Illustrator | Game Engines | Resvg / Cairo | Safe Production Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Basic Shapes & Paths** | Full | Full | Full | Full | Full | Always safe |
| **Linear / Radial Gradients** | Full | Full | Full | Partial | Full | Always use explicit stops; avoid >8 stops |
| **`clipPath`** | Full | Full | Full | Partial | Full | Keep clipping paths simple; avoid nested clips |
| **`mask` (Alpha/Luminance)** | Full | Full | Partial | Poor | Partial | Use `clipPath` where possible instead of masks |
| **`<filter>` (Blur & Merge)** | Full | Full | Partial | Poor | Full (resvg) | Safe for web/export; bake before game engine import |
| **`filter="feDropShadow"`** | Full | Partial | Poor | None | Partial | Use manual `feGaussianBlur` + `feOffset` fallback |
| **CSS Custom Properties** (`var(--color)`) | Full | Poor | None | None | None | Avoid in production source SVGs |
| **`vector-effect="non-scaling-stroke"`** | Full | Full | Partial | Poor | Partial | Use with caution; explicit redraw preferred |
| **`<text>` Elements** | Full | Full | Partial | Poor | Fallback font | Provide fallback stacks; outline for print/games |
| **`<use>` with external URL** | Partial | Poor | Poor | None | None | **FORBIDDEN**: keep all assets internal |

---

## 3. High-Risk Features & Defensive Patterns

### A. The `feDropShadow` Trap
`feDropShadow` is an SVG 2.0 convenience element. It causes black box errors or fails silently in older or strict renderers.
**Defensive Fallback Pattern**:
```xml
<!-- UNSAFE (SVG 2.0) -->
<filter id="unsafe-shadow"><feDropShadow dx="2" dy="4" stdDeviation="3"/></filter>

<!-- UNIVERSALLY SAFE (SVG 1.1) -->
<filter id="safe-shadow" x="-20%" y="-20%" width="150%" height="150%">
  <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
  <feOffset in="blur" dx="2" dy="4" result="offset" />
  <feComponentTransfer in="offset" result="shadow">
    <feFuncA type="linear" slope="0.5" />
  </feComponentTransfer>
  <feMerge>
    <feMergeNode in="shadow" />
    <feMergeNode in="SourceGraphic" />
  </feMerge>
</filter>
```

### B. Nested Transforms & Displaced Clipping
When a `<clipPath>` is applied to an element that also carries a `transform="..."`, some renderers apply the transform *before* clipping while others apply it *after*.
**Defensive Rule**: Always place the transform on an enclosing `<g>` wrapper, and apply the `clip-path` to the interior element (or vice-versa), ensuring unambiguous hierarchy.

---

## 4. Security Hardening & Sanitization

SVG files can contain active scripting (`<script>`), event handlers (`onload`, `onclick`), and external XML entity inclusions (XXE). In production workflows:

1. **No Active Scripts**: Forbid `<script>` elements and all `on*` attributes (e.g. `onload="alert(1)"`).
2. **No External Resource Links**: Forbid external `http://` or `https://` references inside `<use xlink:href="...">` or `<image href="...">`. All resources must reside in local `<defs>`.
3. **Entity Stripping**: Reject `<!DOCTYPE svg [...]>` declarations containing external DTDs or system entities (`<!ENTITY xxe SYSTEM "file:///etc/passwd">`).
4. **Safe XML Parsing**: When writing Python validation scripts, never use standard `xml.dom.minidom` or default `xml.etree` without disabling external entity resolution. Use `defusedxml` or configure `xml.etree.ElementTree` safely.
