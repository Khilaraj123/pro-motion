const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

// -------------------------------------------------------------
// 1. LOGOS (Delegated to install_official_logos.js)
// -------------------------------------------------------------
console.log('Building assets... (Run node scripts/install_official_logos.js to refresh logos)');

// -------------------------------------------------------------
// 2. ILLUSTRATIONS (Architectural & hardware vector elements)
// -------------------------------------------------------------
const illustrations = {
  'server-rack.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320">
  <rect x="20" y="20" width="200" height="280" rx="12" fill="#0E1626" stroke="#2563EB" stroke-width="3"/>
  <rect x="36" y="44" width="168" height="40" rx="6" fill="#172554" stroke="#3B82F6" stroke-width="2"/>
  <circle cx="56" cy="64" r="5" fill="#10B981"/>
  <circle cx="72" cy="64" r="5" fill="#38BDF8"/>
  <line x1="120" y1="64" x2="184" y2="64" stroke="#60A5FA" stroke-width="3" stroke-dasharray="6 4"/>
  <rect x="36" y="104" width="168" height="40" rx="6" fill="#172554" stroke="#3B82F6" stroke-width="2"/>
  <circle cx="56" cy="124" r="5" fill="#10B981"/>
  <circle cx="72" cy="124" r="5" fill="#38BDF8"/>
  <line x1="120" y1="124" x2="184" y2="124" stroke="#60A5FA" stroke-width="3" stroke-dasharray="6 4"/>
  <rect x="36" y="164" width="168" height="40" rx="6" fill="#172554" stroke="#3B82F6" stroke-width="2"/>
  <circle cx="56" cy="184" r="5" fill="#10B981"/>
  <circle cx="72" cy="184" r="5" fill="#F59E0B"/>
  <line x1="120" y1="184" x2="184" y2="184" stroke="#60A5FA" stroke-width="3" stroke-dasharray="6 4"/>
  <rect x="36" y="224" width="168" height="40" rx="6" fill="#172554" stroke="#3B82F6" stroke-width="2"/>
  <circle cx="56" cy="244" r="5" fill="#10B981"/>
  <circle cx="72" cy="244" r="5" fill="#38BDF8"/>
  <line x1="120" y1="244" x2="184" y2="244" stroke="#60A5FA" stroke-width="3" stroke-dasharray="6 4"/>
</svg>`,

  'database.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240">
  <ellipse cx="100" cy="50" rx="70" ry="24" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
  <path d="M30 50 L30 110 C30 124 60 134 100 134 C140 134 170 124 170 110 L170 50" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
  <ellipse cx="100" cy="110" rx="70" ry="24" fill="none" stroke="#38BDF8" stroke-width="3"/>
  <path d="M30 110 L30 170 C30 184 60 194 100 194 C140 194 170 184 170 170 L170 110" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
  <ellipse cx="100" cy="170" rx="70" ry="24" fill="none" stroke="#38BDF8" stroke-width="3"/>
  <circle cx="100" cy="50" r="8" fill="#38BDF8"/>
  <line x1="80" y1="110" x2="120" y2="110" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
</svg>`,

  'cloud-infrastructure.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 180">
  <path d="M60 140 L200 140 C222 140 240 122 240 100 C240 80 226 64 206 61 C202 38 182 20 158 20 C140 20 124 29 116 44 C110 41 104 40 98 40 C76 40 58 58 58 80 C58 84 59 87 60 90 C42 94 28 110 28 130 C28 146 42 160 60 160 Z" fill="#0B132B" stroke="#60A5FA" stroke-width="3"/>
  <circle cx="100" cy="100" r="14" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="160" cy="100" r="14" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
  <line x1="114" y1="100" x2="146" y2="100" stroke="#38BDF8" stroke-width="3" stroke-dasharray="4 2"/>
</svg>`,

  'browser-frame.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">
  <rect x="4" y="4" width="392" height="252" rx="10" fill="#0F172A" stroke="#334155" stroke-width="2"/>
  <path d="M4 4 L396 4 C396 4 396 40 396 40 L4 40 Z" fill="#1E293B"/>
  <circle cx="24" cy="22" r="5" fill="#EF4444"/>
  <circle cx="40" cy="22" r="5" fill="#F59E0B"/>
  <circle cx="56" cy="22" r="5" fill="#10B981"/>
  <rect x="80" y="12" width="240" height="20" rx="4" fill="#0F172A" stroke="#334155" stroke-width="1"/>
  <text x="92" y="26" fill="#94A3B8" font-family="monospace" font-size="10">https://api.domain.internal/checkout</text>
</svg>`,

  'code-editor-frame.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 280">
  <rect x="4" y="4" width="432" height="272" rx="12" fill="#0B0F19" stroke="#1E293B" stroke-width="2"/>
  <rect x="4" y="4" width="432" height="38" rx="12" fill="#111827"/>
  <circle cx="26" cy="23" r="5" fill="#EF4444"/>
  <circle cx="42" cy="23" r="5" fill="#F59E0B"/>
  <circle cx="58" cy="23" r="5" fill="#10B981"/>
  <rect x="84" y="10" width="120" height="26" rx="4" fill="#1F2937"/>
  <text x="96" y="27" fill="#E5E7EB" font-family="monospace" font-size="11">Program.cs</text>
  <text x="28" y="70" fill="#6B7280" font-family="monospace" font-size="12">01</text>
  <text x="56" y="70" fill="#F43F5E" font-family="monospace" font-size="12">var</text>
  <text x="86" y="70" fill="#E5E7EB" font-family="monospace" font-size="12">builder = WebApplication.Create();</text>
  <text x="28" y="96" fill="#6B7280" font-family="monospace" font-size="12">02</text>
  <text x="56" y="96" fill="#38BDF8" font-family="monospace" font-size="12">app.UseMiddleware&lt;Auth&gt;();</text>
  <text x="28" y="122" fill="#6B7280" font-family="monospace" font-size="12">03</text>
  <text x="56" y="122" fill="#10B981" font-family="monospace" font-size="12">app.MapPost("/checkout", Handle);</text>
</svg>`,

  'api-gateway.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <polygon points="100,20 180,66 180,154 100,180 20,154 20,66" fill="#1E1B4B" stroke="#6366F1" stroke-width="3"/>
  <circle cx="100" cy="100" r="36" fill="#312E81" stroke="#A855F7" stroke-width="2"/>
  <polygon points="100,75 115,100 100,125 85,100" fill="#00D2FF"/>
</svg>`,

  'isometric-cube.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
  <polygon points="80,15 145,52 80,90 15,52" fill="#38BDF8"/>
  <polygon points="15,52 80,90 80,150 15,112" fill="#0284C7"/>
  <polygon points="145,52 80,90 80,150 145,112" fill="#0369A1"/>
</svg>`,

  'arrow-connectors.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 100">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" />
    </marker>
  </defs>
  <path d="M 20 50 L 260 50" stroke="#38BDF8" stroke-width="3" stroke-dasharray="8 6" marker-end="url(#arrow)"/>
</svg>`
};

const illDir = path.join(ROOT, 'assets/illustrations');
ensureDir(illDir);
for (const [filename, content] of Object.entries(illustrations)) {
  fs.writeFileSync(path.join(illDir, filename), content.trim());
}
console.log(`Generated ${Object.keys(illustrations).length} illustrations in assets/illustrations/`);

// -------------------------------------------------------------
// 3. ICONS
// -------------------------------------------------------------
const icons = {
  'shield-check.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  'cpu.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>`,
  'network.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#A855F7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><line x1="5" y1="16" x2="5" y2="12"/><line x1="19" y1="16" x2="19" y2="12"/><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="8" x2="12" y2="12"/></svg>`,
  'activity.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
};

const iconDir = path.join(ROOT, 'assets/icons');
ensureDir(iconDir);
for (const [filename, content] of Object.entries(icons)) {
  fs.writeFileSync(path.join(iconDir, filename), content.trim());
}
console.log(`Generated ${Object.keys(icons).length} icons in assets/icons/`);

// -------------------------------------------------------------
// 4. BACKGROUNDS & TEXTURES
// -------------------------------------------------------------
const backgrounds = {
  'dot-grid.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
  <circle cx="20" cy="20" r="1.5" fill="rgba(255, 255, 255, 0.15)"/>
</svg>`,
  'isometric-grid.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="103.923" viewBox="0 0 60 103.923">
  <path d="M30 0 L60 17.32 L60 51.96 L30 69.28 L0 51.96 L0 17.32 Z" fill="none" stroke="rgba(56, 189, 248, 0.12)" stroke-width="1"/>
  <path d="M30 69.28 L60 86.6 L60 121.24 L30 138.56 L0 121.24 L0 86.6 Z" fill="none" stroke="rgba(56, 189, 248, 0.12)" stroke-width="1"/>
</svg>`,
  'noise-overlay.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
  <filter id="noiseFilter">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.08 0"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
</svg>`
};

const bgDir = path.join(ROOT, 'assets/backgrounds');
ensureDir(bgDir);
for (const [filename, content] of Object.entries(backgrounds)) {
  fs.writeFileSync(path.join(bgDir, filename), content.trim());
}
console.log(`Generated ${Object.keys(backgrounds).length} background assets in assets/backgrounds/`);

// -------------------------------------------------------------
// 5. FONTS CONFIGURATION
// -------------------------------------------------------------
const fontConfig = {
  typographyCatalog: {
    heroDisplay: [
      { name: "Space Grotesk", weights: [700, 800], remotionPkg: "@remotion/google-fonts/SpaceGrotesk" },
      { name: "Syne", weights: [800], remotionPkg: "@remotion/google-fonts/Syne" },
      { name: "Inter", weights: [700, 900], remotionPkg: "@remotion/google-fonts/Inter" }
    ],
    monospaceTechnical: [
      { name: "JetBrains Mono", weights: [400, 500, 700], remotionPkg: "@remotion/google-fonts/JetBrainsMono" },
      { name: "Fira Code", weights: [400, 600], remotionPkg: "@remotion/google-fonts/FiraCode" }
    ],
    editorialBody: [
      { name: "Plus Jakarta Sans", weights: [400, 500, 600], remotionPkg: "@remotion/google-fonts/PlusJakartaSans" },
      { name: "Outfit", weights: [400, 600], remotionPkg: "@remotion/google-fonts/Outfit" }
    ]
  }
};
fs.writeFileSync(path.join(ROOT, 'assets/fonts/fonts.json'), JSON.stringify(fontConfig, null, 2));

// -------------------------------------------------------------
// 6. SOUND EFFECTS CATALOG & GUIDELINES
// -------------------------------------------------------------
const sfxCatalog = {
  categories: {
    uiClicks: [
      { name: "ui_click_soft.wav", use: "Button press, node lock, selection", recommendedDurationMs: 80 },
      { name: "ui_switch_toggle.wav", use: "State toggle, route switch", recommendedDurationMs: 120 }
    ],
    whooshes: [
      { name: "whoosh_fast_air.wav", use: "Camera zoom-in, rapid transition", recommendedDurationMs: 350 },
      { name: "whoosh_subtle_pan.wav", use: "Scene horizontal slide", recommendedDurationMs: 500 }
    ],
    impacts: [
      { name: "impact_deep_thud.wav", use: "Hero title drop, server rack mount", recommendedDurationMs: 650 },
      { name: "impact_digital_chime.wav", use: "Success 200 OK arrival", recommendedDurationMs: 400 }
    ],
    digitalGlitches: [
      { name: "digital_glitch_burst.wav", use: "Error 500, short circuit, cyber wipe", recommendedDurationMs: 200 }
    ],
    ambientDrones: [
      { name: "server_room_hum_loop.wav", use: "Background technical ambiance (vol 0.15)", loop: true }
    ]
  },
  sourcingGuidelines: "Use royalty-free CC0 audio from freesound.org or soniss GDC packs."
};
fs.writeFileSync(path.join(ROOT, 'assets/sound-effects/catalog.json'), JSON.stringify(sfxCatalog, null, 2));

// -------------------------------------------------------------
// 7. LICENSES FILE
// -------------------------------------------------------------
const licenseContent = `# Asset Pack Licenses & Attribution

All assets included directly within the pro-motion skill pack are open-source and copyright-safe:

1. **Logos**: Brand marks and project logos (.NET, Docker, React, C#, etc.) are trademarks of their respective foundations/companies, included for editorial and explanatory representation under fair use / nominative use guidelines.
2. **Icons**: Derived from Feather / Lucide icons under the MIT License.
3. **Illustrations & Vector Shapes**: Custom authored SVG vector components created for pro-motion, released under CC0 / MIT License.
4. **Fonts**: Google Fonts (OFL - Open Font License).
5. **Sound Effects**: Curated specifications for CC0 Public Domain audio files.
`;
fs.writeFileSync(path.join(ROOT, 'assets/LICENSES/LICENSE.md'), licenseContent.trim());

console.log("All asset libraries, catalogs, and license files created successfully!");
