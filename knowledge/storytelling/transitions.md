# Narrative Transitions: Supporting the Story

> "Editing and transitions must support the story, not merely demonstrate technical effects."

---

## 1. Choosing Transitions by Narrative Meaning
| Narrative Meaning | Recommended Transition | Avoid |
| :--- | :--- | :--- |
| **Immediate cause -> effect** | Hard cut (0 frames) or 4-frame directional push | Slow cross-dissolve |
| **Zooming into detail / mechanism** | `zoom` / `push-in` match cut | Wipe left-to-right |
| **Passage of time / mood shift** | `cross-dissolve` (12–20 frames) | Glitch flash |
| **Parallel comparison / A vs B** | `wipe` / split-screen reveal | Zoom out |
| **Physical world traversal** | `object-driven` or `parallax` wipe | Spin transition |

- **Quality criteria**: If you replaced a fancy transition with a clean cut and the story got *clearer*, the transition was unnecessary.
- **Implementation in pro-motion**: Select `SceneTransition` types intentionally in the Shot List (`runtime/scene/SceneSystem.tsx`).

---

## References
- Pro-Motion `references/transitions/transitions-guide.md`
- Pro-Motion `runtime/scene/SceneSystem.tsx`
