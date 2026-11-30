# Workflow 03: Asset Selection & Generation

> "Use curated, high-quality vector assets. Never embed raster images with blurry edges or mismatched lighting."

---

## 1. Asset Sourcing Hierarchy

Follow this priority order when sourcing assets for a motion graphic:

1. **Step 1: Check Built-in Asset Library**
   - Developer Tech Logos: Check `assets/logos/` (e.g., `dotnet.svg`, `csharp.svg`, `docker.svg`, etc.).
   - Hardware / Network Elements: Check `assets/illustrations/` (e.g., `server-rack.svg`, `database.svg`, `cloud-node.svg`).
   - UI Frames: Check `assets/icons/` and `components/shapes/` (e.g., `browser-frame.svg`, `terminal-window.svg`).

2. **Step 2: Generate Vector Assets on Demand**
   - If an asset is missing or unique, author clean SVG vector code following Universal SVG standards:
     - ViewBox: `0 0 100 100` or `0 0 800 600`.
     - Explicit `fill`, `stroke`, `stroke-width`.
     - Semantic grouped elements with unique IDs for animation targeting.
     - Embed directly as React SVG components or reference from the assets directory.

3. **Step 3: Font Selection & Loading**
   - Ensure target fonts (e.g., `Space Grotesk`, `JetBrains Mono`, `Inter`) are loaded in Remotion via Google Fonts or `@remotion/google-fonts`:
     ```tsx
     import { loadFont } from '@remotion/google-fonts/SpaceGrotesk';
     const { fontFamily } = loadFont();
     ```

4. **Step 4: Sound Effects Mapping**
   - Map SFX from `assets/sound-effects/` to keyframe events in Remotion using `<Audio src={...} startFrom={...} />`.

---

## 2. Asset Integrity Checklist
- [ ] Are all SVGs optimized (no redundant metadata, unclosed tags, or fixed pixel width/height overriding viewBox)?
- [ ] Are colors bound to CSS variables or theme props rather than hardcoded random hexes?
- [ ] Are logos copyright-safe, open-source, or Creative Commons compliant?
