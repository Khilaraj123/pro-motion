# 3D Motion Design Troubleshooting Guide

## 1. Dependency & Version Alignment

### Problem: `@react-three/fiber` peer dependency conflicts with React 18
- **Cause**: `@react-three/fiber` v9 requires React 19, whereas Remotion v4 is built on React 18.
- **Solution**: Install `@react-three/fiber@8.18.0` and `@react-three/drei@9.121.5`. These are the exact compatible LTS packages for React 18.
```bash
npm install three@0.160.0 @types/three@0.160.0 @react-three/fiber@8.18.0 @remotion/three@4.0.260 @react-three/drei@9.121.5
```

---

## 2. Rendering & WebGL Context

### Problem: `WebGL: CONTEXT_LOST_WEBGL` during `npx remotion render`
- **Cause**: Headless Chromium GPU memory saturation caused by high render concurrency.
- **Solution**:
  1. Add `--gl=angle` flag to command.
  2. Reduce concurrency: `--concurrency=2` or `--concurrency=1`.
  3. Reduce texture map sizes to 2048x2048 or lower.

### Problem: Dark / Black Scene Output
- **Cause**: Missing lights or camera positioned inside an object or facing away.
- **Solution**:
  1. Ensure a lighting rig is active: `<SpaceEnvironment />`, `<StudioEnvironment />`, or `<LightingRig />`.
  2. Check camera `basePos` and `lookAt`. Ensure camera is placed at `z > 3` looking at `[0, 0, 0]`.

---

## 3. Asset Loading & GLTF Errors

### Problem: `Error: Could not load <path>: Unexpected token < in JSON`
- **Cause**: The GLB file was served as a 404 HTML error page rather than binary data, or an invalid relative path was passed.
- **Solution**:
  1. Run `node scripts/validate-models.js` to verify file header magic bytes (`glTF`).
  2. Use Remotion's `staticFile()` helper when loading from `public/` or specify verified bundle imports.

### Problem: Model clipped or invisible
- **Cause**: Perspective camera `near` or `far` clipping planes are excluding the model geometry, or model scale is either microscopic (0.001) or planetary (10,000).
- **Solution**: Set camera bounds `<PerspectiveCamera makeDefault near={0.1} far={1000} position={[0, 1, 5]} />`. Normalize model scale using `scale={1.0}`.

---

## 4. Blender Automation Errors

### Problem: `scripts/check-blender.js` reports `[NOT INSTALLED]`
- **Cause**: Blender executable is not in system PATH or standard Program Files directories.
- **Behavior**: The engine automatically enables native Three.js procedural geometry fallbacks. No animations or builds will fail.
- **To Enable Blender**:
  1. Install Blender 3.6+ or 4.x.
  2. Set environment variable: `setx BLENDER_PATH "C:\Program Files\Blender Foundation\Blender 4.2\blender.exe"`
  3. Rerun `node scripts/check-blender.js`.
