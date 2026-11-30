const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const entryFile = process.argv[2] || 'src/index.ts';
const compId = process.argv[3] || 'HttpRequestExplainer';
const outDir = path.resolve(process.argv[4] || 'out/previews');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log(`Generating keyframe preview stills for ${compId}...`);

const checkFrames = [30, 180, 450, 700, 850];

for (const f of checkFrames) {
  const outFile = path.join(outDir, `frame-${f}.png`);
  const cmd = `npx remotion still ${entryFile} ${compId} "${outFile}" --frame ${f}`;
  console.log(`Extracting frame ${f} -> ${outFile}`);
  try {
    execSync(cmd, { stdio: 'inherit' });
  } catch (err) {
    console.warn(`Frame still extraction skipped or failed (Remotion not installed locally). Command: ${cmd}`);
  }
}

console.log("Preview still command completed.");
