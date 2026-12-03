# 3D Materials, Texturing & Physically Based Rendering (PBR)

> "PBR materials look believable because they obey conservation of energy."

---

## 1. PBR Properties: Metalness, Roughness & Transmission
- **Metalness** (`0.0` dielectric like plastic/wood/glass vs. `1.0` conductor like titanium/gold/copper). Avoid intermediate values (`0.4–0.6`) unless modeling painted/oxidized grime.
- **Roughness** (`0.05` polished mirror/chrome -> `0.4` brushed aluminum -> `0.85` matte slate). Micro-variation in roughness sells realism.
- **Transmission / Glass**: Requires environment reflections and balanced IOR (`~1.5`) so glass refracts instead of disappearing.
- **Common mistakes**: Setting `metalness: 1.0` without an environment map/IBL (renders pitch black!); identical `roughness: 0.5` on every object.
- **Implementation in pro-motion**: Use `MaterialLibrary.tsx` (`runtime/three/materials/MaterialLibrary.tsx`) and `presets/3d/presets.ts`.

---

## References
- McDermott, W. (2018). *The PBR Guide*. Allegorithmic / Adobe.
- Pro-Motion `runtime/three/materials/MaterialLibrary.tsx`
