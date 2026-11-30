const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function findBlender() {
  // 1. Check custom environment variable
  if (process.env.BLENDER_PATH && fs.existsSync(process.env.BLENDER_PATH)) {
    return process.env.BLENDER_PATH;
  }

  // 2. Check PATH
  try {
    const whichCmd = process.platform === 'win32' ? 'where blender' : 'which blender';
    const out = execSync(whichCmd, { stdio: ['pipe', 'pipe', 'ignore'] }).toString().trim().split('\n')[0].trim();
    if (out && fs.existsSync(out)) return out;
  } catch (e) {}

  // 3. Platform-specific common paths
  if (process.platform === 'win32') {
    const programFiles = [
      process.env['ProgramFiles'] || 'C:\\Program Files',
      process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)',
      process.env['LOCALAPPDATA'] || 'C:\\Users\\' + (process.env.USERNAME || 'user') + '\\AppData\\Local'
    ];

    for (const pf of programFiles) {
      const bfDir = path.join(pf, 'Blender Foundation');
      if (fs.existsSync(bfDir)) {
        try {
          const subdirs = fs.readdirSync(bfDir);
          for (const sub of subdirs) {
            const candidate = path.join(bfDir, sub, 'blender.exe');
            if (fs.existsSync(candidate)) return candidate;
          }
        } catch (err) {}
      }
    }
  } else if (process.platform === 'darwin') {
    const macPaths = [
      '/Applications/Blender.app/Contents/MacOS/Blender',
      path.join(process.env.HOME || '', 'Applications/Blender.app/Contents/MacOS/Blender')
    ];
    for (const p of macPaths) {
      if (fs.existsSync(p)) return p;
    }
  } else {
    const linuxPaths = ['/usr/bin/blender', '/usr/local/bin/blender', '/snap/bin/blender'];
    for (const p of linuxPaths) {
      if (fs.existsSync(p)) return p;
    }
  }

  return null;
}

function check() {
  console.log('--- pro-motion Blender Detection Engine ---');
  const blenderExe = findBlender();

  if (blenderExe) {
    try {
      const verOut = execSync(`"${blenderExe}" --version`, { stdio: ['pipe', 'pipe', 'ignore'] }).toString();
      const match = verOut.match(/Blender\s+([0-9.]+)/i);
      const version = match ? match[1] : 'Unknown';
      console.log('Status: [AVAILABLE]');
      console.log(`Executable Path: ${blenderExe}`);
      console.log(`Detected Version: ${version}`);
      console.log('Capabilities Enabled: Procedural Python modeling, offline high-fidelity rendering, GLB optimization.');
      return { installed: true, path: blenderExe, version };
    } catch (err) {
      console.log(`Blender found at ${blenderExe} but failed to execute: ${err.message}`);
    }
  }

  console.log('Status: [NOT INSTALLED]');
  console.log('Notice: Blender is optional. The pro-motion 3D engine will operate in Three.js Procedural Mode.');
  console.log('Enabled Fallbacks:');
  console.log('  ✓ Three.js / React Three Fiber procedural geometry');
  console.log('  ✓ Curated GLB asset loading');
  console.log('  ✓ Deterministic frame-based Remotion animations');
  console.log('  ✓ Real-time WebGL rendering');
  console.log('To install Blender (optional for advanced simulation/baking): https://www.blender.org/download/');
  console.log('Or set the BLENDER_PATH environment variable to your blender executable.');

  return { installed: false, path: null, version: null };
}

if (require.main === module) {
  check();
}

module.exports = { findBlender, check };
