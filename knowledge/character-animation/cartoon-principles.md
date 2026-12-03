# Cartoon & Character Animation Principles

> "Character appeal starts in the silhouette and comes alive through weight, clarity, and contrast."

---

## 1. Character Design, Silhouette & Proportions
- **Explanation**: Building characters from clear primary shapes (circle = approachable, square = dependable, triangle = energetic/edgy) with distinct head-to-body ratios (e.g., 2.5–3 heads for chibi/cartoon, 5–7 heads for stylized realistic).
- **Why it matters**: Strong shape language communicates personality before the character speaks or moves.
- **Practical use cases**: Explainer mascots, narrative shorts, brand characters.
- **Examples**: Round-shouldered friendly host (`CartoonParkDemo`) vs. sharp-angled athletic runner.
- **Common mistakes**: Uniform "noodle" proportions with no contrast between thick/thin or straight/curved lines.
- **Quality criteria**: Character is recognizable from pure black silhouette at 150px height.
- **Implementation in pro-motion**: Author layered SVGs with `universal-svg-skill/` and import via `SVGCharacterImporter` (`runtime/character/svgImporter.tsx`).

## 2. Cutout/Puppet Animation, Smear & Impact Frames
- **Explanation**: Articulated 2D rigs (`CharacterRig`) animated via hierarchical bone rotations and IK, enhanced by 1–2 frame smears during fast swings and high-contrast impact frames on collision.
- **Why it matters**: Prevents cutout rigs from looking stiff or mechanical.
- **Practical use cases**: Rapid hand gestures, comedic reactions, stylized impacts.
- **Examples**: Adding a 2-frame inverted-contrast flash or radial burst on a fist bump or stomp.
- **Common mistakes**: Leaving limbs stiffly locked at 0° or rotating only the forearm without moving the shoulder/torso.
- **Quality criteria**: Joints never detach; fast arcs feel snappy; character interactions (eye contact, prop handoffs) align in world space.
- **Implementation in pro-motion**: Use `CharacterAnimator`, `IKController`, and `AnimatedProp` (`runtime/character/` and `runtime/scene/`).

---

## References
- Blair, P. (1994). *Cartoon Animation*. Walter Foster.
- Bancroft, T. (2006). *Creating Characters with Personality*. Watson-Guptill.
- Pro-Motion `docs/character-engine.md`
