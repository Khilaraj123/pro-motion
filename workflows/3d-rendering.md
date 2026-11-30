# 3D Rendering & Compositing Workflow

## 1. Architecture: The Hybrid Canvas Stack
`pro-motion` renders 3D elements inside a hardware-accelerated WebGL canvas powered by `@remotion/three` (`ThreeCanvas`) and sandwiches it between 2D UI and post-processing layers:

```
+-------------------------------------------------------+
|  Layer 3: 2D Post-Processing (FilmGrain, Vignette)   |  pointerEvents: none, zIndex: 20
+-------------------------------------------------------+
|  Layer 2: 2D HTML/SVG UI (EditorialTitle, Badges)    |  pointerEvents: none, zIndex: 10
+-------------------------------------------------------+
|  Layer 1: ThreeCanvas (WebGL 3D Meshes, Lights)       |  zIndex: 1
+-------------------------------------------------------+
|  Layer 0: Deep Background Color (#070B12 / #020204)  |  zIndex: 0
+-------------------------------------------------------+
```

---

## 2. ThreeCanvas Setup & Configuration
```tsx
import { ThreeCanvas } from '@remotion/three';

<ThreeCanvas
  width={1920}
  height={1080}
  gl={{
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
    toneMapping: THREE.ACESFilmicToneMapping,
    toneMappingExposure: 1.1,
  }}
>
  {/* Lighting, Environment, Objects, Camera */}
</ThreeCanvas>
```

---

## 3. Remotion CLI Render Pipeline

### Command
```bash
npx remotion render src/index.ts RotatingPlanet out/planet.mp4 --gl=angle
```

### Essential CLI Flags for 3D Renders:
- `--gl=angle` / `--gl=egl`: Enables hardware-accelerated GPU WebGL in headless Chrome/Puppeteer.
- `--concurrency=4`: Balance CPU thread usage with GPU memory limits.
- `--image-format=jpeg` or `--pixel-format=yuv420p`: Standard high-compatibility MP4 encoding.
- `--crf=18`: Visually lossless production quality.

---

## 4. Single-Frame Inspection
For rapid iteration without rendering full videos:
```bash
npx remotion still src/index.ts RotatingPlanet out/frame-150.png --frame=150
```
Inspect the output image to verify lighting, material specularities, and text alignment.
