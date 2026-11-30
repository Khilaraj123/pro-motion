# Specialization: Editorial & Scenic Illustration

Editorial vector illustration transforms conceptual ideas into compelling, narrative visual compositions for publications, hero banners, and digital platforms.

---

## 1. Compositional Planes & Atmospheric Depth

High-end illustrations build depth through three distinct visual planes:

```
┌────────────────────────────────────────────────────────┐
│  Plane 1: Background (Sky, Mountains, Distant Horizon) │
│  - Desaturated, low contrast, light atmospheric tint   │
├────────────────────────────────────────────────────────┤
│  Plane 2: Midground (Primary Narrative Subject)        │
│  - Maximum contrast, rich color, sharp focal details   │
├────────────────────────────────────────────────────────┤
│  Plane 3: Foreground (Framing Elements, Vignettes)     │
│  - Dark silhouettes or soft out-of-focus framing shapes│
└────────────────────────────────────────────────────────┘
```

### Layer Organization Example:
```xml
<g id="layer-01-background" inkscape:label="01_Background">
  <rect width="1920" height="1080" fill="url(#grad-sky-dusk)" />
  <path id="distant-mountains" d="..." fill="#2A3342" opacity="0.6" />
</g>
<g id="layer-02-midground" inkscape:label="02_Midground">
  <!-- Core hero character, architectural structure, or central metaphor -->
</g>
<g id="layer-03-foreground" inkscape:label="03_Foreground">
  <path id="framing-foliage-left" d="..." fill="#080B10" />
</g>
```

---

## 2. Organic Texture Simulation via SVG Filters

Flat vectors can feel sterile without subtle tactile grain. Use non-destructive SVG filter noise to introduce organic warmth:

```xml
<filter id="filter-paper-grain" x="0%" y="0%" width="100%" height="100%">
  <!-- Generate fractal noise texture -->
  <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
  <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0   0 0 0 0.12 0" in="noise" result="tinted-noise" />
  <feBlend mode="multiply" in="SourceGraphic" in2="tinted-noise" />
</filter>
```

---

## 3. Narrative Focal Point & Color Accents

1. **The 70-20-10 Rule**:
   - $70\%$ Dominant tone (e.g. deep twilight blues and obsidian shadows).
   - $20\%$ Structural tone (e.g. slate, cool grey, or warm wood midtones).
   - $10\%$ High-voltage accent (e.g. electric cyan blade glow, golden window warmth, or fiery crimson scarf) centered strictly on the focal subject.
2. **Leading Lines**: Use architectural edges, path contours, light rays, or trailing cloth ribbons to draw the viewer's eye directly to the focal subject.
