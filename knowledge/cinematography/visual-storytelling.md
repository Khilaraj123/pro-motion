# Visual Storytelling with the Camera

> "Select shots based on storytelling intent, never decoratively."

---

## 1. Intent-to-Shot Mapping
| Storytelling Intent | Recommended Shot & Movement | Why It Works |
| :--- | :--- | :--- |
| **Introduce a new world / system** | `establishing` / `wide` + slow `pan` or `pull-back` | Orientates the viewer spatially before details arrive. |
| **Explain a mechanism / dialogue** | `medium` + static or subtle `tracking` | Balances subject expression with environmental context. |
| **Highlight critical detail / emotion** | `close-up` or `push-in` | Removes distractions; focuses 100% attention. |
| **Reveal a surprise or scale** | `pull-back` or `crane` up | Expands context to reframe what the viewer thought they saw. |
| **Showcase 3D hardware / craft** | `orbit` + `studio` rim lighting | Proves dimensionality and material speculars. |
| **Show cause-and-effect relationship** | `over-the-shoulder` or `rack-focus` | Connects actor/source in foreground with target in background. |

## 2. Implementation in Pro-Motion
- Query `selectShotForIntent()` in `runtime/creative/cinematography.ts` to map narrative intent to `CameraShotCue` presets for `CameraDirector`.
- **Common mistakes**: Using `orbit` or `shake` on flat 2D text slides; cutting to `close-up` before establishing context.
- **Quality criteria**: Every `CameraShotCue` in the shot list has a written narrative justification.

---

## References
- Mascelli, J. V. (1965). *The Five C's of Cinematography*. Silman-James Press.
- Pro-Motion `runtime/creative/cinematography.ts`
