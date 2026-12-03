# Final Delivery & Technical Standards

> "Technical excellence ensures creative craft survives platform compression."

---

## 1. Video, Typography & Audio Delivery Specs
- **Aspect Ratios**:
  - `16:9` (`1920x1080` or `3840x2160`) — YouTube, Desktop, Presentations.
  - `9:16` (`1080x1920`) — Shorts, Reels, TikTok (keep UI/text clear of bottom 20% and right-side 15% platform overlays).
  - `1:1` (`1080x1080`) — Social feeds.
- **Frame Rates**: `30 fps` (standard explainers/UI), `60 fps` (ultra-smooth HUD/3D), `24 fps` (cinematic/anime-inspired with 2s stepping).
- **Color & Safe Zones**: sRGB / Rec.709; Title Safe margin `>= 96px` at 1080p.
- **Audio**: `48 kHz`, stereo, `-14 LUFS` integrated (±1 LU), true peak `<= -1.0 dBTP`.
- **Verification**: Run `npx tsc --noEmit`, `node scripts/validate-assets.js`, and inspect rendered keyframes (`scripts/generate-preview.js`) + final `.mp4` playback.

---

## References
- Remotion CLI Render Options: [https://www.remotion.dev/docs/cli/render](https://www.remotion.dev/docs/cli/render)
- Pro-Motion `workflows/rendering.md`
