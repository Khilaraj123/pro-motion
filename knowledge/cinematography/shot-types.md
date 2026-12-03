# Shot Sizes, Framing & Camera Angles

> "Every shot size answers a different question: Wide = *Where are we?* Medium = *What is happening?* Close-up = *How does it feel?*"

---

## 1. Shot Sizes & Framing Vocabulary
- **Extreme Wide Shot (EWS) / Establishing**: Subject is small in a vast environment. Sets scale, geography, and isolation.
- **Wide Shot (WS)**: Full subject/character head-to-toe or full system architecture visible with surrounding context.
- **Medium Shot (MS)**: Waist-up character or core subsystem; ideal for action + dialogue + gesture readability.
- **Close-Up (CU)**: Face/head or single UI module/hardware component; isolates emotion or critical detail.
- **Extreme Close-Up (ECU)**: Eyes, microchip die, button click; maximum tension or micro-detail.
- **Over-the-Shoulder (OTS)**: Framed past a foreground character/object toward the target; establishes spatial relationship and perspective.
- **Point-of-View (POV)**: Camera acts as the subject's eyes; builds empathy and immersion.

## 2. Camera Angles & Psychological Meaning
- **Eye-Level**: Neutral, objective, relatable (standard explainers, UI walkthroughs).
- **Low-Angle** (looking up): Confers power, scale, heroism, or intimidation.
- **High-Angle** (looking down): Confers vulnerability, overview clarity, or detachment.
- **Top-Down / Bird's-Eye**: Architectural/schematic clarity (maps, network topologies).
- **Dutch / Canted**: Subtle tilt (`5°–15°`) signaling tension, instability, or kinetic action.

## 3. Implementation in Pro-Motion
- Use `CinematicShotPreset` in `runtime/scene/CameraSystem.tsx` (`establishing`, `wide`, `medium`, `close-up`, `extreme-close-up`, `over-the-shoulder`, `top-down`) and `CINEMATOGRAPHY_PRESETS` in `runtime/creative/cinematography.ts`.
- **Common mistakes**: Cutting between two nearly identical shot sizes (e.g., MS to slightly tighter MS = jump cut); using Dutch angles in calm tutorials.
- **Quality criteria**: Adjacent cuts change shot size by at least one clear step (e.g. WS -> MS -> CU).

---

## References
- Mercado, G. (2010). *The Filmmaker's Eye*. Focal Press.
- Pro-Motion `runtime/scene/CameraSystem.tsx`
