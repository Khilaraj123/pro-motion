# SVG Fundamentals & Architecture Guide

A professional SVG asset must be engineered with absolute architectural integrity. This reference covers document structure, coordinate systems, namespaces, definitions, and rendering mechanics.

---

## 1. Document Structure & XML Conventions

SVG (Scalable Vector Graphics) is an XML-based declarative vector format. Every document must strictly satisfy XML well-formedness:

```xml
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
  xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
  width="100%"
  height="100%"
  viewBox="0 0 1024 1024"
  version="1.1"
  id="svg-root"
  role="img"
  aria-labelledby="title-id desc-id">
  
  <title id="title-id">Semantic Asset Title</title>
  <desc id="desc-id">Comprehensive description of the visual scene for accessibility.</desc>

  <defs id="defs-global">
    <!-- Reusable gradients, filters, masks, clips, markers, and symbols -->
  </defs>

  <!-- Logical, ordered visual content layers -->
</svg>
```

### Namespace Disciplines
- `xmlns="http://www.w3.org/2000/svg"`: The primary SVG namespace (mandatory).
- `xmlns:xlink="http://www.w3.org/1999/xlink"`: Required for backwards-compatible `xlink:href` in `<use>` or image tags (though SVG 2 standardizes bare `href`, include `xlink` for universal compatibility).
- `xmlns:inkscape` & `xmlns:sodipodi`: Essential when targeting Inkscape layers or parametric metadata (`inkscape:groupmode="layer"`, `inkscape:label="..."`).

---

## 2. ViewBox vs. Physical Dimensions

Understanding the viewport and coordinate system is vital to preventing unwanted clipping, horizontal displacement, or unexpected whitespace:

```
viewBox="min-x min-y width height"
```

1. **`min-x` and `min-y`**: Define the origin point of the internal coordinate system. Default to `0 0` unless offset panning is intentional.
2. **`width` and `height` (viewBox)**: Define the coordinate units of the internal grid canvas.
3. **Outer `width` and `height` attributes**:
   - For responsive web and fluid design: set `width="100%" height="100%"`.
   - For standalone fixed assets or print: set explicit dimensions matching aspect ratio (e.g., `width="1024" height="1024"`).
4. **`preserveAspectRatio`**:
   - `xMidYMid meet` (default): Scales uniformly to fit entirely inside container without distortion.
   - `xMidYMid slice`: Scales uniformly to cover the entire container (cropping outer edges).
   - `none`: Distorts aspect ratio to stretch to container boundaries (rarely desirable in production vector art).

---

## 3. The `<defs>` Element & Resource Centralization

The `<defs>` element contains non-rendered resources referenced elsewhere in the document. Centralize all visual tokens here:

### A. Linear and Radial Gradients
Declare gradients in `<defs>` with explicit coordinates and stops. Use `gradientUnits="userSpaceOnUse"` when lighting needs to align with absolute scene space, or `objectBoundingBox` (default) for local shape gradients:

```xml
<linearGradient id="grad-electric-rim" x1="0%" y1="0%" x2="100%" y2="100%">
  <stop offset="0%" stop-color="#85A3FC" stop-opacity="1" />
  <stop offset="100%" stop-color="#4862A0" stop-opacity="0.8" />
</linearGradient>

<radialGradient id="grad-bloom-core" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
  <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1" />
  <stop offset="40%" stop-color="#5CE1E6" stop-opacity="0.8" />
  <stop offset="100%" stop-color="#5CE1E6" stop-opacity="0" />
</radialGradient>
```

### B. Gaussian Bloom & Glow Filters
Glow effects in SVG are built by combining multiple Gaussian blurs with the original graphic using `<feMerge>`:

```xml
<filter id="filter-cyan-glow" x="-50%" y="-50%" width="200%" height="200%" filterUnits="userSpaceOnUse">
  <!-- Tight core halo -->
  <feGaussianBlur stdDeviation="3" result="blur-tight" />
  <!-- Wide soft atmospheric aura -->
  <feGaussianBlur stdDeviation="8" result="blur-wide" />
  <!-- Blend both over source graphic -->
  <feMerge>
    <feMergeNode in="blur-wide" />
    <feMergeNode in="blur-tight" />
    <feMergeNode in="SourceGraphic" />
  </feMerge>
</filter>
```

---

## 4. Hierarchy, Grouping, & Transforms

### Semantic Layer Grouping
Structure elements into semantic hierarchy rather than flat, loose piles:
```xml
<g id="layer-08-head" inkscape:groupmode="layer" inkscape:label="08_Head">
  <g id="head-silhouette">
    <path id="path-cowl-base" d="..." fill="#08070A" />
    <path id="path-cowl-rim" d="..." stroke="url(#grad-electric-rim)" stroke-width="2.5" fill="none" />
  </g>
  <g id="head-emissive-eyes" filter="url(#filter-cyan-glow)">
    <polygon id="eye-slit-left" points="492,185 504,188 496,191" fill="#5CE1E6" />
  </g>
</g>
```

### Transform Best Practices
1. **Bake transforms where possible**: Avoid long chains of nested transforms like `transform="translate(10,20) scale(1.2) rotate(45) translate(-10,-20)"`. These create precision errors and render differences across SVG parsers.
2. **Explicit rotation centers**: When rotation is dynamic (e.g. skeletal joints), record explicit anchor coordinates via `data-pivot-x="..." data-pivot-y="..."` on the `<g>` wrapper.
3. **Avoid non-uniform scaling transforms on stroked elements**: Scaling $X$ differently from $Y$ distorts stroke widths into ellipses. If non-uniform scaling is mandatory, specify `vector-effect="non-scaling-stroke"`.

---

## 5. Presentation Attributes vs. CSS

| Technique | Example | Advantage | Vulnerability | Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| **Presentation Attributes** | `<path fill="#000" stroke="#FFF" stroke-width="2"/>` | Universally supported across all renderers, game engines, and print RIPs | Verbose | **Preferred for production vector art** |
| **Inline `style="..."`** | `<path style="fill:#000; stroke:#FFF;"/>` | Overrides presentation attributes | Harder to parse deterministically; heavier | Use only when dynamic styling requires override |
| **Embedded `<style>` tag** | `<style>.c1 { fill: #000; }</style>` | Clean DRY markup | Stripped by many email clients, game engines, and sanitized viewers | Avoid for standalone production assets |
