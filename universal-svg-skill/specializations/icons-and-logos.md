# Specialization: Icons, Emblems & Brand Logo Systems

Icons and logos demand the highest level of geometric rigor, optical alignment, and scale resilience.

---

## 1. Pixel Grid Alignment & Canvas Standards

Icons must align to standardized pixel grids to prevent blurry, anti-aliased subpixel fringing on screens:

| Grid Size | Canvas Dimensions | Inner Safe Area | Typical Stroke Width | Corner Radius |
| :--- | :--- | :--- | :--- | :--- |
| **Micro (16px)** | $16 \times 16$ | $14 \times 14$ ($1\text{px}$ padding) | $1.0\text{px}$ | $1.0\text{px}$ |
| **Standard (24px)**| $24 \times 24$ | $20 \times 20$ ($2\text{px}$ padding) | $1.5\text{px}$ or $2.0\text{px}$ | $2.0\text{px}$ |
| **Medium (32px)** | $32 \times 32$ | $28 \times 28$ ($2\text{px}$ padding) | $2.0\text{px}$ | $3.0\text{px}$ |
| **Large / App (64px)**| $64 \times 64$ | $56 \times 56$ ($4\text{px}$ padding) | $3.0\text{px}$ or $4.0\text{px}$ | $6.0\text{px}$ |

### Pixel Snapping Rules:
- Straight horizontal and vertical lines must sit on whole integer coordinates (or half-integers for odd-width center strokes).
- Circles and rounded rectangles must have integer radii ($r, rx, ry$).

---

## 2. Geometric Centering vs. Optical Centering

A mathematically centered shape often appears off-center to the human eye due to asymmetrical visual weight:

```
[ Geometric Center: (12, 12) ]       [ Optical Center: (12.5, 12) ]
        ┌──────┐                              ┌──────┐
        │  ▲   │                              │   ▲  │
        │ / \  │ (Appears too low/left)       │  / \ │ (Visually balanced!)
        │/___\_│                              │ /___\│
        └──────┘                              └──────┘
```

- **Play Arrow / Triangles**: Shift center of mass approximately $8\%\text{--}10\%$ toward the pointed tip to balance visual weight.
- **Star / Pentagon**: Lower center of mass slightly to counterbalance top point.

---

## 3. Brand Logo System Deliverables

A complete logo system must provide 5 essential locked configurations:

1. **Primary Symbol Mark (Icon alone)**: $1:1$ square mark for app icons, avatars, and social tiles.
2. **Horizontal Lockup**: Symbol mark on left + wordmark on right ($3:1$ or $4:1$ aspect ratio).
3. **Vertical / Stacked Lockup**: Symbol mark above + wordmark below ($1:1$ or $4:5$ aspect ratio).
4. **Monochrome Inverted Variants**:
   - Dark version: Light fill (`#FFFFFF`) on dark background (`#0A0D14`).
   - Light version: Dark fill (`#0A0D14`) on light background (`#FFFFFF`).
5. **Clear Space Definition**: Minimum exclusion zone surrounding the mark equal to $X$ (e.g. the height of the symbol's primary letterform).
