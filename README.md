# Pro-Motion 🎬

> **Professional 2D, 3D & Hybrid Motion Design Engine for Remotion and Autonomous AI Agents.**  
> *"Design before code. Motion with purpose. Every frame must justify its presence."*

[![Remotion](https://img.shields.io/badge/Remotion-v4.0.260-blue?style=flat-square&logo=remotion)](https://www.remotion.dev/)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.160.0-black?style=flat-square&logo=three.js)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 🌟 Overview

**`pro-motion`** is a unified motion graphics design system and animation runtime built specifically for programmatic video creation in **Remotion**. It bridges high-precision 2D vector animation, custom SVG illustration pipelines, and hardware-accelerated **Three.js / React Three Fiber** 3D WebGL scenes into one deterministic, timeline-synchronized production framework.

Designed for motion designers, software engineers, and autonomous AI agents, `pro-motion` replaces chaotic "vibecoded" animations with structured design tokens, mathematical spring physics, and production-tested editorial layouts.

---

## ⚡ What Can This Engine Do?

### 1. 2D Technical Architecture Explainers
- **Middleware & Pipeline Traversals**: Multi-stage nested request diagrams (e.g., ASP.NET Core HTTP lifecycle, Redis caching latency).
- **Code & Terminal Presentations**: Real-time syntax-highlighted code typing, CLI execution frames, and interactive browser mockups.
- **Data Visualizations**: Synchronized SVG bar charts, circular telemetry donuts, and metric status badges.

### 2. Illustration-Driven Motion Design
- **Custom Vector Artwork**: Integrated with the embedded `universal-svg-skill` to generate layered vector scenes from scratch.
- **Multi-Plane Parallax Environments**: Deep cinematic camera drift across layered foregrounds, midgrounds, and atmospheric backdrops.
- **Astrophysics & Scientific Motion**: Accretion disks, relativistic plasma jets, photon rings, and orbital particle physics without generic assets.

### 3. Hardware-Accelerated 3D Motion Graphics
- **Procedural 3D Geometry**: Zero-asset procedural generators for celestial planets with Rayleigh scattering, datacenter server racks with blinking LEDs, and multi-tier orbital systems.
- **Exploded Mechanical Assemblies**: Animated layer separation along 3D explosion vectors (e.g., Microprocessor IHS, silicon die, organic substrate, LGA pins).
- **Verified GLB Model Library**: 12 pre-verified binary `.glb` assets from NASA and Khronos Group (spacecraft, asteroids, rigged characters, camera hardware).

### 4. Hybrid 2D/3D Compositions
- **Schematic-to-Physical Crossfades**: Seamless morphing from 2D vector orbital schematics into real-time 3D celestial physics.
- **Spatial 2D Callouts**: 2D telemetry pills and editorial labels anchored to 3D world coordinates.
- **3D Viewport Framing**: 3D WebGL scenes embedded inside polished 2D browser windows, mobile viewports, or editorial slides.

### 5. Kinetic Typography & Social Shorts
- **Vertical 9:16 Video**: Optimized for YouTube Shorts, Reels, and TikTok (e.g., 10-second Go programming concurrency short).
- **Editorial Swiss Typography**: Strict 12-column layouts, animated rule dividers, and high-impact kinetic headline reveals.

---

## 🛡️ Core Directives & Standards

### 🚫 1. Strict Anti-Vibecoding (Zero Cliché Purple)
Generic AI videos often suffer from "vibecoding": lazy glowing purple cards, pastel magenta gradients, and illegible neon blur. **`pro-motion` strictly bans default purple**:
- **Astrophysics / Space**: Deep Void Black (`#020204`), Accretion Amber (`#FF6B00`), Jet Cyan (`#00E5FF`), Star Silver (`#94A3B8`).
- **Software / DevOps**: Terminal Emerald (`#10B981`), Blueprint Cyan (`#00ADD8`), Safety Amber (`#F59E0B`), Slate Charcoal (`#0B0F17`).
- **Industrial Product**: Polished Titanium (`#CBD5E1`), Matte Graphite (`#1E293B`), Electric Sky (`#38BDF8`).
- **Editorial / Swiss**: International Klein Blue (`#002FA7`), Vermilion Red (`#FF3000`), Pure White (`#FFFFFF`).

### ⏱️ 2. Pure Deterministic Clock Synchronization
Remotion renders videos frame-by-frame. Traditional 3D engines relying on `requestAnimationFrame` or mutable `delta` time fail in headless rendering pipelines.
> **All rotations, camera paths, spring transitions, and particle updates in `pro-motion` are pure mathematical functions of `useCurrentFrame()`.**

### 🔄 3. Blender as an Optional Enhancer
Blender is an **optional enhancer, never a hard dependency**.
- If Blender is installed: Automated headless scripts can bake high-poly physics and export custom models.
- If Blender is absent: The engine automatically switches to native Three.js procedural geometry and curated GLBs without failing.

---

## 📂 Project Structure

```
pro-motion/
├── assets/
│   ├── 3d/
│   │   ├── environments/         # Lighting & ambient world presets (environments.json)
│   │   ├── materials/            # PBR material definitions (materials.json)
│   │   ├── models/               # Verified binary .glb 3D models (NASA, Khronos)
│   │   │   ├── space/            # Apollo Lunar Module, Asteroid Bennu, Helmet
│   │   │   ├── characters/       # CesiumMan, Fox, RiggedFigure, Duck
│   │   │   ├── technology/       # Antique Camera, Industrial Lantern
│   │   │   ├── abstract/         # Geometric Box, Animated Mechanical Cube
│   │   │   └── everyday-objects/ # Delivery Transport Truck
│   │   ├── textures/             # 3D PBR maps (PCB, Carbon Fiber, Brushed Metal)
│   │   └── manifest.json         # Machine-readable catalog of 3D models
│   ├── logos/                    # 24 Developer & Cloud SVG logos
│   ├── illustrations/            # Custom vector illustrations (Black Hole, etc.)
│   └── textures/                 # 2D overlays (Blueprint Grid, Dot Matrix, Scanlines, Vignette)
├── components/                   # Core 2D & Illustration Remotion components
├── runtime/
│   ├── three/                    # Three.js & React Three Fiber 3D runtime
│   │   ├── components/           # BasicObjects, GLBModel, FloatingObject
│   │   ├── cameras/              # CinematicCamera, OrbitCamera, CameraPan, Zoom
│   │   ├── environments/         # SpaceEnvironment, StudioEnvironment, Environment3D
│   │   ├── geometry/             # AnimatedPlanet, CPUVisualization, ServerRack3D
│   │   ├── materials/            # PBRMaterial component & MaterialLibrary
│   │   └── blender-bridge.ts     # System Blender detection & fallback bridge
│   └── hybrid/                   # ThreeDWithText, ThreeDWithAnnotations, ExplainerScene
├── presets/
│   ├── 3d/                       # 10 Curated 3D Visual Presets
│   └── animation/                # 2D Kinetic typography & transitions (SlideIn, ScaleReveal)
├── examples/
│   ├── 3d/                       # 3D compositions (RotatingPlanet, AbstractProduct, ServerRack, CPU)
│   ├── hybrid/                   # Hybrid 2D/3D compositions (HybridSpaceExample)
│   ├── go-vertical-demo/         # 10s Vertical (9:16) Go Explainer
│   ├── blackhole-demo/           # 20s Custom SVG Black Hole Explainer
│   └── redis-demo/               # 15s Technical Performance Explainer
├── templates/                    # Production-ready starter templates
├── workflows/                    # Step-by-step engineering workflows
├── docs/                         # Architecture, model catalog, and troubleshooting guides
└── scripts/                      # Validation and automation utilities
```

---

## 🚀 Quick Start

### 1. Installation

Clone the repository and install dependencies:
```bash
git clone https://github.com/your-username/pro-motion.git
cd pro-motion
npm install
```

### 2. Verify Your Setup

Run the validation suite to ensure assets, models, and TypeScript types compile cleanly:
```bash
# Check TypeScript compilation (0 errors guaranteed)
npx tsc --noEmit

# Validate all 12 binary 3D GLB models
node scripts/validate-models.js

# Validate all 53 SVG assets & textures
node scripts/validate-assets.js

# Check Blender availability and active fallback mode
node scripts/check-blender.js
```

### 3. Launch Remotion Studio

Preview all compositions interactively with timeline scrubbing and live reload:
```bash
npx remotion preview
```

### 4. Render Video Headless

Render any composition to a broadcast-ready MP4 file:
```bash
# Render the 3D Rotating Planet scene (1920x1080 @ 30fps)
npx remotion render src/index.ts RotatingPlanet out/planet.mp4 --gl=angle

# Render the 10s Vertical Go short (1080x1920 @ 30fps)
npx remotion render src/index.ts GoVerticalExplainer out/go-short.mp4

# Render a single still preview image at frame 150
npx remotion still src/index.ts ExplodedCpu out/cpu-frame-150.png --frame=150
```

---

## 🎬 Built-in Example Compositions

All compositions are registered in [`src/Root.tsx`](file:///d:/user/Skill/pro-motion/src/Root.tsx):

| ID | Resolution | Duration | FPS | Description |
| :--- | :--- | :--- | :--- | :--- |
| **`GoVerticalExplainer`** | 1080x1920 (9:16) | 10s (300f) | 30 | Vertical motion graphics explainer of Go concurrency and goroutines. |
| **`BlackHoleExplainer`** | 1920x1080 (16:9) | 20s (600f) | 30 | Illustration-driven documentary of Sagittarius A* (Zero purple). |
| **`RedisExplainer`** | 1920x1080 (16:9) | 15s (450f) | 30 | Technical benchmark explainer of Redis in-memory throughput vs Disk. |
| **`HttpRequestExplainer`** | 1920x1080 (16:9) | 30s (900f) | 30 | Deep-dive architectural walkthrough of ASP.NET Core request pipeline. |
| **`TransitionShowcase`** | 1920x1080 (16:9) | 4s (120f) | 30 | Demonstration of shutter transitions, zoom-pushes, and match cuts. |
| **`RotatingPlanet`** | 1920x1080 (16:9) | 10s (300f) | 30 | Procedural 3D terrestrial exoplanet, axial tilt, and Rayleigh scattering. |
| **`AbstractProduct`** | 1920x1080 (16:9) | 10s (300f) | 30 | Floating titanium & glass geometric objects with studio lighting. |
| **`TechnicalInfrastructure`** | 1920x1080 (16:9) | 10s (300f) | 30 | 3D datacenter server rack with blinking LEDs and network node mesh. |
| **`ExplodedCpu`** | 1920x1080 (16:9) | 10s (300f) | 30 | Microprocessor layers separating in 3D space with tracking annotations. |
| **`HybridSpace`** | 1920x1080 (16:9) | 10s (300f) | 30 | 2D vector orbital schematic cross-fading into real-time 3D dynamics. |

---

## 🧩 Reusable Component Library

Import directly from `components` or `runtime/three`:

```tsx
import { ThreeCanvas } from '@remotion/three';
import {
  AnimatedPlanet,
  SpaceEnvironment,
  CinematicCamera,
  ParticleField3D,
  PBRMaterial,
} from 'runtime/three';
import { EditorialTitle, MetricBadge } from 'components';
import { KineticHeadline } from 'presets';
```

### 3D Runtime Components (`runtime/three`)
- **`<AnimatedPlanet>`**: Procedural multi-layer planet with ocean core, landmass wireframe, and atmosphere rim.
- **`<OrbitSystem3D>`**: Multi-tier orbital system with planetary paths and orbiting satellites.
- **`<CPUVisualization>`**: Microchip package with substrate, silicon die, and nickel heat spreader.
- **`<ServerRack3D>`**: 6-blade datacenter server rack with active unit telemetry and blinking status LEDs.
- **`<NetworkVisualization3D>`**: 3D hub-and-spoke rotating data node cluster.
- **`<GLBModel>`**: Type-safe binary glTF loader with auto-centering, scaling, and procedural fallback mesh.
- **`<CinematicCamera>`**: Camera container combining dynamic orbit, push zoom, and subtle handheld micro-shake.
- **`<SpaceEnvironment>` & `<StudioEnvironment>`**: Turnkey lighting rigs for deep cosmic void and product stages.
- **`<PBRMaterial>`**: Declarative standard/physical material wrapper powered by `materials.json`.

### 2D & Hybrid Components (`components` & `runtime/hybrid`)
- **`<ThreeDWithText>`**: Hardware-accelerated 3D WebGL background with 2D kinetic typography overlay.
- **`<ThreeDWithAnnotations>`**: Spatial 2D callout pins tracking 3D coordinates.
- **`<ThreeDExplainerScene>`**: Full stage with editorial header, 3D viewport, and metric badges.
- **`<VectorScene>`**: Multi-layer SVG composition container with depth indexing.
- **`<ParallaxEnvironment>`**: Multi-plane vector background with camera drift.
- **`<MiddlewareStack>`**: Russian-doll middleware pipeline for request cycle explainers.
- **`<BrowserWindow>` & `<TerminalWindow>`**: Polished UI window mockups with traffic light controls.
- **`<EditorialTitle>` & `<MetricBadge>`**: Swiss architectural headline and status pills.

---

## 🎨 3D Visual Presets (`presets/3d/presets.ts`)

`pro-motion` includes 10 pre-configured 3D style presets:
1. **`spaceScience`**: Deep space void (`#020204`), stellar cyan (`#38BDF8`), solar directional key beam.
2. **`technicalInfrastructure`**: Datacenter obsidian (`#06090E`), emerald telemetry (`#10B981`), blueprint grid.
3. **`cinematicProduct`**: Luxury studio dark slate (`#0B0F17`), titanium speculars, soft shadow floor.
4. **`glassmorphism`**: Deep navy, frosted glass transmission (`roughness: 0.15`), delicate rim glow.
5. **`stylizedEducational`**: High-contrast educational palette, vibrant accents, clean geometric shapes.
6. **`minimal`**: Stark architectural monochrome, sharp directional shadows, zero decorative noise.
7. **`chromeMetallic`**: High-specular mirror reflection (`metalness: 0.98`), titanium and gold accents.
8. **`lowPoly`**: Flat-shaded faceted geometry, pastel-saturated hues, playful tone.
9. **`isometric3D`**: Orthographic projection, 30° axonometric view, clean schematic clarity.
10. **`abstractGeometric`**: Parametric shapes, dynamic camera sweeps, mathematical elegance.

---

## 🤖 Guide for AI Agents

When acting as an AI assistant (Antigravity, Claude, ChatGPT) working with `pro-motion`:

1. **Read the Master Skill Guide**:
   Consult [`SKILL.md`](file:///d:/user/Skill/pro-motion/SKILL.md) for the 2D vs. 3D vs. Hybrid decision framework.
2. **Mandatory Phased Workflow for Custom Illustrations**:
   When prompted to create an illustration-driven animation (e.g. *"Create a 20-second clip about black holes"*):
   - **Phase 1**: Define concept, visual palette, and scene storyboard.
   - **Phase 2**: Generate vector SVG layers (using the embedded `universal-svg-skill`).
   - 🛑 **STOP & ASK FOR APPROVAL**: Present the SVG assets and color palette to the user before writing Remotion code!
   - **Phase 3**: Write Remotion compositions and animations.
   - **Phase 4**: Render still previews and full video.
3. **Strict Aesthetic Compliance**:
   Never introduce purple neon widgets, violet glow cards, or generic gradient blobs unless explicitly instructed by the user.

---

## 📚 Documentation & Guides

- [3D Architecture Guide](docs/3d-architecture.md)
- [3D Model Library & Catalog](docs/model-library.md)
- [3D Troubleshooting Guide](docs/troubleshooting.md)
- [3D Asset Acquisition Workflow](workflows/3d-asset-acquisition.md)
- [3D Asset Generation Workflow](workflows/3d-asset-generation.md)
- [Blender Integration Workflow](workflows/blender-workflow.md)
- [3D Animation & Determinism Workflow](workflows/3d-animation.md)
- [3D Rendering & Compositing Workflow](workflows/3d-rendering.md)
- [Performance Optimization Guide](workflows/performance-optimization.md)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).  
Sample 3D models and textures are licensed under CC0, CC-BY 4.0, NASA Public Domain, and SCEA Shared Source as detailed in [`assets/3d/manifest.json`](file:///d:/user/Skill/pro-motion/assets/3d/manifest.json).
