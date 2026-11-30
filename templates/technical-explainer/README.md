# Technical Explainer Template: ASP.NET Core Request Pipeline

This template is an end-to-end, production-ready Remotion composition designed to illustrate complex technical workflows, distributed systems, and API request cycles.

---

## Storyboard & Timing
- **Duration**: 900 Frames (30.0 Seconds @ 30 FPS)
- **Resolution**: 1920 x 1080 (16:9 Landscape)
- **Visual Style**: Isometric Motion Graphics + Dark Mode Software Engineering Aesthetics

### Scene Breakdown
1. **Scene 1 (Frames 0–140)**: Client Ingress Hook (`POST /api/v1/checkout` sent from browser window).
2. **Scene 2 (Frames 130–300)**: Host Layer & Kestrel (Raw TCP socket converted to `HttpContext`).
3. **Scene 3 (Frames 290–620)**: The Concentric Middleware Pipeline (Downwards inspection through Auth & Routing).
4. **Scene 4 (Frames 610–770)**: Endpoint Execution (Action executes, DB persistence, `200 OK` synthesized).
5. **Scene 5 (Frames 760–900)**: Response Unwinding & Outro Synthesis ("Fast. Modular. Bi-Directional.").

---

## How to Render
```bash
npx remotion render src/index.ts HttpRequestExplainer out/http-request.mp4 \
  --pixel-format yuv420p \
  --crf 18
```
