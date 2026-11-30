# Workflow 02: Storyboard & Timeline Budgeting

> "Never write a line of Remotion code without an exact frame-accurate storyboard."

---

## 1. Frame Budget Template (30s @ 30fps = 900 Frames)

| Scene | Frame Range | Duration | Title / Beat | Visual Description | On-Screen Text | SFX Cue |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | `0 - 120` | 4.0s | Ingress / Client Hook | Browser mockup triggers `POST /api/checkout`. Glowing packet launches rightward into space. | `"THE JOURNEY OF AN HTTP REQUEST"` | Soft whoosh + UI click |
| **02** | `120 - 270` | 5.0s | The Gateway (Kestrel) | Packet strikes the Kestrel Web Server boundary. Socket converted to `HttpContext`. | `"KESTREL WEB SERVER"` <br> `Parsing socket into HttpContext` | Impact pulse + electric hum |
| **03** | `270 - 600` | 11.0s | The Middleware Pipeline | Camera pushes into the server. 3 concentric middleware gates (Exception -> Auth -> Routing). Packet passes through each, lighting them up. | `"THE RUSSIAN-DOLL PIPELINE"` <br> `1. UseExceptionHandler` <br> `2. UseAuthentication` <br> `3. UseRouting` | 3 sequential chime clicks |
| **04** | `600 - 750` | 5.0s | Endpoint Execution | Request hits Controller action / Minimal API. Database query flashes, JSON response constructed. | `"ENDPOINT EXECUTION"` <br> `200 OK Response Generated` | Success ring tone |
| **05** | `750 - 900` | 5.0s | The Return & Outro | Packet unwinds backwards through the pipeline in reverse, returning to the client browser. | `"MODULAR. FAST. BI-DIRECTIONAL."` | Reverse riser + settle chord |

---

## 2. Storyboard Validation Rules
1. **Scene Overlap**: Allow 10-15 frames of overlap between scenes for smooth transitions (e.g. using `remotion`'s `<Sequence>` or transition components).
2. **Reading Safety**: Ensure each text block stays on screen for at least 45 frames after completing its entrance animation.
3. **Motion Momentum**: Does Scene 02 pick up the spatial vector from Scene 01? Yes: packet travels X+ (left-to-right) consistently.
