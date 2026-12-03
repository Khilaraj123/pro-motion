# Art Direction, Design Systems & Creative Profiles

> "Establish the visual direction before writing a single frame of Remotion code."

---

## 1. Defining a Complete Visual Direction
A professional visual direction locks down 14 dimensions before production begins:
1. Art style
2. Color palette (60-30-10 tokens + semantic accents)
3. Typography (display, body, mono + scale)
4. Illustration style
5. Character design rules
6. Shape language (radii, strokes, geometry)
7. Composition rules (grid, safe zones, negative space)
8. Motion personality (snappy, editorial, playful, dramatic)
9. Animation timing (default spring/easing & stagger)
10. Transition language
11. Camera language
12. Lighting
13. Texture
14. Sound identity

## 2. Reusable Creative Profiles & Consistency
- **Explanation**: Saving visual directions as named JSON/TypeScript `CreativeProfile` presets in `profiles/` so multiple videos share an identical brand identity.
- **Rule**: Maintain strict consistency throughout a video unless a deliberate, motivated artistic shift is requested (e.g., flashback or problem-vs-solution contrast).
- **Implementation in pro-motion**: Use `runtime/creative/creativeProfiles.ts` (`loadCreativeProfile`, `saveCreativeProfile`, `BUILTIN_PROFILES`).

---

## References
- Pro-Motion `runtime/creative/creativeProfiles.ts`
- Pro-Motion `workflows/creative-direction.md`
