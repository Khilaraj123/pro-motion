# Camera Movement, Optics & Motivation

> "Never move the camera just because you can. Every camera move must be motivated by story, reveal, or subject motion."

---

## 1. Camera Movement Vocabulary
- **Dolly (Push-In / Pull-Back)**: Moving the camera physically closer (intimacy, focus, tension) or farther (reveal context, isolation). *Preferred over flat digital zoom in 3D!*
- **Truck (Lateral Track)**: Moving parallel to the scene; reveals parallax depth between foreground and background.
- **Pan / Tilt**: Rotating horizontally (pan) or vertically (tilt) from a fixed position to follow action or reveal scale.
- **Crane / Pedestal**: Vertical elevation change; grand reveals or transitioning from ground level to overview.
- **Orbit**: Revolving around a hero 3D product or character to showcase dimensionality.
- **Tracking / Follow**: Locking onto a moving subject (`followTarget` in `Camera2D` or `CharacterIn3DWorld`).

## 2. Lens Characteristics & Rack Focus
- **Wide-Angle (18–28mm / high FOV 65°+)**: Exaggerates depth and speed; great for dynamic action or vast environments.
- **Normal (35–50mm / FOV 45°–50°)**: Natural perspective; ideal for character acting and product showcases.
- **Telephoto (85–135mm / low FOV 22°–32°)**: Compresses background planes, isolates subject, shallow depth of field.
- **Rack Focus**: Shifting focal plane (or blur/opacity in 2D) from foreground element to background element to redirect attention without cutting.

## 3. Implementation in Pro-Motion
- 2D: `Camera2D`, `CameraDirector` (`runtime/scene/CameraSystem.tsx`).
- 3D: `OrbitCamera`, `CameraZoom`, `CameraPan`, `CinematicCamera` (`runtime/three/cameras/CameraSystems.tsx`).
- **Common mistakes**: Constant aimless floating/wobble; zooming fast on text while the user is reading it.
- **Quality criteria**: Camera settles cleanly before text must be read; movement speed matches scene emotional tempo.

---

## References
- Brown, B. (2016). *Cinematography: Theory and Practice*. Routledge.
- Pro-Motion `runtime/three/cameras/CameraSystems.tsx`
