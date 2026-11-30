# Geometry, Path Authoring & Curve Mathematics

Mastery of SVG geometry requires an exact understanding of path commands, Bézier mathematics, curvature continuity, and compound path topology.

---

## 1. Path Command Reference

The SVG `<path>` element's `d` attribute is a compact string of drawing instructions. Commands are case-sensitive:
- **Uppercase**: Absolute coordinates in user space (e.g. `M 100 200`).
- **Lowercase**: Relative coordinates offset from current point (e.g. `m 10 20`).

| Command | Name | Arguments | Description |
| :--- | :--- | :--- | :--- |
| `M` / `m` | Move To | `x y` | Establishes a new current point without drawing. Starts a new subpath. |
| `L` / `l` | Line To | `x y` | Draws a straight line to $(x, y)$. |
| `H` / `h` | Horizontal Line | `x` | Draws a horizontal line to coordinate $x$. |
| `V` / `v` | Vertical Line | `y` | Draws a vertical line to coordinate $y$. |
| `C` / `c` | Cubic Bézier | `x1 y1, x2 y2, x y` | Draws a cubic Bézier curve using two control points $(x1, y1)$ and $(x2, y2)$ ending at $(x, y)$. |
| `S` / `s` | Smooth Cubic | `x2 y2, x y` | Draws a cubic Bézier reflecting the previous second control point. |
| `Q` / `q` | Quadratic Bézier| `x1 y1, x y` | Draws a quadratic curve using single control point $(x1, y1)$. |
| `T` / `t` | Smooth Quadratic| `x y` | Draws a quadratic curve reflecting the previous control point. |
| `A` / `a` | Elliptical Arc | `rx ry rot large sweep x y` | Draws an elliptical arc to $(x, y)$ with radii $rx, ry$. |
| `Z` / `z` | Close Path | None | Closes current subpath with a straight line back to start point. |

---

## 2. Bézier Curve Control & Curvature Continuity

High-end vector art lives or dies on curve quality. Lumpy, jittery, or pinched curves instantly reveal amateur vector construction.

```
P0 (Start) ────────── Control 1 (x1, y1)
                       \
                        \     Curvature Envelope
                         \
      Control 2 (x2, y2) ── P3 (End)
```

### Curvature Continuity Levels
1. **$C^0$ Continuity (Positional)**: The curve ends meet at the same point, but with a sharp corner or kink (tangent directions differ). Perfect for sharp armor corners, lapel folds, or blade notches.
2. **$C^1$ Continuity (Tangential)**: The curve segments share both the endpoint and the tangent line (the incoming control handle and outgoing control handle are collinear). Smooth transition without sudden direction jumps.
3. **$C^2$ Continuity (Curvature Smoothness)**: The radius of curvature changes continuously without sudden acceleration. Achieved by proportional handle lengths and smooth angle distribution.

### Mathematical Handle Ratio Rule
To create a near-perfect circular quadrant using a single cubic Bézier curve:
$$\kappa = \frac{4(\sqrt{2}-1)}{3} \approx 0.5522847$$
For an arc of radius $R$ from $(0, R)$ to $(R, 0)$, the control points should be:
$$P_0 = (0, R), \quad C_1 = (\kappa R, R), \quad C_2 = (R, \kappa R), \quad P_3 = (R, 0)$$

---

## 3. Elliptical Arcs (`A` / `a`) Demystified

The Arc command requires 7 parameters:
```
A rx ry x-axis-rotation large-arc-flag sweep-flag x y
```
1. `rx, ry`: Radii of the ellipse.
2. `x-axis-rotation`: Angle in degrees that the ellipse is rotated relative to the x-axis.
3. `large-arc-flag`: `0` for arc span $< 180^\circ$; `1` for arc span $\ge 180^\circ$.
4. `sweep-flag`: `0` for counter-clockwise / negative angle arc; `1` for clockwise / positive angle arc.
5. `x, y`: Destination point.

*Example*: A smooth semicircular cap over a joint from $(100, 200)$ to $(140, 200)$ with radius $20$:
```xml
M 100 200 A 20 20 0 0 1 140 200
```

---

## 4. Compound Paths, Holes & Fill Rules

A compound path contains two or more subpaths (created by multiple `M`/`m` commands within a single `d` string). This is how donuts, letters with holes (like 'O' or 'B'), and intricate stencils are created.

### Fill Rules: `nonzero` vs. `evenodd`
- **`fill-rule="nonzero"` (Default)**:
  Draw a ray from a test point outward to infinity. Count how many times path segments cross the ray going left-to-right (+1) versus right-to-left (-1). If the total winding sum is non-zero, the point is inside (filled).
  *Rule*: For holes in `nonzero`, the inner subpath must be drawn in the **opposite direction** (clockwise vs counter-clockwise) of the outer boundary!
- **`fill-rule="evenodd"`**:
  Draw a ray from a test point outward. Count the total number of path crossings. If the count is odd, it is filled; if even, it is a hole.
  *Rule*: Direction does not matter. Highly recommended when generating complex stencils or Boolean cutouts deterministically.

```xml
<!-- Evenodd Hole Example: Donut ring -->
<path fill-rule="evenodd" fill="#000000"
  d="M 50 10 A 40 40 0 1 0 50 90 A 40 40 0 1 0 50 10 Z
     M 50 30 A 20 20 0 1 0 50 70 A 20 20 0 1 0 50 30 Z" />
```

---

## 5. Why Naive Path Command Slicing Fails

A common anti-pattern in AI agents is "slicing" a path by cutting arbitrary slices of command tokens (e.g. `cmds[0:35] + cmds[90:110]`).

### The Fundamental Breakdown:
1. **Relative Command Distortion**: If any command in the range is relative (`c`, `l`, `m`), cutting preceding commands destroys the accumulated $(X, Y)$ coordinate accumulator, causing subsequent geometry to explode across the canvas.
2. **Curve Tangent Destruction**: Severing a cubic Bézier at an arbitrary point breaks the $(x1, y1)$ control handle, leaving deformed, broken noodles instead of clean contours.
3. **Subpath & Winding Inversion**: Arbitrary slicing across subpaths turns closed holes inside out.

### The Professional Alternative:
1. **Preserve Master Paths**: Keep master elements intact and use explicit `<clipPath>` definitions to mask visible portions.
2. **Geometric Decomposition**: When separating limbs or components, construct distinct closed geometry with dedicated joint caps and explicit closing commands (`Z`).
3. **Boolean Operations**: Use real Boolean intersection/subtraction (via Inkscape MCP `path_boolean` or Python geometry libraries like `shapely`) rather than string slicing.
