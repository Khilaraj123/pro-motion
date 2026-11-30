export interface MaterialPreset {
  color: string;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  transmission?: number;
  ior?: number;
  emissive?: string;
  emissiveIntensity?: number;
  wireframe?: boolean;
}

export interface LightingPreset {
  ambientIntensity: number;
  ambientColor: string;
  keyIntensity: number;
  keyColor: string;
  keyPosition: [number, number, number];
  fillIntensity: number;
  fillColor: string;
  rimIntensity: number;
  rimColor: string;
}

export interface CameraPreset {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

export interface Preset3D {
  id: string;
  name: string;
  description: string;
  backgroundColor: string;
  palette: string[];
  materials: {
    primary: MaterialPreset;
    secondary: MaterialPreset;
    accent: MaterialPreset;
  };
  lighting: LightingPreset;
  camera: CameraPreset;
  animationStyle: 'smooth-damped' | 'snappy-elastic' | 'steady-orbit' | 'cinematic-slow';
  useCases: string[];
}

export const PRESETS_3D: Record<string, Preset3D> = {
  // 1. Space and Science Visualization
  spaceScience: {
    id: 'space-science',
    name: 'Space & Science Visualization',
    description: 'Deep cosmic void with high-contrast solar key lighting, relativistic rim highlights, and star dust.',
    backgroundColor: '#020204',
    palette: ['#020204', '#FFB700', '#00E5FF', '#F8FAFC', '#94A3B8'],
    materials: {
      primary: { color: '#0F172A', metalness: 0.2, roughness: 0.7 },
      secondary: { color: '#0284C7', metalness: 0.4, roughness: 0.3 },
      accent: { color: '#FFB700', metalness: 0.8, roughness: 0.2, emissive: '#FF6B00', emissiveIntensity: 0.5 },
    },
    lighting: {
      ambientIntensity: 0.15,
      ambientColor: '#0E1626',
      keyIntensity: 3.5,
      keyColor: '#FFF5E0',
      keyPosition: [12, 6, 8],
      fillIntensity: 0.4,
      fillColor: '#0284C7',
      rimIntensity: 2.2,
      rimColor: '#00E5FF',
    },
    camera: { position: [0, 2, 10], lookAt: [0, 0, 0], fov: 45 },
    animationStyle: 'steady-orbit',
    useCases: ['Black holes', 'Planetary orbits', 'Astrophysics explainers', 'Satellites'],
  },

  // 2. Technical Infrastructure
  technicalInfrastructure: {
    id: 'technical-infrastructure',
    name: 'Technical Infrastructure & Hardware',
    description: 'Precision engineering aesthetic with dark anodized aluminum, glowing status LEDs, and circuit traces.',
    backgroundColor: '#070B12',
    palette: ['#070B12', '#00ADD8', '#10B981', '#1E293B', '#E2E8F0'],
    materials: {
      primary: { color: '#0F172A', metalness: 0.85, roughness: 0.25 },
      secondary: { color: '#1E293B', metalness: 0.7, roughness: 0.4 },
      accent: { color: '#00ADD8', metalness: 0.3, roughness: 0.2, emissive: '#00ADD8', emissiveIntensity: 0.8 },
    },
    lighting: {
      ambientIntensity: 0.3,
      ambientColor: '#0A0F1D',
      keyIntensity: 2.2,
      keyColor: '#E2E8F0',
      keyPosition: [6, 8, 6],
      fillIntensity: 0.8,
      fillColor: '#1E293B',
      rimIntensity: 2.5,
      rimColor: '#00ADD8',
    },
    camera: { position: [0, 3, 9], lookAt: [0, 0, 0], fov: 40 },
    animationStyle: 'snappy-elastic',
    useCases: ['CPUs & chips', 'Server racks', 'Datacenter architectures', 'Microservices'],
  },

  // 3. Cinematic Product Visualization
  cinematicProduct: {
    id: 'cinematic-product',
    name: 'Cinematic Product Visualization',
    description: 'Apple/Linear-tier commercial showcase with smooth turntable pedestals, studio rim lighting, and specular sheens.',
    backgroundColor: '#090C12',
    palette: ['#090C12', '#F8FAFC', '#38BDF8', '#1E293B'],
    materials: {
      primary: { color: '#0F172A', metalness: 0.95, roughness: 0.15, clearcoat: 1.0 },
      secondary: { color: '#E2E8F0', metalness: 0.8, roughness: 0.2 },
      accent: { color: '#38BDF8', metalness: 0.5, roughness: 0.2 },
    },
    lighting: {
      ambientIntensity: 0.4,
      ambientColor: '#0F172A',
      keyIntensity: 2.5,
      keyColor: '#FFFFFF',
      keyPosition: [8, 10, 6],
      fillIntensity: 1.0,
      fillColor: '#64748B',
      rimIntensity: 3.0,
      rimColor: '#93C5FD',
    },
    camera: { position: [0, 2, 7], lookAt: [0, 0, 0], fov: 35 },
    animationStyle: 'cinematic-slow',
    useCases: ['Hardware launches', 'Gadgets', 'Device mockups', 'SaaS premium hero intros'],
  },

  // 4. Glassmorphism 3D
  glassmorphism: {
    id: 'glassmorphism',
    name: 'Glassmorphism & Frosted Optics',
    description: 'Refractive translucent glass, chromatic aberration rim lighting, and multi-layered depth planes.',
    backgroundColor: '#080A10',
    palette: ['#080A10', '#38BDF8', '#10B981', '#FFFFFF'],
    materials: {
      primary: { color: '#FFFFFF', metalness: 0.1, roughness: 0.05, transmission: 0.9, ior: 1.5 },
      secondary: { color: '#0284C7', metalness: 0.3, roughness: 0.2 },
      accent: { color: '#10B981', metalness: 0.6, roughness: 0.1 },
    },
    lighting: {
      ambientIntensity: 0.5,
      ambientColor: '#0B132B',
      keyIntensity: 3.0,
      keyColor: '#FFFFFF',
      keyPosition: [5, 8, 8],
      fillIntensity: 1.2,
      fillColor: '#0284C7',
      rimIntensity: 3.5,
      rimColor: '#38BDF8',
    },
    camera: { position: [0, 1.5, 6], lookAt: [0, 0, 0], fov: 45 },
    animationStyle: 'smooth-damped',
    useCases: ['Abstract software metaphors', 'Security encryption', 'Data prisms', 'Modern SaaS'],
  },

  // 5. Stylized Educational 3D
  stylizedEducational: {
    id: 'stylized-educational',
    name: 'Stylized Educational 3D',
    description: 'Approachably warm, clean geometric silhouettes, high-contrast readable shapes, and friendly lighting.',
    backgroundColor: '#0C101A',
    palette: ['#0C101A', '#00ADD8', '#F59E0B', '#10B981', '#FFFFFF'],
    materials: {
      primary: { color: '#00ADD8', metalness: 0.1, roughness: 0.5 },
      secondary: { color: '#F59E0B', metalness: 0.1, roughness: 0.4 },
      accent: { color: '#10B981', metalness: 0.2, roughness: 0.3 },
    },
    lighting: {
      ambientIntensity: 0.6,
      ambientColor: '#1E293B',
      keyIntensity: 2.0,
      keyColor: '#FFFFFF',
      keyPosition: [6, 8, 6],
      fillIntensity: 1.2,
      fillColor: '#94A3B8',
      rimIntensity: 1.8,
      rimColor: '#00ADD8',
    },
    camera: { position: [0, 2, 8], lookAt: [0, 0, 0], fov: 42 },
    animationStyle: 'snappy-elastic',
    useCases: ['STEM tutorials', 'Computer science algorithms', 'Interactive science demos'],
  },

  // 6. Minimal 3D
  minimal: {
    id: 'minimal',
    name: 'Swiss Minimal Monochrome 3D',
    description: 'Disciplined mathematical monochrome balance, stark contrast, sharp geometry, and zero decorative fluff.',
    backgroundColor: '#0A0A0C',
    palette: ['#0A0A0C', '#FFFFFF', '#71717A', '#EF4444'],
    materials: {
      primary: { color: '#FFFFFF', metalness: 0.1, roughness: 0.3 },
      secondary: { color: '#27272A', metalness: 0.6, roughness: 0.5 },
      accent: { color: '#EF4444', metalness: 0.2, roughness: 0.2 },
    },
    lighting: {
      ambientIntensity: 0.2,
      ambientColor: '#18181B',
      keyIntensity: 2.8,
      keyColor: '#FFFFFF',
      keyPosition: [0, 10, 5],
      fillIntensity: 0.5,
      fillColor: '#71717A',
      rimIntensity: 1.5,
      rimColor: '#FFFFFF',
    },
    camera: { position: [0, 0, 8], lookAt: [0, 0, 0], fov: 38 },
    animationStyle: 'smooth-damped',
    useCases: ['Architectural essays', 'Design manifestos', 'Engineering philosophy'],
  },

  // 7. Chrome & Metallic 3D
  chromeMetallic: {
    id: 'chrome-metallic',
    name: 'Chrome & Liquid Metal',
    description: 'Mirror-polished chrome surfaces reflecting high-contrast environment maps with liquid distortion.',
    backgroundColor: '#050608',
    palette: ['#050608', '#FFFFFF', '#94A3B8', '#38BDF8'],
    materials: {
      primary: { color: '#FFFFFF', metalness: 1.0, roughness: 0.05 },
      secondary: { color: '#38BDF8', metalness: 0.9, roughness: 0.1 },
      accent: { color: '#E2E8F0', metalness: 0.95, roughness: 0.08 },
    },
    lighting: {
      ambientIntensity: 0.4,
      ambientColor: '#0E1726',
      keyIntensity: 3.5,
      keyColor: '#FFFFFF',
      keyPosition: [8, 8, 8],
      fillIntensity: 1.5,
      fillColor: '#38BDF8',
      rimIntensity: 4.0,
      rimColor: '#E0F2FE',
    },
    camera: { position: [0, 1.8, 6.5], lookAt: [0, 0, 0], fov: 45 },
    animationStyle: 'cinematic-slow',
    useCases: ['Luxury tech', 'Futuristic crypto/fintech', 'Brand stingers', 'Logo reveals'],
  },

  // 8. Low-Poly 3D
  lowPoly: {
    id: 'low-poly',
    name: 'Facet Low-Poly Geometry',
    description: 'Flat-shaded geometric polygon facets celebrating raw polygonal forms with bold flat lighting.',
    backgroundColor: '#0A0E18',
    palette: ['#0A0E18', '#0284C7', '#10B981', '#F59E0B'],
    materials: {
      primary: { color: '#0284C7', metalness: 0.1, roughness: 0.8 },
      secondary: { color: '#10B981', metalness: 0.1, roughness: 0.8 },
      accent: { color: '#F59E0B', metalness: 0.1, roughness: 0.8 },
    },
    lighting: {
      ambientIntensity: 0.5,
      ambientColor: '#1E293B',
      keyIntensity: 2.2,
      keyColor: '#FFFFFF',
      keyPosition: [10, 10, 5],
      fillIntensity: 0.8,
      fillColor: '#475569',
      rimIntensity: 1.5,
      rimColor: '#38BDF8',
    },
    camera: { position: [0, 3, 9], lookAt: [0, 0, 0], fov: 42 },
    animationStyle: 'snappy-elastic',
    useCases: ['Game trailers', 'Indie tech', 'Playful conceptual explainers'],
  },

  // 9. Isometric 3D
  isometric3D: {
    id: 'isometric-3d',
    name: 'True Axonometric Isometric 3D',
    description: 'Orthographic or long-telephoto 30-degree isometric projection with zero perspective distortion.',
    backgroundColor: '#080C14',
    palette: ['#080C14', '#00ADD8', '#38BDF8', '#1E293B', '#10B981'],
    materials: {
      primary: { color: '#1E293B', metalness: 0.5, roughness: 0.3 },
      secondary: { color: '#0F172A', metalness: 0.4, roughness: 0.4 },
      accent: { color: '#00ADD8', metalness: 0.6, roughness: 0.2, emissive: '#00ADD8', emissiveIntensity: 0.5 },
    },
    lighting: {
      ambientIntensity: 0.5,
      ambientColor: '#0E1726',
      keyIntensity: 2.0,
      keyColor: '#FFFFFF',
      keyPosition: [10, 14, 10],
      fillIntensity: 0.8,
      fillColor: '#334155',
      rimIntensity: 2.0,
      rimColor: '#00ADD8',
    },
    camera: { position: [12, 10, 12], lookAt: [0, 0, 0], fov: 25 },
    animationStyle: 'snappy-elastic',
    useCases: ['Cloud architecture diagrams', 'Microservice maps', 'Server room flythroughs'],
  },

  // 10. Abstract Geometric 3D
  abstractGeometric: {
    id: 'abstract-geometric',
    name: 'Kinetic Abstract Geometry',
    description: 'Interlocking geometric toruses, nested cubes, floating ribbons, and algorithmic sculpture arrays.',
    backgroundColor: '#06070B',
    palette: ['#06070B', '#38BDF8', '#FFB700', '#F43F5E', '#FFFFFF'],
    materials: {
      primary: { color: '#0F172A', metalness: 0.9, roughness: 0.1 },
      secondary: { color: '#38BDF8', metalness: 0.8, roughness: 0.2 },
      accent: { color: '#FFB700', metalness: 0.7, roughness: 0.3, emissive: '#FFB700', emissiveIntensity: 0.4 },
    },
    lighting: {
      ambientIntensity: 0.3,
      ambientColor: '#0A0F1D',
      keyIntensity: 2.8,
      keyColor: '#FFFFFF',
      keyPosition: [7, 9, 7],
      fillIntensity: 1.0,
      fillColor: '#1E293B',
      rimIntensity: 3.2,
      rimColor: '#38BDF8',
    },
    camera: { position: [0, 2, 8], lookAt: [0, 0, 0], fov: 44 },
    animationStyle: 'smooth-damped',
    useCases: ['Title sequences', 'Keynote visualizers', 'Conference stings', 'Creative openers'],
  },
};
