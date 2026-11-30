import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import {
  GridBackground,
  MetricBadge,
  EditorialTitle,
  AnimatedBarChart,
  DonutMetric,
} from '../../components';
import {
  FadeIn,
  SlideIn,
  ScaleReveal,
  KineticHeadline,
  Counter,
  VirtualCamera,
  FilmGrain,
  ScanlineMesh,
} from '../../presets';

/**
 * 15-Second Technical Performance Explainer:
 * "Redis: Sub-Millisecond In-Memory Architecture"
 * 450 Frames @ 30 FPS (1920x1080)
 *
 * PALETTE (Strict Anti-Vibecoding — Zero Default Purple):
 * - Canvas: #090C12 (Obsidian Slate)
 * - Official Redis Crimson: #DC382D / #FF4438
 * - Ultra-Fast RAM Emerald: #10B981
 * - Disk Baseline Slate: #64748B
 * - Electric Cyan: #38BDF8
 */
export const RedisExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cameraZoom = interpolate(frame, [0, 150, 300, 450], [1.0, 1.05, 1.08, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#090C12',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Space Grotesk', -apple-system, sans-serif",
      }}
    >
      <GridBackground type="dots" gridSize={48} color="rgba(220, 56, 45, 0.12)" />
      <FilmGrain opacity={0.05} />
      <ScanlineMesh opacity={0.04} />

      <VirtualCamera zoom={cameraZoom}>
        {/* =========================================================================
            ACT I: The Ingress & Official Logo (Frames 0 - 150 / 0s - 5s)
            ========================================================================= */}
        <Sequence from={0} durationInFrames={150}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="01"
              category="DATA STORAGE ARCHITECTURE"
              headline="Why Redis Delivers Sub-Millisecond Latency"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SlideIn direction="left" distance={80} delay={10}>
                <div style={{ maxWidth: '720px' }}>
                  <h2 style={{ fontSize: '48px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.2, margin: 0 }}>
                    MEMORY IS <span style={{ color: '#FF4438' }}>1,000x FASTER</span> THAN DISK.
                  </h2>
                  <p style={{ fontSize: '20px', color: '#94A3B8', marginTop: '16px', lineHeight: 1.5 }}>
                    Traditional databases write to disk blocks. Redis operates entirely within main system RAM with single-threaded event loop predictability.
                  </p>
                </div>
              </SlideIn>

              {/* Official Redis Logo with Spring Pop */}
              <ScaleReveal delay={25} initialScale={0.5}>
                <div
                  style={{
                    width: '200px',
                    height: '200px',
                    borderRadius: '40px',
                    backgroundColor: '#161B26',
                    border: '2px solid #DC382D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '36px',
                    boxShadow: '0 0 50px rgba(220, 56, 45, 0.35)',
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="100%" height="100%">
                    <polygon points="64,16 114,42 64,68 14,42" fill="#DC382D"/>
                    <polygon points="14,46 64,72 64,112 14,86" fill="#A3241C"/>
                    <polygon points="114,46 64,72 64,112 114,86" fill="#BA2820"/>
                    <circle cx="64" cy="42" r="8" fill="#FFFFFF" opacity="0.8"/>
                  </svg>
                </div>
              </ScaleReveal>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <MetricBadge label="Operation Model" value="Single-Threaded Multiplexing" color="#38BDF8" delay={20} />
              <MetricBadge label="Persistence" value="AOF & RDB Snapshots" color="#10B981" delay={25} />
            </div>
          </div>
        </Sequence>

        {/* =========================================================================
            ACT II: Benchmark & Bar Chart (Frames 140 - 310 / 4.6s - 10.3s)
            ========================================================================= */}
        <Sequence from={140} durationInFrames={170}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="02"
              category="HARDWARE LATENCY COMPARISON"
              headline="RAM Memory Bus vs NVMe SSD Random Read"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {/* Latency Comparison Chart */}
              <SlideIn direction="up" distance={60} delay={15}>
                <AnimatedBarChart
                  width={680}
                  height={320}
                  delay={20}
                  data={[
                    { label: 'Redis L1/RAM Access', value: 100, formattedValue: '0.1 μs', color: '#10B981' },
                    { label: 'PCIe 4.0 NVMe Read', value: 10000, formattedValue: '100.0 μs', color: '#DC382D' },
                    { label: 'Standard SATA SSD', value: 30000, formattedValue: '300.0 μs', color: '#64748B' },
                  ]}
                />
              </SlideIn>

              {/* Cache Hit Ratio Circular Gauge */}
              <ScaleReveal delay={30}>
                <DonutMetric
                  value={99.8}
                  size={240}
                  strokeWidth={18}
                  color="#10B981"
                  label="CACHE HIT RATIO"
                  startFrame={170}
                  durationInFrames={50}
                />
              </ScaleReveal>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <MetricBadge label="Throughput" value="1,000,000+ OPS/sec" color="#10B981" delay={30} />
              <MetricBadge label="CPU P99" value="< 500 Microseconds" color="#38BDF8" delay={35} />
            </div>
          </div>
        </Sequence>

        {/* =========================================================================
            ACT III: Takeaway & Synthesis (Frames 300 - 450 / 10s - 15s)
            ========================================================================= */}
        <Sequence from={300} durationInFrames={150}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '32px' }}>
            <ScaleReveal delay={10}>
              <div
                style={{
                  padding: '8px 24px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(220, 56, 45, 0.15)',
                  border: '1px solid #DC382D',
                  fontSize: '14px',
                  fontWeight: 800,
                  color: '#FF4438',
                  letterSpacing: '0.15em',
                }}
              >
                THE SPEED OF RAM
              </div>
            </ScaleReveal>

            <KineticHeadline
              title="ZERO DISK SEEK TIME. ZERO WAIT."
              subtitle="Every read and write resolves directly within CPU cache and DDR5 bandwidth."
              delay={20}
              highlightWords={['ZERO', 'SEEK', 'WAIT.']}
              highlightColor="#10B981"
            />

            <SlideIn direction="up" distance={30} delay={45}>
              <div style={{ display: 'flex', gap: '24px' }}>
                <MetricBadge label="Latency Class" value="Ultra Low (Sub-ms)" color="#10B981" delay={50} />
                <MetricBadge label="Standard" value="Modern Cloud Architecture" color="#DC382D" delay={55} />
              </div>
            </SlideIn>
          </div>
        </Sequence>
      </VirtualCamera>
    </div>
  );
};
