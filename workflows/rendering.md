# Workflow 05: Rendering, Codecs, and Performance Tuning

> "Render output must be deterministic, color-accurate, and optimized for target platforms."

---

## 1. CLI Rendering Commands

### 1. High-Quality MP4 (H.264) for YouTube / Web
```bash
npx remotion render src/index.ts HttpRequestExplainer out/http-request.mp4 \
  --pixel-format yuv420p \
  --crf 18 \
  --concurrency 50%
```
- `--crf 18`: Visually lossless compression for vector graphics and fine typography.
- `--pixel-format yuv420p`: Maximum hardware compatibility across iOS, Android, and web players.

### 2. High-Fidelity ProRes 422 HQ (For Professional Editing / Archiving)
```bash
npx remotion render src/index.ts HttpRequestExplainer out/http-request.mov \
  --codec prores \
  --prores-profile hq
```

### 3. Lightweight GIF / WebP (For Documentation & GitHub READMEs)
```bash
npx remotion render src/index.ts HttpRequestExplainer out/http-request.webp \
  --codec webp
```

---

## 2. Fast Preview & Still Extraction

To inspect single frames rapidly without waiting for a full 900-frame render:

```bash
# Extract frame 150 as a high-res PNG
npx remotion still src/index.ts HttpRequestExplainer out/frame-150.png --frame 150

# Extract frame 450 (middle of the pipeline)
npx remotion still src/index.ts HttpRequestExplainer out/frame-450.png --frame 450
```

---

## 3. Headless & Cloud Rendering Flags
When running in Docker, CI/CD, or constrained environments:
```bash
--gl angle \
--chromium-options="--disable-gpu-rasterization --no-sandbox"
```
