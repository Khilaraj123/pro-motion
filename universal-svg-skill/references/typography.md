# Typography & Text Engineering in SVG

Text in vector graphics requires balanced consideration of editability, visual fidelity, font availability, and cross-platform rendering.

---

## 1. SVG Text Elements

SVG provides three core text elements:
- `<text>`: The root container for text strings positioned at $(x, y)$.
- `<tspan>`: Inline sub-elements for varying styling, font-weight, color, or relative positioning (`dx`, `dy`).
- `<textPath>`: Binds text to a defined path geometry in `<defs>`.

```xml
<text x="512" y="120"
      font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
      font-size="32"
      font-weight="700"
      text-anchor="middle"
      fill="#FFFFFF"
      letter-spacing="1.5">
  UNIVERSAL <tspan fill="#85A3FC">VECTOR</tspan> STUDIO
</text>
```

---

## 2. Text Alignment & Metric Baselines

In SVG, vertical text positioning differs fundamentally from HTML CSS:
- Default `dominant-baseline="auto"`: Positions the alphabetic baseline at the given `y` coordinate. Text sits on top of `y`.
- `dominant-baseline="central"` or `"middle"`: Vertically centers text glyphs directly on `y`. Essential for button labels, badges, and icon badges.
- `dominant-baseline="hanging"`: Positions top of capital letters at `y`. Useful for headers positioned from top down.

### Horizontal Alignment (`text-anchor`)
- `text-anchor="start"` (default): Text extends to the right of $(x, y)$.
- `text-anchor="middle"`: Text centers horizontally on $x$.
- `text-anchor="end"`: Text extends to the left of $(x, y)$.

---

## 3. Live Text vs. Vector Path Outlines

The choice between retaining live `<text>` vs converting text to vector `<path>` outlines is a primary architectural decision:

| Criterion | Live `<text>` | Vector Outlines (`<path>`) |
| :--- | :--- | :--- |
| **Visual Consistency** | Depends on client installed fonts | 100% identical on every machine on Earth |
| **Accessibility / SEO** | Screen readers can read, copy, search | Opaque to search engines without `<title>`/`<desc>` |
| **File Size** | Extremely compact (a few bytes) | Large (hundreds of path nodes per letter) |
| **Editability** | Immediate text edits without redrawing | Irreversible; must redraw to alter text |
| **Game Engine / Print** | Frequently fails, shifts, or falls back | 100% supported by all game engines & print RIPs |

### Decision Rule:
1. **Use Vector Outlines (`<path>`)**:
   - For Brand Logos, Wordmarks, and Emblem Symbols.
   - For 2D Game HUDs, Game Sprites, and Cutout Character Badges.
   - For Print Prepress (preventing missing font errors at print shops).
2. **Use Live Text (`<text>`)**:
   - For UI Mockups, Diagrams, Flowcharts, and Data Visualizations.
   - For Web Infographics requiring internationalization, translation, or accessibility.
   - Always supply robust system font stacks (`system-ui, sans-serif`).

---

## 4. Multi-Line Text Wrapping Strategies

Native SVG 1.1 does not provide automatic word-wrapping. If a string exceeds container width, it overflows off-screen unless handled:

### Strategy 1: Explicit `<tspan>` Line Breaks
Calculate line height ($1.2 \times \text{font-size}$) and advance lines via relative `dy`:
```xml
<text x="50" y="80" font-size="16" fill="#E0E6ED">
  <tspan x="50" dy="0">First line of concise editorial copy,</tspan>
  <tspan x="50" dy="24">followed cleanly by the second line</tspan>
  <tspan x="50" dy="24">with deterministic vertical rhythm.</tspan>
</text>
```

### Strategy 2: SVG 2.0 / Inkscape Flowed Text (With Warning)
SVG 2 allows `inline-size` for wrapping, and Inkscape uses proprietary `flowRoot`.
*Warning*: `flowRoot` will **not render** in browsers or standard vector viewers. Never deliver production SVGs containing `flowRoot` without converting to standard `<text>` or path outlines.
