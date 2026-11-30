import React from 'react';
import { Sequence, useCurrentFrame, interpolate } from 'remotion';
import { GridBackground, AuroraGlow, BrowserWindow, MetricBadge } from '../../components';
import { ScaleReveal, SlideIn, VirtualCamera, KineticHeadline } from '../../presets';

/**
 * Premium Product Showcase Template (Apple/Linear aesthetic)
 * 600 Frames @ 30 FPS (20 Seconds)
 */
export const ProductShowcaseTemplate: React.FC<{
  productName?: string;
  tagline?: string;
}> = ({
  productName = 'OmniEngine Cloud',
  tagline = 'Distributed computing redefined for autonomous agents.',
}) => {
  const frame = useCurrentFrame();
  const tilt = interpolate(frame, [0, 600], [5, -5]);

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#08090E', position: 'relative', overflow: 'hidden' }}>
      <GridBackground type="dots" gridSize={36} color="rgba(255, 255, 255, 0.08)" />
      <AuroraGlow primaryColor="#4F46E5" secondaryColor="#EC4899" intensity={0.25} />

      <VirtualCamera rotate={tilt * 0.1}>
        <div style={{ position: 'absolute', inset: 0, padding: '90px 140px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ textAlign: 'center', maxWidth: '800px' }}>
            <KineticHeadline
              title={productName}
              subtitle={tagline}
              delay={10}
              highlightWords={[productName]}
              highlightColor="#6366F1"
            />
          </div>

          <ScaleReveal delay={30} initialScale={0.8}>
            <BrowserWindow width={960} height={520} url="https://app.omniengine.internal/dashboard">
              <div style={{ padding: '40px', display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <MetricBadge label="Active Clusters" value="1,024 Nodes" color="#38BDF8" delay={45} />
                <MetricBadge label="Global Latency" value="12ms P99" color="#10B981" delay={50} />
                <MetricBadge label="Uptime" value="99.999%" color="#8B5CF6" delay={55} />
              </div>
            </BrowserWindow>
          </ScaleReveal>

          <SlideIn direction="up" distance={30} delay={60}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748B', letterSpacing: '0.1em' }}>
              AVAILABLE GLOBALLY IN 42 REGIONS
            </div>
          </SlideIn>
        </div>
      </VirtualCamera>
    </div>
  );
};
