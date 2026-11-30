# Specialization: 2D Game Art & Engine Pipelines

Vector art in 2D video games provides infinite resolution scaling across 4K displays and mobile screens while keeping asset bundle sizes tiny.

---

## 1. Engine Compatibility & Mesh Tessellation

Modern game engines (Godot, Defold, Unity Vector Graphics, Unreal Engine) render vector graphics by converting Bézier curves into triangular vertex meshes at runtime:

1. **Avoid Excessive Node Density**: A curved path with 500 micro-nodes forces the engine to generate thousands of tiny triangles, reducing GPU fill-rate. Use smooth Bézier handles to achieve identical curves with 8 to 12 nodes.
2. **Avoid Complex SVG 2 Filter Trees in Realtime Meshes**: Most 2D game vector runtimes do not support multi-pass SVG filters in real time.
   - For web/export: Deliver full SVGs with rich filters.
   - For direct game engine import: Bake complex glow shaders into sprite sheets or implement glow via engine particle emitters and materials.

---

## 2. Isometric Tiles & Grid Geometry

For isometric 2D games, construct tiles adhering to standard 2:1 dimetric projection:
$$\text{Projection Ratio} = 2:1 \quad (\text{Width} : \text{Height})$$

```xml
<!-- Standard 128x64 Isometric Ground Tile -->
<g id="iso-tile-grass-01">
  <!-- Top diamond surface -->
  <polygon points="64,0 128,32 64,64 0,32" fill="#2E7D32" stroke="#1B5E20" stroke-width="1.5" />
  <!-- Left extruded soil wall -->
  <polygon points="0,32 64,64 64,96 0,64" fill="#5D4037" />
  <!-- Right extruded soil wall -->
  <polygon points="64,64 128,32 128,64 64,96" fill="#4E342E" />
</g>
```

---

## 3. Sprite Sheets & Texture Atlasing

When exporting animated character cycles (walk, idle, strike):
1. **Consistent Frame Bounding Boxes**: Every frame in a sprite sequence must share an identical bounding box (e.g. $256 \times 256$) with ground contact aligned to the same horizontal line across all frames.
2. **Power-of-Two Textures**: Game engines optimize memory allocation when sprite sheet atlases are sized in powers of two ($1024 \times 1024$, $2048 \times 2048$, $4096 \times 4096$).
