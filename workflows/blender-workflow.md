# Blender Integration & Fallback Workflow

## 1. Architectural Philosophy: Blender as an Optional Enhancer
Blender is an **optional powerhouse**, never a hard blocker.
- If Blender is installed: The engine can invoke automated Python scripts to generate high-poly procedural meshes, run physics bake simulations, and export optimized `.glb` files.
- If Blender is NOT installed: The engine gracefully falls back to native Three.js procedural primitives and the pre-verified curated asset library.

---

## 2. Environment Detection Engine
The detection script checks system paths and environment variables:
```bash
node scripts/check-blender.js
```
The script evaluates:
1. Environment variable `BLENDER_PATH`
2. System `PATH`
3. Standard OS install paths:
   - Windows: `C:\Program Files\Blender Foundation\Blender *\blender.exe`
   - macOS: `/Applications/Blender.app/Contents/MacOS/Blender`
   - Linux: `/usr/bin/blender`, `/usr/local/bin/blender`, `/snap/bin/blender`

Runtime status is exported via:
```typescript
import { isBlenderAvailable, getBlenderStatus } from '../runtime/three';

const status = getBlenderStatus();
if (status.installed) {
  console.log(`Blender ${status.version} detected at ${status.path}`);
} else {
  console.log('Blender absent. Operating in 100% Three.js procedural fallback mode.');
}
```

---

## 3. Headless Scripting Standard (When Blender is Available)
When running Blender automation:
```bash
blender -b -P scripts/generate_mesh.py -- --output assets/3d/models/output.glb
```
### Essential Rules for Blender Scripts:
1. **Always run headless (`-b`)**: Never spawn GUI windows.
2. **Apply All Modifiers**: Subdivisions, Booleans, Bevels must be frozen before export.
3. **Export glTF 2.0 Binary (`.glb`)**:
   - `export_format='GLB'`
   - `export_apply=True`
   - `export_yup=True` (Convert Blender Z-up to Three.js Y-up)
   - `export_draco_mesh_compression_enable=True`
