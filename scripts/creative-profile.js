#!/usr/bin/env node
/**
 * Manage reusable Creative Profiles in profiles/.
 * Usage:
 *   node scripts/creative-profile.js list
 *   node scripts/creative-profile.js show <id>
 *   node scripts/creative-profile.js create <id> --base technical-explainer --name "My Brand"
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PROFILES_DIR = path.join(ROOT, 'profiles');
const BUILTIN_IDS = [
  'technical-explainer',
  'swiss-editorial',
  'anime-action',
  'cartoon-character',
  'cinematic-3d-product',
  'space-science',
];

function ensureDir() {
  if (!fs.existsSync(PROFILES_DIR)) fs.mkdirSync(PROFILES_DIR, { recursive: true });
}

function listProfiles() {
  ensureDir();
  const custom = fs
    .readdirSync(PROFILES_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''));
  console.log('Built-in Creative Profiles (runtime/creative/creativeProfiles.ts):');
  BUILTIN_IDS.forEach((id) => console.log(`  - ${id}`));
  console.log('\nCustom Saved Profiles (profiles/*.json):');
  if (custom.length === 0) {
    console.log('  (none yet)');
  } else {
    custom.forEach((id) => console.log(`  - ${id}`));
  }
}

function showProfile(id) {
  const customPath = path.join(PROFILES_DIR, `${id}.json`);
  if (fs.existsSync(customPath)) {
    console.log(fs.readFileSync(customPath, 'utf8'));
    return;
  }
  if (BUILTIN_IDS.includes(id)) {
    console.log(`"${id}" is a built-in profile defined in runtime/creative/creativeProfiles.ts.`);
    return;
  }
  console.error(`Profile "${id}" not found.`);
  process.exit(1);
}

function createProfile(id, args) {
  ensureDir();
  const outPath = path.join(PROFILES_DIR, `${id}.json`);
  if (fs.existsSync(outPath)) {
    console.error(`Profile "${id}" already exists at ${outPath}`);
    process.exit(1);
  }
  let base = 'technical-explainer';
  let name = id;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--base') base = args[++i] || base;
    if (args[i] === '--name') name = args[++i] || name;
  }
  const template = {
    id,
    extends: base,
    name,
    description: `Custom creative profile extending ${base}`,
    overrides: {
      colorPalette: {},
      typography: {},
      motionPersonality: undefined,
      soundIdentity: {},
    },
  };
  fs.writeFileSync(outPath, JSON.stringify(template, null, 2) + '\n', 'utf8');
  console.log(`Created custom creative profile at profiles/${id}.json`);
}

const [, , cmd, id, ...rest] = process.argv;
if (!cmd || cmd === 'list') {
  listProfiles();
} else if (cmd === 'show' && id) {
  showProfile(id);
} else if (cmd === 'create' && id) {
  createProfile(id, rest);
} else {
  console.log('Usage: node scripts/creative-profile.js <list|show <id>|create <id> [--base <id>] [--name "<name>"]>');
}
