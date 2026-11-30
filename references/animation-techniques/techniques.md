# Animation Techniques Library

This reference details the mechanics of how elements move in Remotion across 10 functional categories.

---

## 1. Typography Techniques
- **Stagger Reveal**: Characters, words, or lines animate sequentially with a frame delay (`frame - index * delay`).
- **Tracking Reveal**: Expanding or contracting `letter-spacing` during fade-in to add breath and gravity.
- **Masked Slide**: Text translates from behind an `overflow: hidden` bounding box or CSS `clip-path: inset(...)`.
- **Typewriter**: String sliced frame-by-frame based on frame count: `text.slice(0, Math.floor(frame * charsPerFrame))`.

## 2. Entrance Techniques
- **Scale Spring Reveal**: Scale from `0.6` to `1.0` with micro-overshoot (`1.05`) using Remotion `spring()`.
- **Clip-Path Wipe**: Revealing shapes via `polygon()` or `circle(0% -> 100%)`.
- **Directional Slide**: Sliding into position along X or Y axis with high-damping spring.
- **Blur Dissolve**: Interpolating `filter: blur(12px -> 0px)` combined with opacity `0 -> 1`.

## 3. Exit Techniques
- **Directional Wipe**: Card slides out in the direction of data flow (e.g. exiting rightwards towards next node).
- **Scale Dissolve**: Shrinking down to `0.8` while blurring out to `8px`.
- **Disintegration / Dissolve**: Rapid fade with slight scale-up (evaporation metaphor).

## 4. Transitions
- **Match Cut**: Transforming an object from Scene A into an object of similar shape/position in Scene B.
- **Shape Wipe**: A circle, diagonal bar, or rectangle scales up to fill the screen and then recedes.
- **Camera Push-Through**: Camera zooms through an aperture into a new scale layer.

## 5. Spatial & Depth Techniques
- **Parallax Layering**: Shifting background at `0.2x`, midground at `1.0x`, and foreground at `1.8x` during camera travel.
- **3D Card Tilt**: Utilizing `perspective: 1200px` and `rotateX`, `rotateY` driven by mouse or frame timeline.
- **Orbiting Satellite**: Trigonometric circular paths: `x = cx + r * Math.cos(angle)`, `y = cy + r * Math.sin(angle)`.

## 6. Motion Physics
- **Anticipation**: Backward hitch of `-10px` for 4 frames before accelerating forward 300px.
- **Overshoot & Settle**: Element passes target position by 5-10% before gently rebounding back.
- **Impact Flash**: Adding a 1-frame brightness filter or white glow flash when two nodes collide or lock.

## 7. Technical & Diagram Techniques
- **SVG Stroke Tracing**: Animating `strokeDashoffset` from `pathLength` down to `0`.
- **Data Packet Travel**: Moving a glowing circle along an SVG path using `getPointAtLength(progress * totalLength)`.
- **Node Connection Bloom**: When a connection path reaches a target node, the node's rim border lights up.

## 8. Visual Effects (VFX)
- **Film Grain Overlay**: SVG `<filter>` with `<feTurbulence>` animated via seed offset.
- **Emissive Bloom**: Layered CSS `drop-shadow()` filters producing neon radiance.
- **Scanline Mesh**: Repeating linear gradient background overlay simulating CRT or digital rastering.

## 9. Data Techniques
- **Smooth Number Rolling**: Using easing or springs to calculate current integer with localized digit formatting.
- **Bar Growth**: Animating `transform: scaleY(...)` from origin `bottom` or animating height directly.
- **Progress Ring**: SVG circle with `strokeDasharray` and `strokeDashoffset = perimeter * (1 - progress)`.

## 10. Storytelling Techniques
- **Russian Doll Zoom**: Zooming into a component to reveal its internal architecture (macro to micro).
- **Split-Screen Parallelism**: Showing client request on left, server pipeline on right, synced in real time.
- **State Transformation**: Changing node color, icon, and label in-place when a payload is validated.
