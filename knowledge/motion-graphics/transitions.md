# Graphic Transitions, Masking & Morphing

> "A transition is a bridge of meaning, not a showcase of effects."

---

## 1. Graphic Transitions & Visual Continuity
- **Explanation**: Connecting two scenes through shared geometry, color, motion direction, or masked wipes so the cut feels inevitable.
- **Why it matters**: Unmotivated cuts break immersion; overly flashy transitions distract from the message.
- **Practical use cases**: Moving from an overview diagram into a detailed subsystem, or from 2D schematic to 3D model.
- **Examples**: A circular node in Scene A expands to fill the screen and becomes the background of Scene B (match-cut expansion).
- **Common mistakes**: Using random 3D cube flips or glitch wipes between unrelated topics.
- **Quality criteria**: The viewer's eye stays anchored on the shared subject across the transition.
- **Implementation in pro-motion**: Use `SceneTransition` (`runtime/scene/SceneSystem.tsx`) with `wipe`, `zoom`, `parallax`, `object-driven`, or `cross-dissolve`.

## 2. Masking, Reveals & Shape Morphing
- **Explanation**: Using `clip-path`, SVG `<mask>`, or `overflow: hidden` containers to reveal elements cleanly, and interpolating SVG path points (`ShapeMorph`) to transform one concept into another.
- **Why it matters**: Clean masked reveals feel architectural and intentional; morphing visually proves conceptual transformation.
- **Practical use cases**: Chart bar growth, text wiping out from behind a rule line, icon-to-icon state changes.
- **Examples**: A padlock icon morphing into a checkmark to signify verified authentication.
- **Common mistakes**: Morphing paths with mismatched point counts without normalization, causing tangled knots.
- **Quality criteria**: Masks have crisp edges; morphs preserve silhouette clarity at the 50% midpoint.
- **Implementation in pro-motion**: Use `MaskReveal` (`presets/entrances/MaskReveal.tsx`) and `ShapeMorph` (`presets/compositions/ShapeMorph.tsx`).

---

## References
- Shaw, A. (2015). *Design for Motion*. Focal Press.
- Pro-Motion `references/transitions/transitions-guide.md`
