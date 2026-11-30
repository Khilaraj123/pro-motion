# Composition Guide: Grids, Safe Zones, Spatial Staging, and Cameras

> "A great animation in a poor layout is just moving chaos. Strong composition anchors motion."

---

## 1. Safe Action and Title Zones

When producing motion graphics for multi-platform delivery (16:9 Desktop/TV and 9:16 Mobile/Reels/Shorts), safety margins are mandatory:

### 16:9 Standard (1920 x 1080)
- **Title Safe Zone**: `80%` of canvas (`1536 x 864`). Keep all typography, hero icons, and critical diagrams within `96px` from horizontal edges and `54px` from vertical edges.
- **Action Safe Zone**: `90%` of canvas (`1728 x 972`). Structural pipes, background grids, and ambient particles can bleed out to this margin (`48px` boundary).

### 9:16 Vertical Shorts/Reels (1080 x 1920)
- **Top Bar Cutoff (Profile / Search)**: Keep top `220px` clear of critical text.
- **Bottom Bar Cutoff (Captions, Audio pill, CTA, Seekbar)**: Keep bottom `380px` clear.
- **Right Edge (Like, Share, Comment icons)**: Keep right `120px` clear of interactive text.
- **Hero Staging Window**: Center region `1080 x 1100px`.

---

## 2. Grid Systems in Remotion

Use flexbox and CSS grid with explicit pixel/percentage coordinates rather than arbitrary absolute offsets.

### The 12-Column Motion Grid
- Canvas Width: `1920px`
- Columns: 12 equal columns (~`128px` each) with `24px` gutters and `96px` outer margins.
- Ideal distributions:
  - Technical Architecture: 3 columns for Client -> 6 columns for Server/Pipeline -> 3 columns for Database.
  - Split Editorial: 5 columns for Hero kinetic text on left, 7 columns for 3D/Diagram on right.

---

## 3. Spatial Staging & Depth Planes (Z-Space)

Creating cinematic depth in 2D vector layouts:

1. **Plane 0 (Deep Background, `z-index: 0`)**:
   - Subtle dot grid or isometric matrix.
   - Low opacity (`0.15 - 0.25`).
   - Slowest parallax motion (0.1x camera velocity).
2. **Plane 1 (Structural Infrastructure, `z-index: 10`)**:
   - Pipeline containers, rack boundaries, connectors.
   - Neutral slate tones.
   - Parallax factor: 0.5x.
3. **Plane 2 (Hero Focus Plane, `z-index: 20`)**:
   - The active node, flowing packet, highlighted code block.
   - Full opacity, crisp strokes, emissive glow.
   - Parallax factor: 1.0x (in sharp focus).
4. **Plane 3 (Foreground Foreground Accents / Bokeh, `z-index: 30`)**:
   - Floating micro-particles, HUD crosshairs, lighting flares.
   - Blurry (`filter: blur(4px - 10px)`), fast parallax (1.5x - 2.0x).

---

## 4. Virtual Camera Rig in Remotion

Rather than moving every individual component to simulate a camera move, wrap scenes in a **Virtual Camera Container**:

```tsx
export const VirtualCamera: React.FC<{
  x?: number;
  y?: number;
  zoom?: number;
  rotate?: number;
  children: React.ReactNode;
}> = ({ x = 0, y = 0, zoom = 1, rotate = 0, children }) => {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        transformOrigin: '50% 50%',
        transform: `scale(${zoom}) translate(${-x}px, ${-y}px) rotate(${rotate}deg)`,
        transition: 'transform none', // Driven frame-by-frame by Remotion
      }}
    >
      {children}
    </div>
  );
};
```
Moving the camera smoothly into a specific node during step 3 of a pipeline creates instant production value.
