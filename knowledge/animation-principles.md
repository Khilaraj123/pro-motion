# Animation Principles: Physics, Springs, and Easing Systems

> "Linear animation feels robotic and dead. Natural motion is governed by mass, momentum, and elasticity."

---

## 1. Classical Principles Adapted for Motion Graphics

The classical 12 animation principles (Disney/Grim Natwick) translate directly into motion graphics and interface design:

| Principle | Motion Graphics Application | Remotion Implementation |
| :--- | :--- | :--- |
| **Squash & Stretch** | Compressing an object along its axis of velocity on impact or acceleration. | Modulate `transform: scaleX(...) scaleY(...)` during rapid travel. |
| **Anticipation** | A subtle reverse movement before a high-speed launch (e.g. pulling back -15px before zooming 400px forward). | Start interpolation with a negative keyframe delta or back-easing. |
| **Staging** | Placing elements so the viewer cannot look at the wrong spot. Isolating the hero action. | Dim or desaturate non-active elements; zoom camera viewport onto active node. |
| **Slow In & Slow Out** | Non-linear acceleration curves. Natural bodies require energy to start and friction to stop. | `spring()` physics or cubic-bezier curves (`cubic-bezier(0.16, 1, 0.3, 1)`). |
| **Arcs** | Organic movement follows curved trajectories rather than sharp geometric corners. | Bezier paths for flying packets or orbiting items rather than straight X/Y. |
| **Secondary Action** | Auxiliary details reacting to primary motion (e.g. glowing trail, floating dust, drop shadow expanding). | Delay child component transforms by 2-5 frames with lower spring stiffness. |
| **Timing & Spacing** | The number of frames between positions determines perceived mass and urgency. | Heavy database node = 25 frames, high mass. Light alert badge = 10 frames, snappy snap. |
| **Exaggeration** | Amplifying scale or velocity to make functional states unmistakable. | 1.08x overshoot before settling back to 1.00x scale. |
| **Follow-Through & Overlap**| Unattached parts continue moving after the main body stops (e.g., text inside a card settling after the card stops). | Child elements arrive 3-8 frames after parent container. |

---

## 2. Spring Physics Mechanics in Remotion

In Remotion, `spring()` is preferred over linear `interpolate()` for organic object movement. The physics are governed by three variables:

### 1. `mass` (Inertia)
- **Concept**: Resistance of the object to being accelerated.
- **Low Mass (0.2 - 0.5)**: Micro-interactions, tooltips, cursor rings, badge icons. Snappy, immediate.
- **Standard Mass (0.8 - 1.2)**: Content cards, modal popups, text blocks, diagram nodes.
- **Heavy Mass (2.0 - 5.0)**: Giant server infrastructure frames, monolithic architecture blocks, heavy camera movements.

### 2. `stiffness` (Tension / Restoring Force)
- **Concept**: How forcefully the spring pulls the object towards its target.
- **Low Stiffness (40 - 80)**: Lazy, floating, gentle drifting, ambient camera transitions.
- **Standard Stiffness (100 - 180)**: UI component reveals, clean editorial slides.
- **High Stiffness (200 - 350)**: Sharp punchy tech reveals, HUD clicks, cyber/brutalist snaps.

### 3. `damping` (Friction / Resistance)
- **Concept**: How quickly energy is absorbed.
- **Underdamped (`damping < 2 * sqrt(mass * stiffness)`)**: Produces oscillation/bounciness.
- **Critically Damped**: Smooth arrival at target with zero bounce.
- **Overdamped**: Sluggish slow creep to finish.

---

## 3. Standard Presets Archetypes

Use these standardized configurations across projects:

```typescript
// 1. Snappy Tech (HUD, Cyber, Developer tools)
export const SPRING_SNAPPY = {
  mass: 0.5,
  stiffness: 220,
  damping: 18,
};

// 2. Smooth Editorial (Swiss, Luxury, Documentary)
export const SPRING_SMOOTH = {
  mass: 1.0,
  stiffness: 120,
  damping: 24,
};

// 3. Playful Bouncy (Explainer, Vector, Consumer)
export const SPRING_BOUNCY = {
  mass: 0.8,
  stiffness: 160,
  damping: 12,
};

// 4. Heavy Cinematic (Camera moves, large layouts)
export const SPRING_HEAVY = {
  mass: 2.5,
  stiffness: 90,
  damping: 30,
};
```

---

## 4. Velocity Preservation in Multi-Stage Animation

When chaining animations (e.g., an object moving from Node A to Node B, then bouncing into Node C):
- **Never bring velocity to 0 between connected steps** unless it represents a deliberate pause.
- Hand off velocity cleanly using nested springs or compound cubic-bezier curves so momentum feels conserved.
