# 01. Swiss / International Typographic Style

## Visual Characteristics
- **Rigid Mathematical Grids**: Clear vertical columns and horizontal baseline alignments.
- **Asymmetric Balance**: Heavy typographic masses balanced against disciplined negative space.
- **Graphic Elements**: Sharp 1px-2px divider lines, geometric bullets, high-contrast monochrome frames.
- **Restraint**: Zero decorative fluff, no gradients, minimal drop shadows. Pure graphic conviction.

## Suitable Use Cases
- Philosophy of software architecture, engineering manifestos, documentary essays, historical retrospectives.

## Color Palettes
- **Swiss Classic**:
  - Background: Cream `#F4F4F0` or Obsidian Black `#0F1012`
  - Text Dominant: `#121214` or Crisp White `#FAFAFA`
  - Accent: International Klein Blue `#002FA7` or Swiss Vermilion Red `#FF3000`
- **Monochrome Industrial**:
  - Deep Slate `#111217`, Concrete Grey `#71747E`, Pure White `#FFFFFF`, Caution Yellow `#F59E0B`

## Typography Recommendations
- Primary: `Inter`, `Helvetica Neue`, `Neue Haas Grotesk`
- Secondary / Monospace: `JetBrains Mono` for metadata tags
- Tracking: Tight tracking on hero display (`-0.03em`), wide tracking on labels (`+0.12em`)

## Animation Characteristics
- **Motion Tone**: Deliberate, mechanical, linear-damped, zero bounce.
- **Entrances**: Masked clip-path reveals (vertical slides from horizontal rules), instantaneous line drawings.
- **Pacing**: Steady rhythmic beats; elements lock into place with finality.

## Transition Techniques
- Horizontal / Vertical grid line wipes.
- Split screen sliding shutters.
- High-contrast color inversion flash (1 frame).

## Composition Rules
- Always anchor text to an underlying 8-column or 12-column grid.
- Keep at least 40% of the canvas empty.
- Every label has a coordinate indicator (e.g., `[FIG. 04 / MIDDLEWARE]`).

## Remotion Implementation Formula
```tsx
// Mask Reveal Component pattern
<div style={{ overflow: 'hidden' }}>
  <div style={{ transform: `translateY(${(1 - progress) * 100}%)` }}>
    <h1 style={{ fontFamily: 'Inter', fontWeight: 800 }}>SYSTEM ARCHITECTURE</h1>
  </div>
</div>
```
