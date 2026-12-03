# Structured Creative Critique Checklist

> "Evaluate every render as a creative director, animator, cinematographer, sound designer, and editor."

---

## 1. The 5 Critique Dimensions
1. **Visual Design**: Balanced composition? Clear hierarchy? Readable typography? Harmonious colors (no unrequested purple)? Consistent visual identity?
2. **Animation**: Appropriate timing & spacing? Natural easing? Anticipation & follow-through where needed? Expressive characters? Mechanically believable? Free of unnecessary busyness?
3. **Cinematography**: Appropriate framing? Motivated camera movement? Viewer attention directed? Coherent transitions? Spatial/prop continuity maintained?
4. **Sound**: Effects synchronized (±2 frames)? Dialogue/VO clear? Music balanced/ducked? Free of excessive SFX spam? Intentional use of silence?
5. **Storytelling**: Message understandable? Scene communicates its intended idea? Appropriate pacing? Every shot contributes to the narrative?

## 2. Structured Critique Report Format
Every identified issue MUST be logged with:
- **Issue**: Concise title of the problem.
- **Dimension**: `visual-design` | `animation` | `cinematography` | `sound` | `storytelling`.
- **Severity**: `critical` | `major` | `minor`.
- **Explanation**: Why it hurts comprehension, aesthetics, or polish, citing frame numbers.
- **Suggested Correction**: Concrete fix.
- **Automatable**: `true` / `false` (whether code/preset adjustment can fix it automatically).

---

## References
- Pro-Motion `runtime/creative/critique.ts`
