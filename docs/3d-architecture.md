# 3D & Hybrid Motion Engine Architecture

## 1. Architectural Overview
The `pro-motion` 3D engine integrates hardware-accelerated 3D graphics into programmatic Remotion motion design pipelines. It unites:
- **Remotion Core (`remotion`)**: Deterministic frame scheduler, timeline composition, and video compilation.
- **Three.js & React Three Fiber (`three`, `@react-three/fiber`, `@remotion/three`)**: Declarative scene graphs, WebGL shaders, camera projections, and lighting.
- **Drei Utilities (`@react-three/drei`)**: GLTF/GLB loading, standard geometry generators, and spatial helpers.
- **2D Design System (`components/`, `presets/`)**: Kinetic typography, SVG schematics, technical metric callouts, and film post-processing.

```
+-----------------------------------------------------------------------------------+
|                              Remotion Timeline                                    |
|                  (useCurrentFrame(), interpolate(), spring())                     |
+-----------------------------------------------------------------------------------+
        |                                                           |
        v                                                           v
+-------------------------------+                   +-------------------------------+
|     2D Graphic Stack          |                   |     3D WebGL Stack            |
| (EditorialTitle, MetricBadge, |                   | (ThreeCanvas, SpaceEnv,       |
|  SVG Trajectories, Overlays)  |                   |  AnimatedPlanet, Models)      |
+-------------------------------+                   +-------------------------------+
        \                                                           /
         \----------------------------+----------------------------/
                                      v
                      +-------------------------------+
                      |   Composited Frame Buffer     |
                      |   (Final 1920x1080 / 1080x1920)|
                      +-------------------------------+
```

---

## 2. Directory Structure
```
pro-motion/
├── assets/
│   └── 3d/
│       ├── manifest.json                  # Machine-readable asset catalog
│       └── models/                        # Curated verified GLB models
│           ├── space/
│           ├── technology/
│           ├── abstract/
│           ├── everyday-objects/
│           └── characters/
├── runtime/
│   ├── three/
│   │   ├── blender-bridge.ts              # Blender detection and fallback bridge
│   │   ├── components/BasicObjects.tsx    # Spheres, Cubes, Torus, GLB Loader
│   │   ├── cameras/CameraSystems.tsx      # Orbit, Pan, Zoom, Cinematic Shake
│   │   ├── lighting/                      # Dynamic lighting systems
│   │   ├── environments/                  # Space, Studio, Abstract environments
│   │   └── geometry/SpecializedGeometry.tsx # Planet, Orbit, Exploded CPU, Server Rack
│   └── hybrid/
│       ├── HybridComponents.tsx           # Text overlays, Annotations, SVG frames
│       └── index.ts
├── presets/
│   └── 3d/
│       ├── presets.ts                     # 10 curated 3D design presets
│       └── index.ts
├── examples/
│   ├── 3d/                                # Examples 1 - 4
│   └── hybrid/                            # Example 5
└── scripts/
    ├── check-blender.js                   # CLI Blender detector
    ├── download-assets.js                 # Automated GLB downloader
    └── validate-models.js                 # Binary GLB header validator
```

---

## 3. Strict Determinism Principle
Remotion works by scrubbing and rendering discrete, static frames. Traditional 3D engines rely on `requestAnimationFrame` and variable `delta` time, which produces non-deterministic rendering errors and audio desynchronization.

In `pro-motion`:
- **Every transform is calculated from `frame`**:
  `const rotationY = frame * speed;`
- **Interpolations use `interpolate(frame, [inStart, inEnd], [outStart, outEnd])`**:
  Guarantees identical pixel output regardless of machine rendering speed.
- **Springs are anchored to frame offsets**:
  `spring({ frame: frame - delay, fps, config: { damping, stiffness } })`

---

## 4. Anti-Vibecoding Aesthetic Enforcement
To maintain professional, high-end production standards:
- **Zero Default Purple / Neon Pink**: Strict ban on default AI cyber-violet cliches unless specifically requested by the user.
- **Deep Technical Palettes**: Dark slate (`#0B0F17`), deep cosmic navy (`#020204`, `#030712`), crisp cyan accents (`#00ADD8`), emerald metrics (`#10B981`), and amber warnings (`#F59E0B`).
- **Balanced Typographic Hierarchy**: Technical figures (`FIG. 01`), editorial headlines (`Inter` / `Space Grotesk`), and monospace telemetry data.
