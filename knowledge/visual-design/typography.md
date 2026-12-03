# Typography, Font Pairing & Video Readability

> "In motion, type has 2–4 seconds to be read—clarity beats cleverness every time."

---

## 1. Font Pairing & Role Separation
- **Explanation**: Pairing a high-character **Display/Header** typeface with a clean, neutral **Body/UI** sans-serif (and optionally a **Monospace** face for code/telemetry). Never use more than 2–3 font families in one video.
- **Why it matters**: Establishes instant visual hierarchy and brand tone.
- **Practical use cases**:
  - *Technical / DevOps*: `Space Grotesk` (Display) + `Inter` (Body) + `JetBrains Mono` (Code).
  - *Editorial / Swiss*: `Helvetica Neue` / `Plus Jakarta Sans` + `Newsreader` (Serif accent).
- **Common mistakes**: Pairing two decorative display fonts; using thin hairlines (`font-weight: 200`) that shimmer under video compression.
- **Quality criteria**: Minimum `font-weight: 400` for body; clear scale jump (`1.5x–2.5x`) between headline and body.

## 2. Video Readability & Safe Zones
- **Explanation**: Keeping all critical text inside the 90% Title Safe Zone (`>= 96px` margin on 1920x1080) and sizing body text `>= 24px` (`>= 18px` for code labels) so mobile viewers can read comfortably.
- **Implementation in pro-motion**: Load bundled fonts from `assets/fonts/` or `@remotion/google-fonts`; cross-check `knowledge/typography-guide.md`.

---

## References
- Lupton, E. (2010). *Thinking with Type*. Princeton Architectural Press.
- Pro-Motion `knowledge/typography-guide.md`
