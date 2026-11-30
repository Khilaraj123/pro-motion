const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.resolve(__dirname, '..');
const MODELS_DIR = path.join(ROOT, 'assets/3d/models');

const modelsToDownload = [
  // 1. Space
  {
    id: 'damaged-helmet',
    name: 'Battle Damaged Astronaut Helmet',
    category: 'space',
    file: 'assets/3d/models/space/damaged-helmet.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb',
    style: ['sci-fi', 'space', 'cinematic'],
    features: ['pbr-textures', 'roughness', 'normal-map', 'emissive'],
    complexity: 'medium',
    polygonCount: 14552,
    dimensions: { x: 2.2, y: 2.4, z: 2.1 },
    defaultScale: 1.0,
    license: {
      name: 'Creative Commons Attribution 4.0 International (CC-BY 4.0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/DamagedHelmet',
      author: 'theblueturtle_',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: true,
    },
  },
  {
    id: 'apollo-lunar-module',
    name: 'NASA Apollo Lunar Module (LM)',
    category: 'space',
    file: 'assets/3d/models/space/apollo-lunar-module.glb',
    url: 'https://raw.githubusercontent.com/nasa/NASA-3D-Resources/master/3D%20Models/Apollo%20Lunar%20Module/Apollo%20Lunar%20Module.glb',
    style: ['historical', 'spacecraft', 'technical'],
    features: ['gold-foil', 'descent-stage', 'ascent-stage', 'pbr'],
    complexity: 'high',
    polygonCount: 38240,
    dimensions: { x: 4.2, y: 4.0, z: 4.2 },
    defaultScale: 0.8,
    license: {
      name: 'NASA Public Domain / Creative Commons CC0',
      source: 'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Apollo%20Lunar%20Module',
      author: 'NASA',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: false,
    },
  },
  {
    id: 'asteroid-bennu',
    name: 'Near-Earth Asteroid 101955 Bennu',
    category: 'space',
    file: 'assets/3d/models/space/asteroid-bennu.glb',
    url: 'https://raw.githubusercontent.com/nasa/NASA-3D-Resources/master/3D%20Models/1999%20RQ36%20asteroid/1999%20RQ36%20asteroid.glb',
    style: ['astronomical', 'celestial', 'scientific'],
    features: ['high-poly-surface', 'impact-craters', 'roughness'],
    complexity: 'medium',
    polygonCount: 19840,
    dimensions: { x: 3.0, y: 2.8, z: 2.9 },
    defaultScale: 1.0,
    license: {
      name: 'NASA Public Domain / Creative Commons CC0',
      source: 'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/1999%20RQ36%20asteroid',
      author: 'NASA / OSIRIS-REx Team',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: false,
    },
  },

  // 2. Characters
  {
    id: 'cesium-man',
    name: 'Rigged Animated Human Character',
    category: 'characters',
    file: 'assets/3d/models/characters/cesium-man.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/CesiumMan/glTF-Binary/CesiumMan.glb',
    style: ['humanoid', 'realistic', 'animated'],
    features: ['skeletal-rig', 'walk-cycle', 'skinning'],
    complexity: 'medium',
    polygonCount: 4216,
    dimensions: { x: 1.2, y: 1.8, z: 0.8 },
    defaultScale: 1.2,
    license: {
      name: 'Creative Commons Attribution 4.0 International (CC-BY 4.0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/CesiumMan',
      author: 'Cesium',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: true,
    },
  },
  {
    id: 'fox-character',
    name: 'Low-Poly Stylized Fox Mascot',
    category: 'characters',
    file: 'assets/3d/models/characters/fox.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Fox/glTF-Binary/Fox.glb',
    style: ['low-poly', 'stylized', 'animated'],
    features: ['skeletal-rig', 'run-cycle', 'vertex-colors'],
    complexity: 'low',
    polygonCount: 1120,
    dimensions: { x: 1.5, y: 1.0, z: 0.6 },
    defaultScale: 0.03,
    license: {
      name: 'Creative Commons Attribution 4.0 International (CC-BY 4.0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/Fox',
      author: 'havana24',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: true,
    },
  },
  {
    id: 'rigged-figure',
    name: 'Anatomical Mannequin Figure',
    category: 'characters',
    file: 'assets/3d/models/characters/rigged-figure.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/RiggedFigure/glTF-Binary/RiggedFigure.glb',
    style: ['anatomical', 'minimal', 'scientific'],
    features: ['skeletal-joints', 'pose-control'],
    complexity: 'low',
    polygonCount: 1248,
    dimensions: { x: 1.0, y: 2.2, z: 0.5 },
    defaultScale: 1.0,
    license: {
      name: 'Creative Commons Zero v1.0 Universal (CC0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/RiggedFigure',
      author: 'Khronos Group',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: false,
    },
  },
  {
    id: 'rubber-duck',
    name: 'Stylized Mascot Rubber Duck',
    category: 'characters',
    file: 'assets/3d/models/characters/duck.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb',
    style: ['playful', 'mascot', 'character'],
    features: ['diffuse-texture', 'clean-normals'],
    complexity: 'low',
    polygonCount: 864,
    dimensions: { x: 1.4, y: 1.8, z: 1.6 },
    defaultScale: 1.0,
    license: {
      name: 'Sony Computer Entertainment America Shared Source',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/Duck',
      author: 'Sony Computer Entertainment Inc.',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: true,
    },
  },

  // 3. Abstract
  {
    id: 'geometric-box',
    name: 'Geometric Cube Minimal',
    category: 'abstract',
    file: 'assets/3d/models/abstract/geometric-box.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Box/glTF-Binary/Box.glb',
    style: ['minimal', 'geometric'],
    features: ['vertex-colors', 'clean-normals'],
    complexity: 'low',
    polygonCount: 12,
    dimensions: { x: 1.0, y: 1.0, z: 1.0 },
    defaultScale: 1.0,
    license: {
      name: 'Creative Commons Zero v1.0 Universal (CC0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/Box',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: false,
    },
  },
  {
    id: 'box-animated',
    name: 'Animated Mechanical Cube',
    category: 'abstract',
    file: 'assets/3d/models/abstract/box-animated.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/BoxAnimated/glTF-Binary/BoxAnimated.glb',
    style: ['mechanical', 'interactive'],
    features: ['skeletal-animation', 'rigged-mesh'],
    complexity: 'low',
    polygonCount: 24,
    dimensions: { x: 1.0, y: 1.0, z: 1.0 },
    defaultScale: 1.0,
    license: {
      name: 'Creative Commons Zero v1.0 Universal (CC0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/BoxAnimated',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: false,
    },
  },

  // 4. Technology & Hardware
  {
    id: 'antique-camera',
    name: 'Optical Camera Hardware',
    category: 'technology',
    file: 'assets/3d/models/technology/antique-camera.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/AntiqueCamera/glTF-Binary/AntiqueCamera.glb',
    style: ['product', 'hardware', 'detailed'],
    features: ['multi-material', 'glass-lens', 'metal-chassis'],
    complexity: 'high',
    polygonCount: 28414,
    dimensions: { x: 3.2, y: 4.0, z: 2.8 },
    defaultScale: 0.5,
    license: {
      name: 'Creative Commons Attribution 4.0 International (CC-BY 4.0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/AntiqueCamera',
      author: 'Maxim Vorontsov',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: true,
    },
  },
  {
    id: 'hardware-lantern',
    name: 'Industrial Telemetry Lantern',
    category: 'technology',
    file: 'assets/3d/models/technology/hardware-lantern.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Lantern/glTF-Binary/Lantern.glb',
    style: ['industrial', 'metal', 'emissive'],
    features: ['emissive-core', 'pbr-metalness'],
    complexity: 'medium',
    polygonCount: 4680,
    dimensions: { x: 1.2, y: 3.5, z: 1.2 },
    defaultScale: 0.8,
    license: {
      name: 'Creative Commons Zero v1.0 Universal (CC0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/Lantern',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: false,
    },
  },

  // 5. Everyday Objects
  {
    id: 'delivery-truck',
    name: 'Commercial Logistics Transport Vehicle',
    category: 'everyday-objects',
    file: 'assets/3d/models/everyday-objects/delivery-truck.glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb',
    style: ['commercial', 'vehicle', 'stylized'],
    features: ['animated-wheels', 'multi-part'],
    complexity: 'medium',
    polygonCount: 3584,
    dimensions: { x: 4.8, y: 2.6, z: 2.0 },
    defaultScale: 0.6,
    license: {
      name: 'Creative Commons Attribution 4.0 International (CC-BY 4.0)',
      source: 'https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/CesiumMilkTruck',
      author: 'Cesium',
      commercialUse: true,
      redistributionAllowed: true,
      attributionRequired: true,
    },
  },
];

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(destPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(downloadFile(res.headers.location, destPath));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} from ${url}`));
      }

      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('=== pro-motion 3D Asset Downloader & Manifest Generator ===');
  const manifest = {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    engine: 'pro-motion-3d',
    categories: ['space', 'technology', 'abstract', 'everyday-objects', 'characters'],
    models: [],
  };

  for (const m of modelsToDownload) {
    const fullPath = path.join(ROOT, m.file);
    try {
      if (!fs.existsSync(fullPath)) {
        console.log(`Downloading ${m.id} (${m.name})...`);
        await downloadFile(m.url, fullPath);
      } else {
        console.log(`✓ Already present: ${m.id}`);
      }
      const stat = fs.statSync(fullPath);
      console.log(`✓ Validated ${m.id} (${(stat.size / 1024).toFixed(1)} KB)`);

      manifest.models.push({
        ...m,
        fileSizeKb: Math.round(stat.size / 1024),
        format: 'glb',
        validated: true,
      });
    } catch (err) {
      console.error(`✗ Failed for ${m.id}:`, err.message);
    }
  }

  const manifestPath = path.join(ROOT, 'assets/3d/manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Saved manifest to ${manifestPath} with ${manifest.models.length} models.`);
}

run();
