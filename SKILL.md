---
name: pro-motion
description: >-
  Professional 2D, 3D, and hybrid motion graphics design system, illustration engine, and animation framework for Remotion.
  Use when asked to design, plan, script, illustrate, animate, or render high-production-value motion graphics videos,
  technical explainers, 3D product showcases, 3D space and physics simulations, exploded mechanical architectures,
  custom vector illustrations, kinetic typography, or animated social shorts in Remotion. Includes embedded universal-svg-skill,
  Three.js/R3F runtime, Blender detection bridge, and verified 3D asset manifest.
---

# Pro-Motion: Unified 2D, 3D & Hybrid Motion Design Engine

> **"Design before code. Motion with purpose. Every frame must justify its presence."**

`pro-motion` is a complete, modular **motion design system and engineering framework** built specifically for Remotion. It equips agents to translate user prompts into studio-grade animated videos with intentional visual styles, mathematical spring physics, custom vector illustrations, hardware-accelerated 3D WebGL scenes, and strict quality assurance.

---

## ⚠️ Core Design Directives

### 1. Strict Anti-Vibecoding & Anti-Purple Mandate
> [!CAUTION]
> **STRICT RULE**: Strictly avoid generic "vibecoded" UI tropes and cliché colors like **purple/violet** unless the user explicitly requests it.
> - **Never** default to purple glowing spheres, magenta gradient backdrops, or blurry floating cards.
> - **Always** choose context-authentic palettes:
>   - *Astrophysics / Space*: Deep Void Black (`#020204`), Solar Accretion Amber (`#FF6B00`, `#FFB700`), Relativistic Jet Cyan-White (`#00E5FF`, `#E0F7FA`), Star Dust Silver (`#94A3B8`).
>   - *Software / DevOps*: Terminal Emerald (`#10B981`), Blueprint Cyan (`#0284C7`), Safety Amber (`#F59E0B`), Obsidian Charcoal (`#0B0F17`).
>   - *Industrial Hardware / Product*: Polished Titanium (`#CBD5E1`), Matte Graphite (`#1E293B`), Electric Sky (`#38BDF8`).
>   - *Editorial / Swiss*: International Klein Blue (`#002FA7`), Vermilion Red (`#FF3000`), Pure White (`#FFFFFF`).

### 2. Phased Workflow & User Approval Protocol
> [!IMPORTANT]
> When creating illustration-driven animations (e.g. *"Imagine a 20-second clip about black holes using custom illustrations"*), **work in phases**:
> 1. **Phase 1**: Concept, visual direction & storyboard.
> 2. **Phase 2**: Vector asset & layer generation (using embedded `universal-svg-skill/`).
> 3. 🛑 **MANDATORY CHECKPOINT**: **STOP and ask the user for approval** on the vector assets, layer breakdown, and color palette before writing any Remotion code!
> 4. **Phase 3**: Write Remotion scene & animation code.
> 5. **Phase 4**: Render & inspect.

### 3. Strict Deterministic Clock Synchronization
> [!IMPORTANT]
> All 2D and 3D animations MUST be strictly deterministic pure functions of `useCurrentFrame()`.
> Never use unconstrained real-time loops like `requestAnimationFrame` or mutable `delta` accumulators in 3D scenes.

---

## 🎯 2D vs. 3D vs. Hybrid Decision Matrix

When approaching a motion graphics project, select the appropriate medium based on narrative goals:

| Scenario | Best Approach | Recommended Components | Presets |
| :--- | :--- | :--- | :--- |
| **Code / Software / Data Pipeline** | **2D Vector** | `MiddlewareStack`, `NetworkPipeline`, `CodeBlock`, `BrowserWindow` | `terminalMinimal`, `swissEditorial` |
| **Editorial / Kinetic Typography** | **2D Typography** | `EditorialTitle`, `KineticHeadline`, `MetricBadge`, `SlideIn` | `swissEditorial`, `monochrome` |
| **Explainer with Custom Art** | **2D Illustration** | `VectorScene`, `CharacterRig`, `ParallaxEnvironment`, `SVGAnimator` | `warmEditorial`, `boldContemporary` |
| **Hardware / Microprocessor / Rack** | **3D Simulation** | `ServerRack3D`, `CPUVisualization`, `ExplodedView`, `LightingRig` | `technicalInfrastructure`, `cinematicProduct` |
| **Astrophysics / Celestial Mechanics** | **3D Space** | `AnimatedPlanet`, `OrbitSystem3D`, `SpaceEnvironment`, `ParticleField3D` | `spaceScience` |
| **Product Industrial Design** | **3D Showcase** | `GLBModel`, `ProductShowcase3D`, `StudioEnvironment`, `CinematicCamera` | `cinematicProduct`, `chromeMetallic` |
| **Complex Technical Explainer** | **Hybrid 2D/3D** | `ThreeDWithText`, `ThreeDWithAnnotations`, `ThreeDExplainerScene` | Hybrid 2D Overlay + 3D Core |

---

## The 6 Major Systems

```
+-------------------------------------------------------------------------------------------------+
|                                        PRO-MOTION AGENT                                         |
+-------------------------------------------------------------------------------------------------+
|  1. CREATIVE DIRECTOR      |  2. 2D MOTION DESIGN ENGINE |  3. 3D & THREE.JS RUNTIME            |
|  - Prompt Deconstruction   |  - 13 Curated Visual Styles |  - Remotion ThreeCanvas WebGL Stack  |
|  - 2D/3D/Hybrid Routing    |  - Embedded universal-svg   |  - Camera, Lighting & Environments   |
|  - Phased User Approval    |  - 24 Developer Tech Logos  |  - Procedural Geometry Fallbacks     |
+----------------------------+-----------------------------+--------------------------------------+
|  4. DESIGN SYSTEM & PRESETS|  5. SCULTA, BLENDER & ASSETS  |  6. QUALITY ASSURANCE                |
|  - Anti-Vibecoding Palettes|  - Sculta Headless 3D / 2.5D |  - Binary GLB & SVG Validators       |
|  - 10 3D Visual Presets    |  - Blender CLI Detection     |  - TypeScript Zero-Error Guarantee   |
|  - Kinetic Typography Presets- Verified GLB Manifest.json  |  - Lossless Headless Rendering     |
+-------------------------------------------------------------------------------------------------+
```

---

## 3D & Hybrid Component Library

Import directly from `runtime/three` and `runtime/hybrid` (or barrel `components`):

### Basic 3D Objects (`runtime/three/components/BasicObjects.tsx`)
- `<FloatingObject>`: Sinusoidal levitation & frame-synchronized rotation.
- `<RotatingObject>`: Deterministic 3-axis continuous rotation.
- `<AnimatedSphere>`: Procedural sphere with metalness, roughness, and wireframe options.
- `<AnimatedCube>`: Procedural box with custom dimensions and materials.
- `<TorusObject>`: Procedural torus / ring for accretion disks and orbit portals.
- `<ParticleField3D>`: 3D point cloud field for stars, dust, and particle halos.
- `<GLBModel>`: Type-safe glTF/GLB loader with auto-centering, caching, and fallback mesh.
- `<ModelViewer>`: Standalone 3D canvas stage with studio lighting and turntable controls.

### Cameras (`runtime/three/cameras/CameraSystems.tsx`)
- `<CameraController3D>`: Base camera with target tracking, FOV, and clip planes.
- `<OrbitCamera>`: Frame-synchronized spherical orbit around a target.
- `<CameraZoom>`: Push-in / pull-out camera move with Remotion easing.
- `<CameraPan>`: Linear 3D panning across coordinate axes.
- `<CinematicCamera>`: Combined orbit, zoom, and subtle procedural micro-shake.

### Environments & Lighting (`runtime/three/environments/EnvironmentSystems.tsx`)
- `<LightingRig>`: 3-point light array (Key, Fill, Rim) with configurable intensities.
- `<SpaceEnvironment>`: Deep cosmic void with high-intensity directional sun and cold rim glow.
- `<StudioEnvironment>`: Soft commercial product lighting with floor shadow receiver.
- `<AbstractEnvironment>`: Ground coordinate grid lines with volumetric depth.

### Specialized Procedural Geometries (`runtime/three/geometry/SpecializedGeometry.tsx`)
- `<AnimatedPlanet>`: Procedural planet with landmass wireframe, ocean base, and Rayleigh rim glow.
- `<OrbitSystem3D>`: Multi-tier orbital system with planetary paths and orbiting satellites.
- `<ExplodedView>`: Animates hierarchical parts separating along 3D explosion vectors.
- `<CPUVisualization>`: Microchip substrate, silicon die, and nickel heat spreader.
- `<ServerRack3D>`: 6-unit datacenter rack with active blade and deterministic LED status.
- `<NetworkVisualization3D>`: Hub-and-spoke rotating 3D network node cluster.
- `<ProductShowcase3D>`: Rotating turntable pedestal for physical and abstract products.
- `<MorphingObject3D>`: Deterministic geometry morphing between cube and sphere.

### Hybrid 2D/3D Components (`runtime/hybrid/HybridComponents.tsx`)
- `<ThreeDWithText>`: 3D WebGL background canvas with 2D kinetic typography overlay.
- `<ThreeDWithAnnotations>`: Floating 2D callout pins tracking 3D coordinates.
- `<ThreeDWithSVGOverlay>`: 3D scene embedded inside an interactive SVG browser frame.
- `<ThreeDExplainerScene>`: Complete stage with editorial titles, 3D canvas, and metric badges.

---

## 10 3D Visual Design Presets (`presets/3d/presets.ts`)

1. **`spaceScience`**: Deep space void (`#020204`), stellar cyan (`#38BDF8`), high contrast rim lighting.
2. **`technicalInfrastructure`**: Datacenter obsidian (`#06090E`), emerald telemetry (`#10B981`), blueprint grid.
3. **`cinematicProduct`**: Luxury studio dark slate (`#0B0F17`), titanium speculars, soft shadow floor.
4. **`glassmorphism`**: Deep navy, frosted glass transmission (`roughness: 0.15`), delicate rim glow.
5. **`stylizedEducational`**: Accessible high-contrast educational palette, vibrant accents, crisp geometry.
6. **`minimal`**: Stark architectural monochrome, sharp directional shadows, zero decorative noise.
7. **`chromeMetallic`**: High-specular mirror reflection (`metalness: 0.98`), titanium and gold accents.
8. **`lowPoly`**: Flat-shaded faceted geometry, pastel-saturated hues, playful educational tone.
9. **`isometric3D`**: Orthographic projection, 30° axonometric view, clean schematic clarity.
10. **`abstractGeometric`**: Parametric shapes, dynamic camera sweeps, mathematical elegance.

---

## Curated 3D Model Library

Pre-verified binary models stored in `assets/3d/models/` and cataloged in `assets/3d/manifest.json`:
- **Space**:
  - `damaged-helmet.glb`: 3.7 MB, CC-BY 4.0 (Battle-damaged astronaut helmet)
  - `apollo-lunar-module.glb`: 700 KB, NASA CC0 (Apollo Lunar Module spacecraft)
  - `asteroid-bennu.glb`: 322 KB, NASA CC0 (Near-Earth Asteroid 101955 Bennu)
- **Characters**:
  - `cesium-man.glb`: 479 KB, CC-BY 4.0 (Rigged animated human character)
  - `fox.glb`: 159 KB, CC-BY 4.0 (Low-poly stylized animated fox mascot)
  - `rigged-figure.glb`: 49 KB, CC0 (Anatomical rigged mannequin)
  - `duck.glb`: 118 KB, SCEA Open (Stylized rubber duck mascot)
- **Technology & Hardware**:
  - `antique-camera.glb`: 19.7 MB, CC-BY 4.0 (Studio optical camera hardware)
  - `hardware-lantern.glb`: 9.6 MB, CC0 (Industrial telemetry lantern)
- **Abstract & Everyday**:
  - `geometric-box.glb`: 1.6 KB, CC0 (Geometric minimal cube)
  - `box-animated.glb`: 11.7 KB, CC0 (Animated mechanical cube)
  - `delivery-truck.glb`: 437 KB, CC-BY 4.0 (Commercial transport vehicle)

*Verification tool: `node scripts/validate-models.js` (validates `glTF` magic bytes).*  
*Asset acquisition guide: [workflows/3d-asset-acquisition.md](workflows/3d-asset-acquisition.md)*

---

## SVG Asset Creation (`universal-svg-skill`)

> [!IMPORTANT]
> Whenever the user asks to create SVG assets—or whenever `pro-motion` needs custom SVG characters, illustrations, diagrams, icons, logos, or layered animation graphics—**always read and use [`universal-svg-skill/SKILL.md`](universal-svg-skill/SKILL.md)**.

- **Specializations**: `character-design.md`, `animation-assets.md`, `illustration.md`, `diagrams-and-infographics.md`, `icons-and-logos.md`, `ui-graphics.md` inside `universal-svg-skill/specializations/`.
- **Validation & Preview**: Run `universal-svg-skill/scripts/validate_svg.py`, `check_ids.py`, `check_references.py`, `inspect_bounds.py`, and `render_preview.py` alongside `node scripts/validate-assets.js`.
- **Workflow**: [workflows/svg-asset-creation.md](workflows/svg-asset-creation.md)

---

## Sculta 3D & 2.5D Asset Generation (`/sculta`) & Blender Bridge

- **Custom 3D & 2.5D Models (`/sculta`)**: When a 3D or 2.5D scene/video requires custom 3D models not present in `assets/3d/manifest.json` (mechanical parts, gears, enclosures, lofts, pipes, extruded 2.5D shapes, `text3d`, stylized props, or multi-part assemblies), use **Sculta** (`sculta` MCP or `npx -y sculta-3d`) to generate strict watertight (`WT=ok NM=0`) `.glb` assets with PBR materials and 4-view `.png` previews, validate with `node scripts/validate-models.js`, and load via `<GLBModel>` or `HybridScene`.
  - Workflow: [workflows/sculta-3d-modeling.md](workflows/sculta-3d-modeling.md)
- **Blender Detection**: [`scripts/check-blender.js`](scripts/check-blender.js) checks `BLENDER_PATH`, system `PATH`, and standard OS install locations.
- **Status API**: [`runtime/three/blender-bridge.ts`](runtime/three/blender-bridge.ts) provides runtime queries.
- **Blender is Optional**: When absent, use **Sculta** for custom watertight `.glb` models, procedural Three.js geometry, and verified GLB assets.
- Workflow: [workflows/blender-workflow.md](workflows/blender-workflow.md)

---

## Working Compositions in `src/Root.tsx`

Run `npx remotion preview` or `npx remotion render` on any composition:

### 2D Compositions
1. **`GoVerticalExplainer`** (10s, 9:16): Vertical motion graphics with custom Go Gopher and concurrency channels.
2. **`BlackHoleExplainer`** (20s, 16:9): Custom SVG illustration explainer of Sagittarius A* (Zero purple).
3. **`RedisExplainer`** (15s, 16:9): High-throughput technical performance explainer.
4. **`HttpRequestExplainer`** (30s, 16:9): ASP.NET Core request pipeline traversal.
5. **`TransitionShowcase`** (4s, 16:9): Match cuts, shutters, and push transitions.

### 3D & Hybrid Compositions
6. **`RotatingPlanet`** (10s, 16:9): 3D space scene with procedural terrestrial exoplanet, axial tilt, and Rayleigh scattering.
7. **`AbstractProduct`** (10s, 16:9): Floating geometric objects with metallic & glass materials, studio lighting, and typography.
8. **`TechnicalInfrastructure`** (10s, 16:9): 3D datacenter server rack with animated status LEDs, network visualization, and 2D telemetry.
9. **`ExplodedCpu`** (10s, 16:9): Microprocessor layers separating in 3D space, camera zooming through layers, annotations, reassembly.
10. **`HybridSpace`** (10s, 16:9): 2D orbital schematic vector cross-fading into real-time 3D orbital mechanics.

### Character Animation, Rigging & Hybrid 2D/3D Compositions
11. **`CartoonParkDemo`** (10s, 16:9): Cartoon character walking, waving, and talking with timed viseme lip-sync in a 2D park.
12. **`AnimeActionDemo`** (10s, 16:9): Anime-inspired character with facial expressions, animate-on-2s, speed lines, and `CameraDirector`.
13. **`ParallaxCityWalkDemo`** (10s, 16:9): Character walking across a 5-plane parallax 2D city.
14. **`CharacterIn3DCityDemo`** (10s, 16:9): Articulated 2D character walking inside a 3D city with perspective-synced camera tracking.
15. **`Mascot3DProductDemo`** (10s, 16:9): 2D mascot interacting with a 3D product turntable.
16. **`MultiSceneContinuityDemo`** (12s, 16:9): Multi-scene continuity with carried prop and 5 transitions (`wipe`, `parallax`, `zoom`, `object-driven`, `cross-dissolve`).
17. **`ImportedSVGRigDemo`** (10s, 16:9): Layered SVG imported via `SVGCharacterImporter`, inspected with `RigEditorPreview`, and animated.

---

## Character Animation, Rigging & Camera Engine

- **Rigging & SVG Import** (`runtime/character/`):
  - `Character`, `CharacterRig`, `CharacterPart`, `CharacterPose`, `CharacterAction`, `CharacterAnimator`, `IKController`, `CharacterPath`
  - `FacialAnimator`, `LipSyncAnimator` (6 expressions, deterministic blink, viseme cues)
  - `SVGCharacterImporter`, `SVGPartExtractor`, `RigEditorPreview`, and CLI `node scripts/import-svg-character.js <input.svg> <name>`
  - 17 deterministic actions (`idle`, `walk`, `run`, `jump`, `fall`, `wave`, `point`, `talk`, `think`, `laugh`, `cry`, `nod`, `shakeHead`, `lookAround`, `sit`, `stand`, `turnAround`) across 6 styles (`anime`, `cartoon`, `educational`, `cutout`, `motion-comic`, `hybrid`).
- **Camera & Scene Continuity** (`runtime/scene/`):
  - `Camera2D`, `Camera3D`, `CameraDirector` (12 cinematic shot presets)
  - `SceneDirector`, `SceneTransition` (12 seekable transitions), `AnimatedProp`
- **2D Characters in 3D Worlds** (`runtime/hybrid/`):
  - `HybridScene`, `CharacterIn3DWorld` (`overlay`, `billboard`, `svg-plane`)

---

## Creative Intelligence & Professional Production System

`pro-motion` integrates a modular creative knowledge base (`knowledge/INDEX.md`) and TypeScript production engine (`runtime/creative/`) so every video is directed with industry principles across animation, motion graphics, character/anime craft, cinematography, visual design, sound design, storytelling, and 3D production:

- **Context-Aware Knowledge Retrieval**: Never load the entire `knowledge/` directory at once. Run `node scripts/query-knowledge.js --query "<scene description>"` (or call `queryKnowledge()` in `runtime/creative/knowledgeIndex.ts`) to retrieve only the relevant discipline modules.
- **Principle Application Engine** (`runtime/creative/principleEngine.ts`): Use `recommendPrinciples(context)` and the 10-question `SceneCreativeBrief` (`validateSceneBrief`) to translate principles into per-scene decisions without mechanically applying every principle everywhere.
- **Reusable Creative Profiles** (`runtime/creative/creativeProfiles.ts`, `profiles/`): Lock down 14 visual/motion/sound direction tokens across videos using built-in profiles (`technical-explainer`, `swiss-editorial`, `anime-action`, `cartoon-character`, `cinematic-3d-product`, `space-science`) or custom profiles via `node scripts/creative-profile.js`.
- **Cinematography Intent Library** (`runtime/creative/cinematography.ts`): Select `CameraDirector` shots by storytelling intent (`selectShotForIntent`, `buildCameraCueFromIntent`) rather than decorative camera motion.
- **Quality & Production Profiles** (`runtime/creative/productionProfiles.ts`): Support `fast`, `standard`, and `premium` quality levels via `resolveProductionProfile(level, constraints)`, adapting cleanly to hardware/Blender availability.
- **Structured Creative Critique** (`runtime/creative/critique.ts`): Always inspect rendered frames and playback—never code alone—and audit Visual Design, Animation, Cinematography, Sound, and Storytelling with `buildCritiqueReport()`.

---

## Comprehensive Documentation

- [Creative Knowledge Base Index](knowledge/INDEX.md)
- [Creative Direction & Production Profiles Workflow](workflows/creative-direction.md)
- [Sound Design & Synchronization Workflow](workflows/sound-design.md)
- [Quality Assurance & Structured Critique Workflow](workflows/quality-assurance.md)

- [Character Engine Reference](docs/character-engine.md)
- [Character Rigging & SVG Import Workflow](workflows/character-rigging.md)
- [Character Animation & Facial Workflow](workflows/character-animation.md)
- [Camera Direction & Scene Continuity Workflow](workflows/camera-and-scenes.md)
- [3D Architecture Guide](docs/3d-architecture.md)
- [3D Model Library & Catalog](docs/model-library.md)
- [3D Troubleshooting Guide](docs/troubleshooting.md)
- [SVG Asset Creation Workflow (universal-svg-skill)](workflows/svg-asset-creation.md)
- [Sculta 3D & 2.5D Modeling Workflow](workflows/sculta-3d-modeling.md)
- [3D Asset Acquisition Workflow](workflows/3d-asset-acquisition.md)
- [3D Asset Generation Workflow](workflows/3d-asset-generation.md)
- [Blender Integration Workflow](workflows/blender-workflow.md)
- [3D Animation & Determinism Workflow](workflows/3d-animation.md)
- [3D Rendering & Compositing Workflow](workflows/3d-rendering.md)
- [3D Performance Optimization Guide](workflows/performance-optimization.md)
