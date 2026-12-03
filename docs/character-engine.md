# Character Animation, Rigging & Hybrid 2D/3D Engine Reference

## Architecture Summary
- **`runtime/character/`**:
  - `types.ts`: Rig bones, constraints, poses, facial states, visemes, style profiles, action configs.
  - `ik.ts`: `solveTwoBoneIK()` analytical 2-bone IK solver & `clampJointAngle()`.
  - `actions.ts`: 17 deterministic action presets, 6 style profiles, `interpolatePose()`, `blendPoses()`, `evaluateActions()`.
  - `facial.ts`: `resolveFacialState()`, `computeDeterministicBlink()`, `evaluateLipSync()`.
  - `CharacterComponents.tsx`: `Character`, `CharacterRig`, `CharacterPart`, `CharacterPose`, `CharacterAction`, `CharacterAnimator`, `FacialAnimator`, `LipSyncAnimator`, `AnimationClip`, `AnimationBlend`, `IKController`, `CharacterPath`.
  - `svgImporter.tsx`: `parseLayeredSVG()`, `SVGCharacterImporter`, `SVGPartExtractor`, `RigEditorPreview`.
- **`runtime/scene/`**:
  - `CameraSystem.tsx`: `Camera2D`, `Camera3D`, `CameraDirector`.
  - `SceneSystem.tsx`: `SceneDirector`, `SceneTransition` (12 transition types), `AnimatedProp`.
- **`runtime/hybrid/CharacterIn3D.tsx`**:
  - `HybridScene`, `CharacterIn3DWorld`, `projectWorldToScreen()`.

## Troubleshooting
- **Character limbs detach or rotate awkwardly**: Check `pivot` coordinates in `rig.json` and ensure `constraints: { minAngle, maxAngle }` are set on elbow/knee/torso bones.
- **Flat SVG won't articulate**: Run `node scripts/import-svg-character.js` and verify `warnings` output. Separate limbs into named `<g>` groups in Inkscape.
- **2D character misaligned in 3D scene**: Ensure `cameraPosition` and `cameraFov` passed to `<CharacterIn3DWorld>` match `<Camera3D>` inside `threeContent`.
