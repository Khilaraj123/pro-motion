# Visual Design Principles, Composition & Chromatic Balance

Great vector art combines mathematical precision with artistic mastery. This guide covers composition, lighting physics, visual hierarchy, color theory, and defined style archetypes.

---

## 1. Compositional Architecture & Layout

### A. Aspect Ratios & Canvas Planning
- **1:1 Square ($1024 \times 1024$ / $512 \times 512$)**: Standard for character rigs, avatars, icons, badges, and standalone game assets.
- **16:9 Widescreen ($1920 \times 1080$ / $1280 \times 720$)**: Hero banners, editorial scenic illustrations, cinematic splash art.
- **9:16 Vertical ($1080 \times 1920$)**: Mobile wallpapers, story formats, character full-body showcase posters.
- **4:3 Classic ($1200 \times 900$)**: Technical documentation graphics, diagrams, and slide decks.

### B. Framing, Focal Points & The Rule of Thirds
1. **The Primary Focal Point**: The eye must be drawn immediately to the primary subject within 500ms. In character art, the focal point is almost always the head/eyes and the weapon/focal prop.
2. **Rule of Thirds**: Position critical compositional intersections at coordinates $X \in \{0.33W, 0.66W\}$ and $Y \in \{0.33H, 0.66H\}$.
3. **Grounding & Dynamic Equilibrium**:
   - Grounded subjects must have a solid contact plane (e.g. $Y=930$ to $950$ on a $1024$ canvas).
   - Use double-layered radial ground shadows to anchor floating characters:
     ```xml
     <!-- Contact core shadow -->
     <ellipse cx="512" cy="940" rx="220" ry="20" fill="#000000" opacity="0.75" />
     <!-- Soft ambient bleed -->
     <ellipse cx="512" cy="940" rx="360" ry="32" fill="#000000" opacity="0.35" />
     ```
4. **Dynamic Asymmetry**: In side combat poses, counterbalance forward lunging limbs (legs and weapon arm) with trailing fluid elements (flowing scarf, cape, hair, rear arm) extending in the opposite direction.

---

## 2. Lighting Physics & Shading in Vector

Vector art achieves realism and drama through intentional lighting models:

```
     Key Light (Sun / Rim Source: 45° Top-Right)
                      \
                       \   [ Highlight Surface ]
                        ▼ ┌─────────────────────┐
                          │     Object Core     │
                        ▲ └─────────────────────┘
                       /   [ Shadow / Crease   ]
                      /
    Bounce Light (Ground reflection)
```

1. **Primary Key Light**:
   - Establish a definite angle (e.g. top-right angled down at $45^\circ$).
   - Apply thicker rim strokes ($2.5\text{ to }4.0\text{px}$) on surfaces facing the key light.
   - Apply thinner rim strokes ($1.0\text{ to }1.5\text{px}$) on secondary surfaces.
2. **Form Creases & Ambient Occlusion**:
   - Dark, saturated shadow cuts along fabric creases, joint bends, and armor folds.
   - For pure black silhouette styles, use charcoal crease tones (`#1B191A` or `#242222`) to separate overlapping black limbs without breaking the obsidian feel.
3. **Emissive Cores & Atmospheric Bloom**:
   - Real energy cores (laser blades, glowing eyes, magic glyphs) are never a single flat hue.
   - Structure glowing elements in three tiers:
     - **Core Center**: Blinding White (`#FFFFFF`).
     - **Inner Aura**: Highly saturated primary emissive (`#5CE1E6` cyan or `#FF5C5C` crimson).
     - **Outer Falloff**: Multi-stage Gaussian blur filter with generous filter bounding box (`x="-50%" y="-50%" width="200%" height="200%"`).

---

## 3. Style Archetypes Reference Guide

Universal SVG Studio supports any style. Below are reference guidelines for the five most prominent archetypes:

### 1. Obsidian Warrior / Cel-Shaded Neo-Shinobi
- **Concept**: Extreme graphic contrast, martial silhouette, neon/cyberpunk emissive energy.
- **Palette**:
  - Silhouette: `#000000` (Pure Obsidian Void)
  - Creases: `#1B191A` / `#242222`
  - Key Rim Stroke: `#85A3FC` & `#6E8BD8` (Electric Blue)
  - Emissive Core: `#5CE1E6` (Cyan Aura) with `#FFFFFF` core
  - Dynamic Accent: Crimson scarf gradient (`#0D0000` $\to$ `#3D0509` $\to$ `#8C1822` $\to$ `#A8242E`)
- **Shapes**: Razor-sharp angular vertices, faceted origami folds, trailing ribbons.

### 2. Editorial Metaphor / Vector Minimalist
- **Concept**: Sophisticated geometric abstractions, conceptual storytelling for editorial & tech publications.
- **Palette**: Monochromatic or analogous with one warm contrast punch (e.g. Slate `#2B3A4A`, Cream `#F4F1EA`, Ochre `#E0A96D`, Terracotta `#D45D3A`).
- **Shapes**: Perfect geometric primitives, generous negative space, zero outlines, subtle gradient grain.

### 3. Comic / Action 2D Game
- **Concept**: High-energy, bold hero proportions, dynamic perspective.
- **Palette**: High saturation, triadic color splits, bright specular glints.
- **Shapes**: Chunky black ink outlines (`stroke-width="3" to "6"`), angular cel-shading shadows, exaggerated perspective foreshortening.

### 4. Clean Corporate / Tech Diagram
- **Concept**: Trust, precision, system clarity, accessibility.
- **Palette**: Cool slate blues (`#0F172A`, `#1E293B`), tech teal (`#0EA5E9`), emerald success (`#10B981`), crisp white card fills (`#FFFFFF` with `#E2E8F0` border).
- **Shapes**: Rounded rectangles (`rx="6" to "12"`), clean orthogonal connectors with rounded corners, distinct hierarchical typography.

### 5. Flat Vector / Icon System
- **Concept**: Instant recognition at micro sizes ($16 \times 16$ to $48 \times 48$).
- **Palette**: 1 to 2 semantic colors.
- **Shapes**: Strict pixel-grid alignment, continuous uniform stroke width ($1.5\text{px}$ or $2\text{px}$), round stroke-caps and joins.
