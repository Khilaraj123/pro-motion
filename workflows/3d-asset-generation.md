# 3D Procedural Asset Generation Workflow

## 1. Overview
When existing curated `.glb` models (`assets/3d/manifest.json`) do not cover a scene's needs:
1. **Use Sculta (`/sculta`) first** (`workflows/sculta-3d-modeling.md`) whenever a **3D or 2.5D scene/video** requires custom watertight `.glb` models—mechanical parts, gears, enclosures, brackets, pipes, lofts, extruded 2.5D vector shapes (`extrude2d`, `text3d`), or multi-part assemblies with PBR materials.
2. **Use Procedural Three.js / R3F** (below) when you need simple geometric primitives, 10,000+ instanced particles, or continuous frame-driven geometry morphing.

---

## 2. Procedural Geometry Strategies

### A. Primitive Composition (Hierarchical Meshes)
Complex objects (e.g., server racks, microprocessors, architectural columns) are constructed by grouping standard geometries:
- `boxGeometry args={[width, height, depth]}`
- `cylinderGeometry args={[radiusTop, radiusBottom, height, radialSegments]}`
- `sphereGeometry args={[radius, widthSegments, heightSegments]}`
- `torusGeometry args={[radius, tube, radialSegments, tubularSegments]}`

```tsx
// Example: Exploded microchip die & PCB
<group position={position}>
  <mesh position={[0, -0.1, 0]}>
    <boxGeometry args={[3.2, 0.08, 3.2]} />
    <meshStandardMaterial color="#B45309" metalness={0.9} roughness={0.2} />
  </mesh>
  <mesh position={[0, 0.2 * explodedProgress, 0]}>
    <boxGeometry args={[1.6, 0.12, 1.6]} />
    <meshStandardMaterial color="#1E293B" emissive="#00ADD8" emissiveIntensity={0.4} />
  </mesh>
</group>
```

### B. Parametric & Extruded Vectors
2D vector shapes (`THREE.Shape`) can be programmatically extruded into 3D solids:
```tsx
const shape = useMemo(() => {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(2, 0);
  s.lineTo(1, 1.732);
  s.closePath();
  return s;
}, []);

<mesh>
  <extrudeGeometry args={[shape, { depth: 0.4, bevelEnabled: true, bevelThickness: 0.05 }]} />
  <meshStandardMaterial color="#00ADD8" metalness={0.6} roughness={0.3} />
</mesh>
```

### C. High-Density Instanced Geometry
For particle fields, starfields, network lattices, and cloud data:
- Use `THREE.InstancedMesh` to render 10,000+ geometric instances in a single draw call.
- Synchronize transforms deterministically using Remotion's frame clock.

---

## 3. PBR Material Tuning Standards
To avoid the amateur "default plastic" look:
1. **Never use `MeshBasicMaterial` for hero objects**: Use `MeshStandardMaterial` or `MeshPhysicalMaterial`.
2. **Roughness / Metalness Balance**:
   - Polished Chrome / Titanium: `metalness: 0.95`, `roughness: 0.1`
   - Matte Technical Polymer: `metalness: 0.1`, `roughness: 0.65`
   - Frosted Glass / Silica: `roughness: 0.25`, `transmission: 0.9`, `ior: 1.5`
3. **Emissive Elements**: Emissive accents must have moderate intensity (`0.3 - 0.7`) to convey precision instrumentation without blowing out the dynamic range.
