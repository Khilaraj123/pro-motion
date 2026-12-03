# Keyframes, Breakdowns, In-Betweens & Motion Continuity

> "Key poses tell the story; breakdowns define *how* you get from one pose to the next."

---

## 1. Key Poses, Breakdowns & In-Betweens
- **Explanation**:
  - **Key poses (Keys)**: The primary storytelling positions (start, apex, impact, settle).
  - **Breakdowns**: The passing positions between two keys that define the arc, weight shift, and attitude of the transition.
  - **In-betweens**: The intermediate frames that smooth or stylize the spacing between keys and breakdowns.
- **Why it matters**: Without deliberate breakdowns, interpolation takes the shortest straight path, killing arcs and personality.
- **When to use it**: Character gestures, complex multi-stage UI choreography, camera blocking.
- **When not to use it**: Simple 2-state opacity fades.
- **Practical examples**: Turning a head left-to-right: Key 1 (left), Breakdown (tilted slightly *down* in the middle to create an arc + blink), Key 2 (right).
- **Implementation in Remotion**: Supply multi-point arrays to `interpolate(frame, [0, 8, 16], [start, breakdown, end])` rather than just `[0, 16]`.
- **Common mistakes**: Only defining start and end keyframes, resulting in robotic linear transitions.
- **Quality-check criteria**: Pausing on the midpoint frame reveals an expressive, arc-aligned breakdown pose.

## 2. Motion Continuity & Velocity Handoff
- **Explanation**: Preserving direction and momentum across connected actions or scene cuts so movement feels unified.
- **Why it matters**: Bringing velocity to zero between connected steps creates unnatural stuttering.
- **When to use it**: Multi-step transitions, match cuts, character run-to-jump sequences.
- **When not to use it**: Deliberate dramatic pauses or impacts.
- **Practical examples**: A packet slides right exiting Scene 1 at peak velocity and enters Scene 2 from the left at matching velocity.
- **Implementation in Remotion**: Use `Easing.in` on exit + `Easing.out` on entry across a shared cut frame, or wrap in `SceneTransition`.
- **Common mistakes**: `easeInOut` on both halves of a cut (causes a mid-cut freeze).
- **Quality-check criteria**: Movement feels like a single continuous physical trajectory across the cut.

---

## References
- Thomas, F., & Johnston, O. (1981). *The Illusion of Life*.
- Pro-Motion `runtime/scene/SceneSystem.tsx`
