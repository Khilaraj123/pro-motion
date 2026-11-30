import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { EditorialTitle, MetricBadge, BrowserWindow } from '../../components';
import { KineticHeadline, SlideIn, ScaleReveal } from '../../presets';

// ============================================================================
// 1. ThreeDWithText: 3D Scene with 2D Kinetic Typography Overlay
// ============================================================================
export interface ThreeDWithTextProps {
  threeContent: React.ReactNode;
  title: string;
  subtitle?: string;
  highlightWords?: string[];
  highlightColor?: string;
  badge?: string;
  width?: number;
  height?: number;
}

export const ThreeDWithText: React.FC<ThreeDWithTextProps> = ({
  threeContent,
  title,
  subtitle,
  highlightWords = [],
  highlightColor = '#00ADD8',
  badge,
  width = 1920,
  height = 1080,
}) => {
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', backgroundColor: '#070B12' }}>
      {/* 3D Background Canvas */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={width} height={height}>
          {threeContent}
        </ThreeCanvas>
      </div>

      {/* 2D Overlay Elements */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          padding: '100px 140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        {badge && (
          <SlideIn direction="down" distance={30} delay={5}>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 18px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(0, 173, 216, 0.15)',
                border: `1.5px solid ${highlightColor}`,
                color: highlightColor,
                fontSize: '13px',
                fontWeight: 800,
                letterSpacing: '0.12em',
              }}
            >
              {badge}
            </div>
          </SlideIn>
        )}

        <div style={{ maxWidth: '900px' }}>
          <KineticHeadline
            title={title}
            subtitle={subtitle}
            delay={15}
            highlightWords={highlightWords}
            highlightColor={highlightColor}
          />
        </div>

        <div style={{ width: '100%' }} />
      </div>
    </div>
  );
};

// ============================================================================
// 2. ThreeDWithAnnotations: Floating 2D callout pins across 3D coordinates
// ============================================================================
export interface AnnotationPin {
  id: string;
  xPct: number; // 0 to 100%
  yPct: number; // 0 to 100%
  label: string;
  value?: string;
  color?: string;
  delay?: number;
}

export const ThreeDWithAnnotations: React.FC<{
  threeContent: React.ReactNode;
  pins: AnnotationPin[];
  width?: number;
  height?: number;
}> = ({ threeContent, pins, width = 1920, height = 1080 }) => {
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', backgroundColor: '#070B12' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={width} height={height}>
          {threeContent}
        </ThreeCanvas>
      </div>

      <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
        {pins.map((pin) => (
          <div
            key={pin.id}
            style={{
              position: 'absolute',
              left: `${pin.xPct}%`,
              top: `${pin.yPct}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <ScaleReveal delay={pin.delay ?? 10}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(10px)',
                  border: `1.5px solid ${pin.color || '#00ADD8'}`,
                  borderRadius: '8px',
                  padding: '6px 14px',
                  boxShadow: `0 0 20px ${pin.color || '#00ADD8'}40`,
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: pin.color || '#00ADD8' }} />
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>{pin.label}</span>
                {pin.value && (
                  <span style={{ fontSize: '12px', color: pin.color || '#00ADD8', fontFamily: 'monospace' }}>
                    {pin.value}
                  </span>
                )}
              </div>
            </ScaleReveal>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 3. ThreeDWithSVGOverlay: 3D Scene wrapped inside an SVG UI frame
// ============================================================================
export const ThreeDWithSVGOverlay: React.FC<{
  threeContent: React.ReactNode;
  url?: string;
  width?: number;
  height?: number;
}> = ({ threeContent, url = 'https://omniengine.internal/cluster-3d', width = 1920, height = 1080 }) => {
  return (
    <div style={{ width, height, backgroundColor: '#070B12', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <BrowserWindow width={1280} height={720} url={url}>
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
          <ThreeCanvas width={1280} height={660}>
            {threeContent}
          </ThreeCanvas>
        </div>
      </BrowserWindow>
    </div>
  );
};

// ============================================================================
// 4. ThreeDExplainerScene: Complete Technical 3D Explainer Stage
// ============================================================================
export const ThreeDExplainerScene: React.FC<{
  threeContent: React.ReactNode;
  figureNumber?: string;
  category?: string;
  headline: string;
  metrics?: Array<{ label: string; value: string; color?: string }>;
  width?: number;
  height?: number;
}> = ({
  threeContent,
  figureNumber = 'FIG. 01',
  category = '3D HARDWARE VISUALIZATION',
  headline,
  metrics = [],
  width = 1920,
  height = 1080,
}) => {
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', backgroundColor: '#070B12' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ThreeCanvas width={width} height={height}>
          {threeContent}
        </ThreeCanvas>
      </div>

      <div style={{ position: 'absolute', inset: 0, zIndex: 10, padding: '90px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
        <EditorialTitle figureNumber={figureNumber} category={category} headline={headline} />

        <div style={{ display: 'flex', gap: '20px' }}>
          {metrics.map((m, i) => (
            <MetricBadge key={i} label={m.label} value={m.value} color={m.color || '#00ADD8'} delay={15 + i * 5} />
          ))}
        </div>
      </div>
    </div>
  );
};
