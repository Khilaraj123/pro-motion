# Motion Composition, Shape Language & 2D/3D Hybrids

> "Avoid unnecessary motion. Every movement should have a visual, narrative, or informational purpose."

---

## 1. Shape Language & Balance
- **Explanation**: Using geometric primitives (circles = friendly/organic, squares = stable/structural, triangles = dynamic/directional) consistently across UI, icons, and backgrounds.
- **Why it matters**: Unified shape language makes disparate elements look like they belong to the same world.
- **Practical use cases**: Brand systems, icon sets, abstract background motifs, infographic containers.
- **Examples**: Rounded `16px` cards + circular nodes + pill badges for a friendly consumer app vs. sharp `0px` corners + hairline grids for Swiss editorial.
- **Common mistakes**: Mixing sharp brutalist corners with bubbly rounded icons in the same scene.
- **Quality criteria**: Border radii, stroke weights, and corner treatments match across all components.
- **Implementation in pro-motion**: Define `shapeLanguage` tokens in a `CreativeProfile` (`runtime/creative/creativeProfiles.ts`).

## 2. Abstract Motion & 2D/3D Hybrid Graphics
- **Explanation**: Combining crisp 2D vector typography/annotations with 3D WebGL depth (`ThreeDWithText`, `ThreeDWithAnnotations`, `HybridScene`).
- **Why it matters**: 3D communicates spatial architecture and physicality; 2D communicates exact labels and metrics cleanly.
- **Practical use cases**: Hardware exploded views with 2D callouts, orbital mechanics with 2D telemetry, 2D characters in 3D environments.
- **Examples**: `ExplodedCpu` composition—3D silicon layers separating while 2D callout lines track each layer.
- **Common mistakes**: Rendering tiny 3D text in WebGL (blurry/aliased) instead of crisp 2D DOM/SVG overlays.
- **Quality criteria**: 2D overlays stay razor-sharp and locked to 3D focal points without cluttering the silhouette.
- **Implementation in pro-motion**: Use `runtime/hybrid/HybridComponents.tsx` and `runtime/hybrid/CharacterIn3D.tsx`.

---

## References
- Pro-Motion `runtime/hybrid/HybridComponents.tsx`
- Pro-Motion `references/visual-styles/INDEX.md`
