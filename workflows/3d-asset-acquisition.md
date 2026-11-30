# 3D Asset Acquisition Workflow

## 1. Overview
The `pro-motion` engine supports high-fidelity 3D motion design through a curated, pre-verified library of `.glb` (glTF binary) assets. This workflow outlines the procedure for sourcing, validating, optimizing, and registering external 3D models into the skill repository.

---

## 2. Model Standards & Constraints

### File Format
- **Strict Format**: Binary glTF (`.glb`). Unpacked `.gltf` with external `.bin` and image textures is prohibited in runtime compositions to guarantee atomic asset loading.
- **Embedded Textures**: Textures must be packed into the `.glb` container.

### License Requirements
- Only models licensed under **CC0 (Public Domain)**, **CC-BY 4.0**, or permissible open-source commercial licenses are allowed.
- Attribution must be recorded in `assets/3d/manifest.json`.

### Polygon & Memory Budgets
| Asset Tier | Target Triangle Count | Max File Size | Texture Budget |
| :--- | :--- | :--- | :--- |
| **Hero Object** | 20,000 - 60,000 | < 15 MB | 2048x2048 PBR |
| **Secondary Prop** | 5,000 - 15,000 | < 5 MB | 1024x1024 PBR |
| **Background / Particle** | 100 - 1,000 | < 500 KB | Procedural / Untextured |

---

## 3. Trusted Sourcing Repositories
1. **Khronos Group Official Sample Models**:
   - `https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0`
2. **Poly Pizza / Kenney Assets**:
   - CC0 low-poly and stylized geometric models.
3. **NASA 3D Resources**:
   - Spacecraft, planets, celestial bodies (Public Domain).
4. **Smithsonian 3D Digitization**:
   - High-fidelity cultural and scientific artifacts (CC0).

---

## 4. Verification & Registration Pipeline

### Step 1: Download Asset
Save the model into the appropriate categorized folder under `assets/3d/models/`:
- `space/`
- `technology/`
- `abstract/`
- `everyday-objects/`
- `characters/`

### Step 2: Register in `manifest.json`
Add an entry in `assets/3d/manifest.json`:
```json
{
  "id": "model-id",
  "name": "Human Readable Name",
  "category": "technology",
  "filename": "model-file.glb",
  "path": "assets/3d/models/technology/model-file.glb",
  "polygonCount": 12500,
  "license": "CC-BY 4.0",
  "source": "Khronos Group",
  "sourceUrl": "https://...",
  "description": "Short technical description",
  "tags": ["hardware", "circuit", "silicon"]
}
```

### Step 3: Run Validation Script
Validate the binary headers and structural integrity:
```bash
node scripts/validate-models.js
```
The script confirms:
- Binary header matches `0x46546C67` (`glTF`).
- Version is 2 (`0x00000002`).
- Byte length in header matches file size.
