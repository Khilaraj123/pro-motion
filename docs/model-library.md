# 3D Model Library & Asset Catalog

## 1. Overview
The `pro-motion` engine provides a hybrid asset repository containing both **pre-verified binary GLB models** and **high-performance procedural geometry modules**.

All 3D assets are cataloged in [`assets/3d/manifest.json`](file:///d:/user/Skill/pro-motion/assets/3d/manifest.json) and validated by [`scripts/validate-models.js`](file:///d:/user/Skill/pro-motion/scripts/validate-models.js).

---

## 2. Verified GLB Models

| ID | Name | Category | File Size | Poly Count | License | Path |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `damaged-helmet` | Battle Damaged Astronaut Helmet | `space` | 3.7 MB | ~15,000 | CC-BY 4.0 | `assets/3d/models/space/damaged-helmet.glb` |
| `apollo-lunar-module` | NASA Apollo Lunar Module (LM) | `space` | 700 KB | ~38,000 | NASA CC0 | `assets/3d/models/space/apollo-lunar-module.glb` |
| `asteroid-bennu` | Near-Earth Asteroid 101955 Bennu | `space` | 322 KB | ~19,800 | NASA CC0 | `assets/3d/models/space/asteroid-bennu.glb` |
| `cesium-man` | Rigged Animated Human Character | `characters` | 479 KB | ~4,200 | CC-BY 4.0 | `assets/3d/models/characters/cesium-man.glb` |
| `fox-character` | Low-Poly Stylized Fox Mascot | `characters` | 159 KB | ~1,100 | CC-BY 4.0 | `assets/3d/models/characters/fox.glb` |
| `rigged-figure` | Anatomical Mannequin Figure | `characters` | 49 KB | ~1,250 | CC0 | `assets/3d/models/characters/rigged-figure.glb` |
| `rubber-duck` | Stylized Mascot Rubber Duck | `characters` | 118 KB | ~860 | SCEA Open | `assets/3d/models/characters/duck.glb` |
| `geometric-box` | Unit Cube Mesh | `abstract` | 1.6 KB | 12 | CC0 | `assets/3d/models/abstract/geometric-box.glb` |
| `box-animated` | Animated Morphing Cube | `abstract` | 11.7 KB | 24 | CC0 | `assets/3d/models/abstract/box-animated.glb` |
| `antique-camera` | Antique Studio Camera | `technology` | 19.7 MB | ~28,400 | CC-BY 4.0 | `assets/3d/models/technology/antique-camera.glb` |
| `hardware-lantern` | Industrial Telemetry Lantern | `technology` | 9.6 MB | ~4,680 | CC0 | `assets/3d/models/technology/hardware-lantern.glb` |
| `delivery-truck` | Commercial Transport Vehicle | `everyday-objects` | 437 KB | ~3,580 | CC-BY 4.0 | `assets/3d/models/everyday-objects/delivery-truck.glb` |

---

## 3. How to Load a GLB Model in Remotion
Use the type-safe `GLBModel` component from `runtime/three`:

```tsx
import { ThreeCanvas } from '@remotion/three';
import { GLBModel, StudioEnvironment, CinematicCamera } from '../../runtime/three';
import { staticFile } from 'remotion';

export const MyModelScene: React.FC = () => {
  return (
    <ThreeCanvas width={1920} height={1080}>
      <StudioEnvironment />
      <GLBModel
        path={staticFile('models/space/damaged-helmet.glb')}
        scale={1.5}
        position={[0, 0, 0]}
        rotation={[0, 0.4, 0]}
      />
      <CinematicCamera basePos={[0, 1.2, 5]} lookAt={[0, 0, 0]} />
    </ThreeCanvas>
  );
};
```

---

## 4. Built-in Procedural Geometries (Zero-Asset Fallback)
When working offline or seeking lightweight vector-like precision, use procedural components:

1. **`AnimatedPlanet`**: Multi-layer sphere with procedural landmass wireframe, oceanic core, and back-side atmosphere glow.
2. **`OrbitSystem3D`**: Multi-tier planetary orbital rings with inclined satellite bodies.
3. **`CPUVisualization`**: Multi-layer microchip architecture with Pin Grid Array, green PCB, silicon die, and nickel heat spreader.
4. **`ServerRack3D`**: 6-blade datacenter server chassis with deterministic blinking telemetry LEDs.
5. **`NetworkVisualization3D`**: Spherical hub-and-spoke node mesh with rotating data coordinates.
6. **`ProductShowcase3D`**: Turntable pedestal for clean product reveals.
7. **`MorphingObject3D`**: Deterministic shape morphing between cube and sphere.
