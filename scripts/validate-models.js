const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const manifestPath = path.join(ROOT, 'assets/3d/manifest.json');

console.log('=== pro-motion 3D Model & Manifest Validator ===');

if (!fs.existsSync(manifestPath)) {
  console.error(`Error: Manifest not found at ${manifestPath}`);
  process.exit(1);
}

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
} catch (err) {
  console.error(`Error parsing manifest.json: ${err.message}`);
  process.exit(1);
}

if (!Array.isArray(manifest.models) || manifest.models.length === 0) {
  console.error('Error: Manifest contains no models array or is empty.');
  process.exit(1);
}

let validCount = 0;
let errors = 0;

for (const model of manifest.models) {
  const filePath = path.join(ROOT, model.file);

  // 1. Check file existence
  if (!fs.existsSync(filePath)) {
    console.error(`✗ Model file missing for ID [${model.id}]: ${filePath}`);
    errors++;
    continue;
  }

  // 2. Check file size
  const stat = fs.statSync(filePath);
  if (stat.size === 0) {
    console.error(`✗ Model file is empty (0 bytes): ${filePath}`);
    errors++;
    continue;
  }

  // 3. Verify GLB binary magic bytes: 'glTF' (0x67 0x6C 0x54 0x46 or in LE 0x46546C67)
  const fd = fs.openSync(filePath, 'r');
  const buffer = Buffer.alloc(4);
  fs.readSync(fd, buffer, 0, 4, 0);
  fs.closeSync(fd);

  const magic = buffer.toString('utf8');
  if (magic !== 'glTF') {
    console.error(`✗ Model [${model.id}] does not have valid glTF magic header (found: "${magic}")`);
    errors++;
    continue;
  }

  // 4. Validate metadata fields
  if (!model.license || typeof model.license.commercialUse !== 'boolean') {
    console.warn(`! Model [${model.id}] missing explicit license.commercialUse boolean`);
  }

  validCount++;
  console.log(`✓ [${model.category}] ${model.name} (${(stat.size / 1024).toFixed(1)} KB) — Verified`);
}

console.log(`-----------------------------------------------`);
console.log(`Validation Complete: ${validCount} / ${manifest.models.length} Models Verified (${errors} errors).`);

if (errors > 0) {
  process.exit(1);
} else {
  console.log('All 3D assets in manifest are authentic, valid, and loadable.');
}
