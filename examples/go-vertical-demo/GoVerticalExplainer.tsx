import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import {
  GridBackground,
  MetricBadge,
  TerminalWindow,
} from '../../components';
import {
  FadeIn,
  SlideIn,
  ScaleReveal,
  KineticHeadline,
  Counter,
  FilmGrain,
  ScanlineMesh,
} from '../../presets';
import { SPRING_BOUNCY, SPRING_SNAPPY } from '../../presets/springs';

/**
 * 10-Second Vertical Motion Graphics: Go Programming Language
 * 300 Frames @ 30 FPS (1080x1920 Vertical 9:16)
 *
 * PALETTE (Strict Anti-Vibecoding — Zero Default Purple):
 * - Canvas: #070B12 (Deep Charcoal)
 * - Official Go Cyan: #00ADD8
 * - Emerald Metric: #10B981
 * - Warning Coral: #EF4444
 * - Text: #FFFFFF, #94A3B8
 */
export const GoVerticalExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle vertical drift camera
  const cameraY = interpolate(frame, [0, 300], [0, 40]);

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: '#070B12',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Space Grotesk', -apple-system, sans-serif",
      }}
    >
      {/* Background Systems */}
      <GridBackground type="dots" gridSize={44} color="rgba(0, 173, 216, 0.12)" />
      <FilmGrain opacity={0.05} />
      <ScanlineMesh opacity={0.04} />

      {/* Vertical Safe Zone Container (Top 220px to Bottom 380px clear) */}
      <div
        style={{
          position: 'absolute',
          top: '220px',
          bottom: '360px',
          left: '72px',
          right: '72px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          transform: `translateY(${-cameraY}px)`,
        }}
      >
        {/* =========================================================================
            SCENE 1: The Hook (Frames 0 - 100 / 0s - 3.3s)
            ========================================================================= */}
        <Sequence from={0} durationInFrames={100}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '32px', width: '100%', marginTop: '40px' }}>
            <SlideIn direction="down" distance={40} delay={5}>
              <div
                style={{
                  padding: '8px 24px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(0, 173, 216, 0.15)',
                  border: '1.5px solid #00ADD8',
                  color: '#00ADD8',
                  fontSize: '15px',
                  fontWeight: 800,
                  letterSpacing: '0.15em',
                }}
              >
                GO CONCURRENCY ENGINE
              </div>
            </SlideIn>

            {/* Official Go Logo with spring pop */}
            <ScaleReveal delay={15} initialScale={0.4}>
              <div
                style={{
                  width: '180px',
                  height: '180px',
                  borderRadius: '36px',
                  backgroundColor: '#0F172A',
                  border: '2px solid #00ADD8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '24px',
                  boxShadow: '0 0 40px rgba(0, 173, 216, 0.3)',
                }}
              >
                {/* Official Go Vector Logo Embedded */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="100%" height="100%">
                  <path d="M12 64 C12 40 32 28 58 28 C74 28 85 34 91 40 L80 50 C75 45 68 41 58 41 C42 41 28 50 28 64 C28 78 42 87 58 87 C71 87 79 81 83 75 L58 75 L58 63 L98 63 C99 68 100 72 100 77 C100 95 86 100 58 100 C32 100 12 88 12 64 Z" fill="#00ADD8"/>
                  <ellipse cx="108" cy="46" rx="8" ry="8" fill="#00ADD8"/>
                  <ellipse cx="114" cy="74" rx="6" ry="6" fill="#00ADD8"/>
                </svg>
              </div>
            </ScaleReveal>

            <SlideIn direction="up" distance={40} delay={25}>
              <h1
                style={{
                  fontSize: '56px',
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  margin: 0,
                }}
              >
                HOW GO RUNS <br />
                <span style={{ color: '#00ADD8' }}>100,000 THREADS</span> <br />
                WITHOUT CRASHING
              </h1>
            </SlideIn>
          </div>
        </Sequence>

        {/* =========================================================================
            SCENE 2: The Memory Comparison (Frames 90 - 210 / 3s - 7s)
            ========================================================================= */}
        <Sequence from={90} durationInFrames={120}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '36px' }}>
            <SlideIn direction="down" distance={30} delay={5}>
              <span style={{ fontSize: '16px', fontWeight: 700, letterSpacing: '0.12em', color: '#94A3B8' }}>
                STACK MEMORY ALLOCATION
              </span>
            </SlideIn>

            {/* Traditional OS Thread Card */}
            <SlideIn direction="left" distance={60} delay={15}>
              <div
                style={{
                  width: '840px',
                  padding: '24px 32px',
                  backgroundColor: '#0F172A',
                  border: '2px solid #EF4444',
                  borderRadius: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '0 0 20px rgba(239, 68, 68, 0.2)',
                }}
              >
                <div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#EF4444' }}>STANDARD OS THREAD</div>
                  <div style={{ fontSize: '13px', color: '#94A3B8' }}>Linux / Windows pthread fixed stack</div>
                </div>
                <div style={{ fontSize: '36px', fontWeight: 900, color: '#EF4444', fontVariantNumeric: 'tabular-nums' }}>
                  2,000 KB
                </div>
              </div>
            </SlideIn>

            <ScaleReveal delay={30}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#00ADD8' }}>VS</div>
            </ScaleReveal>

            {/* Goroutine Card */}
            <SlideIn direction="right" distance={60} delay={35}>
              <div
                style={{
                  width: '840px',
                  padding: '28px 32px',
                  backgroundColor: '#0F172A',
                  border: '3px solid #00ADD8',
                  borderRadius: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '0 0 35px rgba(0, 173, 216, 0.35)',
                }}
              >
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 800, color: '#00ADD8' }}>GOROUTINE (go func)</div>
                  <div style={{ fontSize: '13px', color: '#94A3B8' }}>Dynamic, growable segmented stack</div>
                </div>
                <div style={{ fontSize: '44px', fontWeight: 900, color: '#10B981', fontVariantNumeric: 'tabular-nums' }}>
                  2 KB
                </div>
              </div>
            </SlideIn>

            <MetricBadge
              label="Memory Efficiency"
              value="1,000x Less RAM"
              color="#10B981"
              delay={50}
            />
          </div>
        </Sequence>

        {/* =========================================================================
            SCENE 3: The Result & Synthesis (Frames 200 - 300 / 6.6s - 10s)
            ========================================================================= */}
        <Sequence from={200} durationInFrames={100}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '32px', width: '100%' }}>
            <ScaleReveal delay={5} initialScale={0.5}>
              <div
                style={{
                  padding: '40px 60px',
                  backgroundColor: '#0F172A',
                  border: '3px solid #10B981',
                  borderRadius: '28px',
                  boxShadow: '0 0 50px rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div style={{ fontSize: '72px', fontWeight: 900, color: '#10B981', fontVariantNumeric: 'tabular-nums' }}>
                  <Counter from={0} to={100000} startFrame={205} durationInFrames={40} suffix="+" />
                </div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.08em' }}>
                  CONCURRENT WORKERS PER NODE
                </div>
              </div>
            </ScaleReveal>

            <KineticHeadline
              title="MINIMAL OVERHEAD. ZERO FRICTION."
              subtitle="The M:N Go runtime scheduler maps millions of goroutines onto few OS cores."
              delay={25}
              highlightWords={['MINIMAL', 'ZERO']}
              highlightColor="#00ADD8"
            />

            <SlideIn direction="up" distance={30} delay={45}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <MetricBadge label="Context Switch" value="~15 Nanoseconds" color="#00ADD8" delay={50} />
                <MetricBadge label="Scale" value="Cloud Native Standard" color="#10B981" delay={55} />
              </div>
            </SlideIn>
          </div>
        </Sequence>
      </div>
    </div>
  );
};
