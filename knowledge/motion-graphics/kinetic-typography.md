# Kinetic Typography & Motion Hierarchy

> "Every movement in motion graphics must guide comprehension, never compete with it."

---

## 1. Motion Hierarchy
- **Explanation**: Ordering *when* and *how* elements animate so the viewer's eye reads primary headline -> supporting visual -> secondary metadata in sequence.
- **Why it matters**: Simultaneous entrances force the viewer to scan randomly and miss the core message.
- **Practical use cases**: Explainer title cards, UI feature callouts, product spec reveals.
- **Examples**: Background frame enters at `f=0`, hero headline at `f=4`, supporting metric at `f=10`, micro-caption at `f=16`.
- **Common mistakes**: Animating 6 elements at `f=0` with identical `spring()` configs; animating decorative background lines louder than the headline.
- **Quality criteria**: Viewers naturally read the intended focal order on first watch without eye fatigue.
- **Implementation in pro-motion**: Use `TextStagger`, `KineticHeadline`, and `Sequence` offsets of 3–8 frames (`presets/typography/`).

## 2. Kinetic Typography & Readability
- **Explanation**: Animating text position, scale, tracking, mask, or weight to reinforce meaning and vocal cadence while preserving legibility.
- **Why it matters**: Text in video is ephemeral; if it moves while the viewer is trying to read it, comprehension drops.
- **Practical use cases**: Narrated hooks, quote callouts, rhythmic lyric/caption emphasis, technical term highlights.
- **Examples**: Mask-reveal up from baseline (`MaskReveal`) over 12 frames with `easeOutExpo`, followed by a static 45+ frame hold for reading.
- **Common mistakes**: Continuous bobbing/floating on body text; excessive blur or rotation during reading; text exiting before 1.5s hold.
- **Quality criteria**: All body text stays readable (`>= 24px` at 1080p) and remains settled for at least `1.5 * fps` frames.
- **Implementation in pro-motion**: Combine `MaskReveal` / `KineticHeadline` with `Title Safe` margins (`>= 96px` from frame edges).

---

## References
- Krasner, J. (2013). *Motion Graphic Design: Applied History and Aesthetics*. Focal Press.
- Pro-Motion `presets/typography/`
