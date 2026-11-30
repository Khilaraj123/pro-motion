# SVG Accessibility & Inclusive Vector Design

Vector graphics are not just pictures; they are semantic XML documents that can be navigated, indexed, and vocalized by assistive technologies. Designing accessible vector art is a requirement of Level 4 production assets.

---

## 1. Semantic Markup & ARIA Roles

When embedding SVG in accessible digital experiences, declare appropriate ARIA roles and labels:

### A. Informative Graphics (Illustrations, Infographics, Icons with meaning)
Informative SVGs convey essential information and must be announced by screen readers:
```xml
<svg role="img"
     aria-labelledby="svg-title-01 svg-desc-01"
     viewBox="0 0 800 600"
     xmlns="http://www.w3.org/2000/svg">
  <title id="svg-title-01">Quarterly Revenue Growth Trajectory</title>
  <desc id="svg-desc-01">Bar chart showing Q1 revenue of 1.2M rising steadily to 2.4M in Q4 2026.</desc>
  <!-- Chart visual geometry -->
</svg>
```

### B. Decorative Graphics (Background flourishes, ambient patterns)
Purely visual embellishments must be hidden from screen readers to prevent cognitive clutter:
```xml
<svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="40" fill="url(#ambient-mesh)" />
</svg>
```

### C. Interactive Graphics (Buttons, clickable map nodes)
When elements inside an SVG receive user focus, supply keyboard semantics:
```xml
<g tabindex="0" role="button" aria-label="Toggle Regional Server Cluster">
  <rect x="100" y="200" width="120" height="40" rx="8" fill="#1B6B93" />
  <text x="160" y="225" text-anchor="middle" fill="#FFFFFF">Cluster Alpha</text>
</g>
```

---

## 2. Color Contrast Standards (WCAG 2.1)

Poor contrast renders vector illustrations and diagrams unintelligible for users with low vision or when viewed under harsh sunlight:

1. **Text Contrast**:
   - Small text ($< 18\text{pt}$ or $< 14\text{pt}$ bold): Minimum contrast ratio of **4.5:1** against background (WCAG AA) or **7:1** (WCAG AAA).
   - Large text ($\ge 18\text{pt}$ or $\ge 14\text{pt}$ bold): Minimum contrast ratio of **3:1** (WCAG AA).
2. **Graphical Objects & UI Components**:
   - Shapes, lines, and borders required to understand the graphic must meet at least **3:1** contrast against adjacent colors.
3. **Contrast Calculation**:
   $$\text{Ratio} = \frac{L_1 + 0.05}{L_2 + 0.05}$$
   where $L_1$ is the relative luminance of the lighter color and $L_2$ is the relative luminance of the darker color.

---

## 3. Colorblindness & Multi-Modal Encoding

Approximately 8% of men and 0.5% of women have color vision deficiencies (Deuteranopia, Protanopia, Tritanopia).

> [!IMPORTANT]
> **The Golden Accessibility Rule**: Never rely solely on color hue to communicate state, status, or category!

### Multi-Modal Encoding Tactics:
1. **Combine Color with Shape**: In status indicators, do not rely on green vs. red circles alone; pair green with a checkmark symbol and red with a cross or triangle warning icon.
2. **Pattern & Texture Fills**: In bar charts and map regions, pair distinct color fills with directional hatchings or stipples (`<pattern>`).
3. **Direct Labels over Floating Legends**: Connect labels directly to data lines or chart bars rather than forcing users to match subtle color swatches in a distant legend.
