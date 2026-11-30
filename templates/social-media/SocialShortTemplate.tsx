import React from 'react';
import { Sequence, useCurrentFrame, interpolate } from 'remotion';
import { GridBackground, MetricBadge } from '../../components';
import { KineticHeadline, ScaleReveal, SlideIn } from '../../presets';

/**
 * 9:16 Vertical Short / Reel Template (1080x1920)
 * 450 Frames @ 30 FPS (15 Seconds)
 * Optimized for Mobile Safe Zones
 */
export const SocialShortTemplate: React.FC<{
  title?: string;
  metric?: string;
  subtext?: string;
}> = ({
  title = 'STOP USING REGULAR REGEX IN PRODUCTION',
  metric = '100x FASTER',
  subtext = 'Source-generated regex in modern .NET compiles directly to IL byte code.',
}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: 1080, height: 1920, backgroundColor: '#090D16', position: 'relative', overflow: 'hidden' }}>
      <GridBackground type="dots" gridSize={40} color="rgba(56, 189, 248, 0.12)" />

      {/* Vertical Content Window (Safe Margin: Top 240px, Bottom 400px) */}
      <div
        style={{
          position: 'absolute',
          top: '260px',
          bottom: '420px',
          left: '80px',
          right: '80px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <SlideIn direction="down" distance={40} delay={10}>
          <div
            style={{
              padding: '8px 20px',
              borderRadius: '9999px',
              backgroundColor: '#EF444420',
              border: '1px solid #EF4444',
              color: '#EF4444',
              fontSize: '14px',
              fontWeight: 800,
              letterSpacing: '0.15em',
            }}
          >
            PERFORMANCE WARNING
          </div>
        </SlideIn>

        <KineticHeadline
          title={title}
          delay={20}
          highlightWords={['STOP', 'REGEX']}
          highlightColor="#EF4444"
        />

        <ScaleReveal delay={45} initialScale={0.5}>
          <div
            style={{
              padding: '24px 48px',
              backgroundColor: '#1E293B',
              border: '3px solid #10B981',
              borderRadius: '24px',
              boxShadow: '0 0 40px rgba(16, 185, 129, 0.3)',
            }}
          >
            <div style={{ fontSize: '56px', fontWeight: 900, color: '#10B981' }}>
              {metric}
            </div>
            <div style={{ fontSize: '14px', color: '#94A3B8', marginTop: '6px' }}>
              ZERO HEAP ALLOCATION
            </div>
          </div>
        </ScaleReveal>

        <SlideIn direction="up" distance={30} delay={65}>
          <p style={{ fontSize: '22px', color: '#CBD5E1', lineHeight: 1.4 }}>
            {subtext}
          </p>
        </SlideIn>
      </div>
    </div>
  );
};
