const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const assetDirs = [
  path.join(ROOT, 'assets/logos'),
  path.join(ROOT, 'assets/illustrations'),
  path.join(ROOT, 'assets/illustrations/black-hole'),
  path.join(ROOT, 'assets/icons'),
  path.join(ROOT, 'assets/backgrounds'),
  path.join(ROOT, 'assets/textures'),
  path.join(ROOT, 'assets/3d/textures'),
];

let totalFiles = 0;
let validFiles = 0;
let errors = 0;

for (const dir of assetDirs) {
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir);

  for (const file of files) {
    if (!file.endsWith('.svg')) continue;
    totalFiles++;
    const fullPath = path.join(dir, file);
    const content = fs.readFileSync(fullPath, 'utf8');

    // Basic SVG sanity checks
    const hasSvgStart = content.includes('<svg');
    const hasSvgEnd = content.includes('</svg>');
    const hasViewBox = content.includes('viewBox') || content.includes('width=');

    if (hasSvgStart && hasSvgEnd && hasViewBox) {
      validFiles++;
    } else {
      console.error(`Invalid SVG found: ${fullPath}`);
      errors++;
    }
  }
}

console.log(`[pro-motion Asset Validator] Scanned ${totalFiles} SVGs.`);
console.log(`Status: ${validFiles} Valid, ${errors} Errors.`);

if (errors > 0) {
  process.exit(1);
} else {
  console.log("All assets validated successfully!");
}
