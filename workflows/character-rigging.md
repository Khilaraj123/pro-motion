# Character Import & 2D Skeletal Rigging Workflow

## 1. Preparing Layered SVG Characters
Author custom character SVGs using [`universal-svg-skill`](../universal-svg-skill/SKILL.md) (specifically [`specializations/character-design.md`](../universal-svg-skill/specializations/character-design.md) and [`workflows/svg-asset-creation.md`](svg-asset-creation.md)). For automatic joint articulation, organize SVG layers using named `<g>` groups (`id` or `inkscape:label`):
- `head`, `hair`, `eyes`, `eyebrows`, `mouth`
- `torso`
- `leftUpperArm`, `leftLowerArm`, `rightUpperArm`, `rightLowerArm`
- `leftUpperLeg`, `leftLowerLeg`, `rightUpperLeg`, `rightLowerLeg`
- Optional `accessories` (scarf, cape, antenna, props)

> **Flat SVGs**: If an SVG has fewer than 3 `<g>` groups or unmapped geometry, `parseLayeredSVG` and `import-svg-character.js` flag `needsManualMapping: true` and advise separating body parts in Inkscape before expecting articulated limb animation.

---

## 2. CLI Import Pipeline
Run the importer script to split an SVG into `assets/characters/<name>/`:
```bash
node scripts/import-svg-character.js assets/characters/astro-scout/source/astro-scout.svg astro-scout
```
This generates:
- `parts/*.svg` (independent SVG body parts preserving geometry, fills, strokes)
- `rig/rig.json` (hierarchical `RigConfig` with pivots and joint constraints)
- `metadata.json` (character ID, style, supported expressions & clips, coordinate system)

---

## 3. Runtime Import & Rig Preview
Inside Remotion, use `<SVGCharacterImporter>` and `<RigEditorPreview>` to verify bone pivots and part bindings before rendering:
```tsx
<SVGCharacterImporter svgContent={rawSvg} characterId="astro-scout">
  {(imported) => <RigEditorPreview imported={imported} x={480} y={840} scale={1.4} />}
</SVGCharacterImporter>
```
