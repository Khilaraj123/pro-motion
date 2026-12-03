const fs = require('fs');
const path = require('path');

/**
 * CLI Pipeline: Layered SVG Character Importer & Rig Generator
 * Usage: node scripts/import-svg-character.js <input.svg> <character-name>
 */
const PART_MATCHERS = [
  { canonical: 'head', patterns: [/head/i, /cranium/i, /face/i] },
  { canonical: 'hair', patterns: [/hair/i, /bangs/i, /crest/i] },
  { canonical: 'eyes', patterns: [/eye(?!brow)/i, /pupil/i, /visor/i] },
  { canonical: 'eyebrows', patterns: [/eyebrow/i, /brow/i] },
  { canonical: 'mouth', patterns: [/mouth/i, /lips/i, /viseme/i] },
  { canonical: 'torso', patterns: [/torso/i, /chest/i, /body/i, /pelvis/i, /jacket/i] },
  { canonical: 'leftUpperArm', patterns: [/arm_l_upper/i, /left.?upper.?arm/i, /l_arm_upper/i, /arm_l/i, /left.?arm/i] },
  { canonical: 'leftLowerArm', patterns: [/forearm_l/i, /left.?lower.?arm/i, /left.?forearm/i, /hand_l/i] },
  { canonical: 'rightUpperArm', patterns: [/arm_r_upper/i, /right.?upper.?arm/i, /r_arm_upper/i, /arm_r/i, /right.?arm/i] },
  { canonical: 'rightLowerArm', patterns: [/forearm_r/i, /right.?lower.?arm/i, /right.?forearm/i, /hand_r/i] },
  { canonical: 'leftUpperLeg', patterns: [/leg_l_thigh/i, /left.?upper.?leg/i, /left.?thigh/i, /leg_l/i, /left.?leg/i] },
  { canonical: 'leftLowerLeg', patterns: [/shin_l/i, /left.?lower.?leg/i, /left.?shin/i, /boot_l/i, /left.?foot/i] },
  { canonical: 'rightUpperLeg', patterns: [/leg_r_thigh/i, /right.?upper.?leg/i, /right.?thigh/i, /leg_r/i, /right.?leg/i] },
  { canonical: 'rightLowerLeg', patterns: [/shin_r/i, /right.?lower.?leg/i, /right.?shin/i, /boot_r/i, /right.?foot/i] },
];

function classify(id, label) {
  const combined = `${id} ${label}`;
  for (const m of PART_MATCHERS) {
    if (m.patterns.some((p) => p.test(combined))) return m.canonical;
  }
  return id;
}

function run() {
  const inputSvg = process.argv[2];
  const charName = process.argv[3];

  if (!inputSvg || !charName) {
    console.log('Usage: node scripts/import-svg-character.js <input.svg> <character-name>');
    process.exit(1);
  }

  const absInput = path.resolve(inputSvg);
  if (!fs.existsSync(absInput)) {
    console.error(`Input SVG not found: ${absInput}`);
    process.exit(1);
  }

  const svgText = fs.readFileSync(absInput, 'utf8');
  const vbMatch = svgText.match(/viewBox=["']\s*([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*["']/i);
  const vbW = vbMatch ? parseFloat(vbMatch[3]) : 240;
  const vbH = vbMatch ? parseFloat(vbMatch[4]) : 380;

  const innerMatch = svgText.match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
  const inner = innerMatch ? innerMatch[1] : svgText;

  const extracted = [];
  let idx = 0;
  while (idx < inner.length) {
    const start = inner.indexOf('<g', idx);
    if (start === -1) break;
    const openEnd = inner.indexOf('>', start);
    if (openEnd === -1) break;
    const attrs = inner.slice(start + 2, openEnd);
    let depth = 1;
    let cursor = openEnd + 1;
    while (cursor < inner.length && depth > 0) {
      const nextOpen = inner.indexOf('<g', cursor);
      const nextClose = inner.indexOf('</g>', cursor);
      if (nextClose === -1) break;
      if (nextOpen !== -1 && nextOpen < nextClose) {
        depth++;
        cursor = nextOpen + 2;
      } else {
        depth--;
        cursor = nextClose + 4;
      }
    }
    const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
    const labelMatch = attrs.match(/inkscape:label=["']([^"']+)["']/i);
    const id = idMatch ? idMatch[1] : `part_${extracted.length + 1}`;
    const label = labelMatch ? labelMatch[1] : id;
    extracted.push({
      id,
      label,
      canonical: classify(id, label),
      markup: inner.slice(start, cursor),
    });
    idx = cursor;
  }

  const ROOT = path.resolve(__dirname, '..');
  const charDir = path.join(ROOT, 'assets', 'characters', charName);
  const subdirs = ['source', 'parts', 'rig', 'expressions', 'poses', 'animation-clips', 'previews'];
  subdirs.forEach((d) => fs.mkdirSync(path.join(charDir, d), { recursive: true }));

  fs.copyFileSync(absInput, path.join(charDir, 'source', `${charName}.svg`));

  const partsMapping = {};
  extracted.forEach((p) => {
    const partPath = path.join(charDir, 'parts', `${p.canonical}.svg`);
    const wrapped = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}">\n${p.markup}\n</svg>`;
    fs.writeFileSync(partPath, wrapped);
    partsMapping[p.canonical] = `parts/${p.canonical}.svg`;
  });

  const rig = {
    characterId: charName,
    name: charName,
    version: '1.0.0',
    viewBox: { width: vbW, height: vbH },
    groundPlaneY: vbH * 0.95,
    root: {
      id: 'root',
      name: 'Root',
      pivot: [vbW * 0.5, vbH * 0.94],
      children: [
        {
          id: 'torso',
          name: 'Torso',
          partKey: 'torso',
          pivot: [vbW * 0.5, vbH * 0.6],
          children: [
            { id: 'head', name: 'Head', partKey: 'head', pivot: [vbW * 0.5, vbH * 0.3] },
            { id: 'leftUpperArm', name: 'Left Arm', partKey: 'leftUpperArm', pivot: [vbW * 0.4, vbH * 0.38] },
            { id: 'rightUpperArm', name: 'Right Arm', partKey: 'rightUpperArm', pivot: [vbW * 0.6, vbH * 0.38] },
            { id: 'leftUpperLeg', name: 'Left Leg', partKey: 'leftUpperLeg', pivot: [vbW * 0.44, vbH * 0.61] },
            { id: 'rightUpperLeg', name: 'Right Leg', partKey: 'rightUpperLeg', pivot: [vbW * 0.56, vbH * 0.61] },
          ],
        },
      ],
    },
  };
  fs.writeFileSync(path.join(charDir, 'rig', 'rig.json'), JSON.stringify(rig, null, 2));

  const metadata = {
    id: charName,
    name: charName,
    style: 'cartoon',
    sourceSvg: `source/${charName}.svg`,
    rigFile: 'rig/rig.json',
    viewBox: { width: vbW, height: vbH },
    coordinateSystem: 'svg-top-left-px',
    parts: partsMapping,
    supportedExpressions: ['neutral', 'happy', 'sad', 'angry', 'surprised', 'confused'],
    supportedClips: ['idle', 'walk', 'wave', 'talk', 'jump'],
    license: 'Custom / Pro-Motion',
  };
  fs.writeFileSync(path.join(charDir, 'metadata.json'), JSON.stringify(metadata, null, 2));

  console.log(`[pro-motion SVG Importer] Imported '${charName}' (${extracted.length} layers)`);
  if (extracted.length < 3) {
    console.warn('WARNING: Flat SVG detected (< 3 layers). Separate body parts in Inkscape for full joint rigging.');
  }
  console.log(`Output directory: ${charDir}`);
}

run();
