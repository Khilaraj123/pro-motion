# Color Theory, Harmony, Contrast & Accessibility

> "Color is a communication system before it is decoration."

---

## 1. Color Harmony & The 60-30-10 Rule
- **Explanation**: Allocate ~60% to dominant neutral canvas (background/void), ~30% to secondary structural surfaces (cards, panels, environment), and ~10% to high-saturation semantic accents (focal actions, alerts, hero highlights).
- **Why it matters**: Prevents rainbow visual fatigue and makes focal elements pop effortlessly.
- **Practical use cases**: Every `CreativeProfile` palette definition.
- **Examples**: Deep Obsidian `#0B0F17` (60%) + Slate Surface `#161F30` (30%) + Electric Cyan `#00D2FF` / Emerald `#10B981` (10%).
- **Common mistakes**: Using 4+ competing saturated neon colors; defaulting to generic purple/violet gradients (violates Pro-Motion's Anti-Vibecoding rule).
- **Quality criteria**: Squinting at a frame reveals clear figure-ground separation and one unmistakable accent hierarchy.

## 2. Contrast & Accessibility (WCAG)
- **Explanation**: Maintaining `>= 4.5:1` contrast ratio for body text (`>= 3:1` for large headlines and UI icons) against dynamic or textured backgrounds, plus never relying on color alone without shape/label cues.
- **Why it matters**: Compressed video playback on mobile screens destroys low-contrast grey-on-dark text.
- **Implementation in pro-motion**: Verify contrast in `CreativeProfile` tokens and cross-check `knowledge/accessibility.md` and `knowledge/color-theory.md`.

---

## References
- Albers, J. (2013). *Interaction of Color*. Yale University Press.
- W3C WCAG 2.1 Contrast Guidelines: [https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
