# Specialization: Diagrams, Flowcharts & Infographics

Technical diagrams, architecture maps, and data visualizations must prioritize clarity, data-ink ratio, accessibility, and visual hierarchy.

---

## 1. The Data-Ink Ratio Principle

Edward Tufte's foundational rule: maximize the data-ink ratio. Every vector node, stroke, and gradient must convey meaningful information or establish essential structure. Eliminate gratuitous decorative clutter.

```
┌────────────────────────────────────────────────────────┐
│                   DIAGRAM DESIGN MATRIX                │
├───────────────────┬────────────────────────────────────┤
│ Component         │ Standard Specification             │
├───────────────────┼────────────────────────────────────┤
│ 1. Container Cards│ Rounded rects (rx="8" ry="8"),     │
│                   │ stroke="#334155", fill="#0F172A"   │
├───────────────────┼────────────────────────────────────┤
│ 2. Connectors     │ Orthogonal paths with rounded      │
│                   │ corners; directional arrow markers │
├───────────────────┼────────────────────────────────────┤
│ 3. Typography     │ system-ui stack; 14px body,        │
│                   │ 18px card title, 28px main header  │
├───────────────────┼────────────────────────────────────┤
│ 4. Status Badges  │ Multi-modal (color + icon glyph)   │
├───────────────────┼────────────────────────────────────┤
│ 5. Connector Paths│ stroke-dasharray="4,4" for async;  │
│                   │ solid stroke-width="2" for sync    │
└───────────────────┴────────────────────────────────────┘
```

---

## 2. Reusable Connector Markers in `<defs>`

Arrowheads and endpoint dots should be defined once in `<defs>` using `<marker>` elements:

```xml
<defs>
  <marker id="marker-arrow" viewBox="0 0 10 10" refX="8" refY="5"
          markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 9 5 L 0 9 Z" fill="#85A3FC" />
  </marker>

  <marker id="marker-dot" viewBox="0 0 8 8" refX="4" refY="4"
          markerWidth="5" markerHeight="5">
    <circle cx="4" cy="4" r="3" fill="#5CE1E6" />
  </marker>
</defs>

<!-- Orthogonal connecting line with arrow -->
<path d="M 240 320 H 380 V 460 H 520"
      fill="none" stroke="#85A3FC" stroke-width="2"
      marker-start="url(#marker-dot)" marker-end="url(#marker-arrow)" />
```

---

## 3. Accessible Data Charts & Legend Architecture

When rendering bar charts, sparklines, or network topologies:
1. Wrap each data group in `<g role="graphics-symbol" aria-label="Region North: $450K">`.
2. Connect data labels directly adjacent to data bars or plot vertices rather than forcing user eye jumps to a separate distant legend.
3. Ensure color contrast between adjacent chart segments meets WCAG 2.1 AA ($\ge 3:1$).
