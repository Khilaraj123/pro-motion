# Video Motion Accessibility & Legibility Standards

> "Premium design is inclusive design. Unreadable or seizure-inducing motion graphics fail by definition."

---

## 1. Photosensitive Epilepsy & Flashing Rules

Web & broadcast video standards (ITU-R BT.1702 and WCAG 2.3.1) dictate:
- **Flashing Threshold**: No more than **3 flashes per second** in any 1-second window.
- **Glitch Effects**: Digital glitch effects must NOT toggle between full black (`#000000`) and pure white (`#FFFFFF`) across adjacent frames. Instead, modulate chromatic aberration or shift RGB channels slightly with an opacity cap of `0.35`.
- **Strobe Strobing**: Avoid high-frequency strobe lights on full-screen backgrounds.

---

## 2. Contrast Ratios for Video Displays

Video compression (H.264/H.265 chroma subsampling 4:2:0) severely degrades fine color contrast.

- **Primary Text on Background**: Contrast ratio must exceed **4.5:1** (WCAG AA) and ideally **7:1** (WCAG AAA).
- **Subtitles & Captions**: Always place captions inside a semi-transparent dark pill container (`background: rgba(10, 15, 25, 0.85)`) or give text a crisp 2px drop-shadow:
  ```css
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
  ```
- **Diagram Lines & Connectors**: Stroke width must be at least `2px` (ideally `2.5px` to `3px`). Thin 1px lines will shimmer, alias, and disappear during YouTube/Twitter compression.

---

## 3. Motion Sickness & Vestibular Disorder Safeguards

Excessive parallax, intense camera shake, or spinning horizons induce motion sickness in sensitive viewers.

- **Controlled Camera Damping**: When panning or zooming, use critically damped springs (`damping >= 24`). Avoid underdamped oscillation on camera scales.
- **Stable Horizon**: Avoid camera tilts (`rotateZ`) exceeding `3deg` to `5deg` in explainer videos unless going for a deliberate extreme brutalist aesthetic.
- **Center-Point Anchoring**: Maintain a stable visual anchor in the center of the frame during rapid background parallax shifts.
