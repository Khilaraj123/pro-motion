# Cinematographic Composition & Depth

> "Composition is the art of arranging elements so the eye lands on the story without effort."

---

## 1. Rule of Thirds, Symmetry & Asymmetry
- **Rule of Thirds**: Placing focal subjects along 1/3 or 2/3 grid intersections creates natural balance and breathing room ("lead room" in front of moving/looking subjects).
- **Symmetry**: Center-framing conveys monumentality, order, power, or architectural precision (e.g., Swiss editorial title cards, 3D product hero shots).
- **Asymmetry**: Dynamic tension, contrast between large negative space and a sharp focal cluster.

## 2. Leading Lines, Negative Space & Focal Hierarchy
- **Leading Lines**: Roads, bus traces, architectural edges, or eye-lines pointing directly toward the focal subject.
- **Negative Space**: Uncluttered canvas around the subject; gives typography room to breathe and elevates perceived production value.
- **Depth & Perspective**: Separating Foreground (blurred/darkened frame), Midground (sharp hero), and Background (parallax/atmospheric haze) planes.

## 3. Implementation in Pro-Motion
- Use `ParallaxLayer` (`presets/camera/ParallaxLayer.tsx`) for multi-plane 2D depth and `VirtualCamera` / `Camera2D` for lead-room framing.
- **Common mistakes**: Crowding all four corners; placing a speaking character looking off the *nearest* edge instead of into open frame space.
- **Quality criteria**: Clear foreground/midground/background separation; generous negative space around headlines.

---

## References
- Block, B. (2020). *The Visual Story*. Routledge.
- Pro-Motion `presets/camera/ParallaxLayer.tsx`
