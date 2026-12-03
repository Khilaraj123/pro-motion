# Shot Continuity, Screen Direction & Match Cuts

> "Continuity keeps the audience inside the world; breaking it accidentally snaps them out."

---

## 1. Screen Direction & The 180-Degree Rule
- **Screen Direction**: If a character or data packet travels Left-to-Right in Shot A, it must continue Left-to-Right in Shot B unless a turn is explicitly shown.
- **180-Degree Rule**: Keep the camera on one side of the invisible action axis between two conversing characters or interacting nodes so their relative left/right positions stay consistent.

## 2. Blocking, Match Cuts & Scene Continuity
- **Blocking**: Planning where characters, props, and UI nodes stand and move in 3D/2D space before placing cameras.
- **Match Cuts**: Cutting between two visually similar shapes, colors, or motion vectors (e.g., a spinning wheel -> a rotating 3D planet) to bridge scenes seamlessly.
- **Prop & State Continuity**: Carried props (`AnimatedProp`), lighting mood, and color tokens must persist across cuts (`MultiSceneContinuityDemo`).

## 3. Implementation in Pro-Motion
- Use `SceneDirector`, `SceneTransition`, and `AnimatedProp` (`runtime/scene/SceneSystem.tsx`).
- **Common mistakes**: Flipping character facing direction across a cut without motivation; dropping a carried prop between scenes.
- **Quality criteria**: Spatial map remains mentally consistent across every cut.

---

## References
- Katz, S. D. (1991). *Film Directing Shot by Shot*. Michael Wiese Productions.
- Pro-Motion `workflows/camera-and-scenes.md`
