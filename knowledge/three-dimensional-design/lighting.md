# 3D Lighting, Mood & Volumetric Depth

> "Lighting defines form, depth, and emotional mood more than geometry alone."

---

## 1. Three-Point Lighting & Environmental Rigs
- **Key Light**: Primary directional/spot light (`45°` off-axis, slightly elevated) casting the main shadow and defining volume.
- **Fill Light**: Softer, cooler/warmer opposite light (`25–40%` of key intensity) preventing pure black dead shadows.
- **Rim / Back Light**: Crisp edge highlight separating the hero silhouette from the dark background.
- **Volumetric & Atmospheric Depth**: Subtle fog (`<fog>`), light shafts, or Rayleigh rim shaders (`AnimatedPlanet`) to create scale.
- **Common mistakes**: Flat ambient-only lighting (`ambientLight` at `1.0` destroys all 3D depth); blowing out highlights to pure `#FFFFFF`.
- **Implementation in pro-motion**: Use `LightingRig`, `SpaceEnvironment`, `StudioEnvironment`, and `AbstractEnvironment` (`runtime/three/environments/EnvironmentSystems.tsx`).

---

## References
- Birn, J. (2013). *Digital Lighting and Rendering*. New Riders.
- Pro-Motion `runtime/three/environments/EnvironmentSystems.tsx`
