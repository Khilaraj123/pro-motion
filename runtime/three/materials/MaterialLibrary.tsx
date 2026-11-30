import React, { useMemo } from 'react';
import * as THREE from 'three';

export interface MaterialDef {
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  emissive?: string;
  emissiveIntensity?: number;
  transmission?: number;
  ior?: number;
  wireframe?: boolean;
}

export const MATERIAL_DEFS: Record<string, MaterialDef> = {
  titaniumGrade5: {
    name: 'Aerospace Grade 5 Titanium',
    color: '#CBD5E1',
    metalness: 0.95,
    roughness: 0.15,
  },
  matteGraphite: {
    name: 'Matte Architectural Graphite',
    color: '#1E293B',
    metalness: 0.2,
    roughness: 0.7,
  },
  frostedGlass: {
    name: 'Frosted Borosilicate Glass',
    color: '#E0F2FE',
    metalness: 0.05,
    roughness: 0.2,
    transmission: 0.92,
    ior: 1.52,
  },
  siliconDie: {
    name: 'Monolithic Silicon Die',
    color: '#0F172A',
    metalness: 0.85,
    roughness: 0.2,
    emissive: '#00ADD8',
    emissiveIntensity: 0.35,
  },
  pcbSubstrate: {
    name: 'FR-4 PCB Substrate',
    color: '#047857',
    metalness: 0.1,
    roughness: 0.6,
  },
  goldContact: {
    name: 'Electroplated 24K Gold Contacts',
    color: '#F59E0B',
    metalness: 0.98,
    roughness: 0.1,
  },
  cyberEmissive: {
    name: 'High-Luminance Status Cyan',
    color: '#00ADD8',
    metalness: 0.0,
    roughness: 0.2,
    emissive: '#00ADD8',
    emissiveIntensity: 1.5,
  },
  deepSpaceVoid: {
    name: 'Deep Cosmic Void Velvet',
    color: '#020204',
    metalness: 0.0,
    roughness: 1.0,
  },
  solarAccretion: {
    name: 'Relativistic Accretion Plasma',
    color: '#FF6B00',
    metalness: 0.1,
    roughness: 0.3,
    emissive: '#FFB700',
    emissiveIntensity: 2.2,
  },
  anodizedAluminum: {
    name: 'Bead-Blasted Anodized Aluminum',
    color: '#64748B',
    metalness: 0.88,
    roughness: 0.32,
  },
};

export interface PBRMaterialProps {
  preset?: keyof typeof MATERIAL_DEFS;
  color?: string;
  metalness?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  wireframe?: boolean;
}

export const PBRMaterial: React.FC<PBRMaterialProps> = ({
  preset,
  color,
  metalness,
  roughness,
  emissive,
  emissiveIntensity,
  wireframe = false,
}) => {
  const base = preset ? MATERIAL_DEFS[preset] : undefined;

  const finalColor = color ?? base?.color ?? '#FFFFFF';
  const finalMetalness = metalness ?? base?.metalness ?? 0.5;
  const finalRoughness = roughness ?? base?.roughness ?? 0.5;
  const finalEmissive = emissive ?? base?.emissive ?? '#000000';
  const finalEmissiveIntensity = emissiveIntensity ?? base?.emissiveIntensity ?? 0;

  return (
    <meshStandardMaterial
      color={finalColor}
      metalness={finalMetalness}
      roughness={finalRoughness}
      emissive={finalEmissive}
      emissiveIntensity={finalEmissiveIntensity}
      wireframe={wireframe}
    />
  );
};
