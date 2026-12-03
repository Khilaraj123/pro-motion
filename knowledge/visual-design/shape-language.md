# Shape Language, Illustration Styles, Texture & Lighting

> "Texture and lighting turn flat vector geometry into a tactile world."

---

## 1. Shape Language & Illustration Styles
- **Explanation**: Maintaining consistent corner geometry, stroke weights, and proportion rules across all characters, props, and UI cards within a project.
- **Why it matters**: Mixing flat-stroke icons with photorealistic 3D renders or sketchy hand-drawn lines breaks visual cohesion unless intentionally framed as a hybrid contrast.
- **Practical use cases**: Selecting one of the 13 curated styles in `references/visual-styles/INDEX.md` or authoring custom SVG scenes in `universal-svg-skill/`.

## 2. Texture, Lighting & Material Appearance
- **Explanation**: Adding subtle tactile warmth (`FilmGrain`, paper noise, brushed metal roughness, soft ambient occlusion, rim lighting) to eliminate sterile digital flatness.
- **Examples**:
  - 2D: Subtle `FilmGrain` (`presets/effects/FilmGrain.tsx`) at 3–5% opacity + directional drop shadows.
  - 3D: 3-point `LightingRig` (`Key`, `Fill`, `Rim`) + calibrated `roughness` and `metalness` in `MaterialLibrary.tsx`.
- **Common mistakes**: Over-using `GlowPulse` neon blooms until text blurs; `metalness: 1, roughness: 0` with no environment map (renders black!).
- **Quality criteria**: Materials read clearly (matte vs. glossy vs. glass) and lighting separates subject from background.

---

## References
- Pro-Motion `references/visual-styles/INDEX.md`
- Pro-Motion `presets/effects/`, `runtime/three/materials/MaterialLibrary.tsx`
