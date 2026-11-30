# 3D Performance Optimization Guide

## 1. Core Performance Targets
To maintain deterministic 30-60 FPS preview scrubbing and fast headless render times:
- **Draw Calls**: < 50 draw calls per frame.
- **Triangle Count**: < 100,000 active triangles in viewport.
- **Active Lights**: Maximum 3 directional/point lights + 1 ambient light.
- **Texture VRAM**: < 128 MB total texture memory.

---

## 2. Geometry Optimization

### Reuse Geometries with `useMemo`
Never construct new `THREE.BufferGeometry` inside the render body:
```tsx
// BAD: Allocates memory on every frame render
<mesh>
  <sphereGeometry args={[1, 32, 32]} />
</mesh>

// GOOD: Define once or use declarative R3F elements with fixed parameters
const geometry = useMemo(() => new THREE.SphereGeometry(1, 32, 32), []);
```

### Instanced Rendering for Repetitive Objects
Instead of mapping 200 separate `<mesh>` tags for a particle field or network cluster, use `InstancedMesh`:
```tsx
<instancedMesh args={[geometry, material, 500]}>
  {/* Apply instance matrix in useMemo */}
</instancedMesh>
```

---

## 3. Lighting & Shadow Optimization

1. **Avoid Overlapping Shadows**: Only the primary Key Light should cast real-time shadows. Rim and Fill lights should have `castShadow = false`.
2. **Shadow Map Resolution**: Limit `shadow-mapSize-width={1024}` and `shadow-mapSize-height={1024}`. Avoid 4K shadow maps.
3. **Use Ambient + Hemispheric Lights**: Ambient lights cost nearly 0 GPU cycles compared to spot or shadow-casting point lights.

---

## 4. Headless Render Concurrency Tuning
In multi-core systems, high Remotion render concurrency can saturate GPU VRAM:
- If encountering WebGL context lost crashes: reduce `--concurrency=2` or `--concurrency=1`.
- Clean up unused textures with `texture.dispose()` if dynamically generating materials.
