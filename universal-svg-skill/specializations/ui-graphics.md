# Specialization: UI Graphics, Empty States & Badges

Vector UI graphics enhance user engagement through expressive empty states, achievement badges, avatars, and responsive web illustrations.

---

## 1. Responsive Vector Containers

UI graphics must scale gracefully from mobile viewports ($320\text{px}$) to ultra-wide desktop monitors without breaking layout:

```xml
<svg viewBox="0 0 400 300"
     width="100%"
     height="100%"
     preserveAspectRatio="xMidYMid meet"
     xmlns="http://www.w3.org/2000/svg">
  <!-- Content scales smoothly inside responsive CSS parent container -->
</svg>
```

---

## 2. Empty States & Spot Illustrations

Empty states (e.g. "No messages found", "Cart is empty", "Connection offline") require clear visual storytelling:
1. **Palette Harmony**: Blend 80% neutral grays/slates matching the host UI theme with 20% brand accent color.
2. **Visual Simplicity**: Use clear metaphorical shapes (e.g. an unfolded empty mail envelope with floating constellation particles, or a search magnifying glass looking into a peaceful landscape).
3. **Avoid Overwhelming Scale**: Target $300 \times 200$ to $400 \times 300$ canvas coordinates so the illustration does not push action buttons below the screen fold.

---

## 3. Dark & Light Theme Switching via CSS Variables

Author modern UI graphics to automatically adapt to system dark and light modes:

```xml
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <style>
    :root {
      --ui-bg: #FFFFFF;
      --ui-surface: #F1F5F9;
      --ui-border: #CBD5E1;
      --ui-primary: #3B82F6;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --ui-bg: #0F172A;
        --ui-surface: #1E293B;
        --ui-border: #334155;
        --ui-primary: #60A5FA;
      }
    }
    .surface { fill: var(--ui-surface); stroke: var(--ui-border); }
    .accent { fill: var(--ui-primary); }
  </style>

  <rect class="surface" x="10" y="10" width="80" height="80" rx="12" stroke-width="2" />
  <circle class="accent" cx="50" cy="50" r="20" />
</svg>
```
*(Note: When delivering standalone assets for strict game engines or legacy vector editors that do not evaluate media queries, provide discrete pre-baked dark and light SVG files.)*
