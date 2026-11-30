import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import {
  SceneComposition,
  VectorScene,
  OrbitAnimation,
  ParticleField,
  CameraController,
  MetricBadge,
  EditorialTitle,
} from '../../components';
import {
  FadeIn,
  SlideIn,
  ScaleReveal,
  KineticHeadline,
  FilmGrain,
  GlowPulse,
} from '../../presets';

/**
 * 20-Second Illustration-Driven Explainer:
 * "The Mechanics of a Supermassive Black Hole"
 * 600 Frames @ 30 FPS (1920x1080)
 *
 * PALETTE (Strict Anti-Vibecoding — Zero Default Purple):
 * - Void Canvas: #020204
 * - Accretion Solar Amber: #FF6B00, #FFB700, #FFAA00
 * - Relativistic Jet Cyan: #00E5FF, #E0F7FA
 * - Star Dust: #F8FAFC, #94A3B8
 */
export const BlackHoleClip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dynamic Camera Movement: Slow continuous zoom-in and dramatic tilt
  const cameraZoom = interpolate(frame, [0, 250, 450, 600], [1.0, 1.15, 1.25, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraPanX = interpolate(frame, [0, 300, 600], [-30, 20, 0]);
  const cameraTilt = interpolate(frame, [0, 300, 600], [1.5, -2, 0]);

  // Accretion Disk Rotation / Dynamic Flutter
  const diskScaleX = 1 + Math.sin(frame * 0.04) * 0.02;
  const jetPulse = (Math.sin(frame * 0.15) + 1) / 2;

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#020204', position: 'relative', overflow: 'hidden' }}>
      {/* 1. Deep Cosmic Starfield & Ambient Dust */}
      <ParticleField
        count={80}
        palette={['#FFFFFF', '#E0F7FA', '#FFB700', '#94A3B8']}
        fieldSpeed={0.3}
      />
      <FilmGrain opacity={0.06} />

      {/* 2. Virtual Camera World */}
      <CameraController
        zoom={cameraZoom}
        x={cameraPanX}
        tilt={cameraTilt}
        shake={frame > 350 && frame < 450 ? 1.5 : 0}
        frame={frame}
      >
        {/* =========================================================================
            HERO VECTOR ILLUSTRATION: The Black Hole Architecture
            ========================================================================= */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Spacetime Curvature Grid */}
          <div
            style={{
              position: 'absolute',
              width: '1200px',
              height: '700px',
              opacity: 0.7,
              transform: `scale(${1.0 + Math.sin(frame * 0.02) * 0.03})`,
            }}
          >
            <svg viewBox="0 0 1000 600" width="100%" height="100%">
              <circle cx="500" cy="300" r="160" fill="none" stroke="#00E5FF" stroke-width="1.5" strokeDasharray="6 4" opacity="0.3" />
              <circle cx="500" cy="300" r="240" fill="none" stroke="#00E5FF" stroke-width="1.5" strokeDasharray="8 6" opacity="0.2" />
              <circle cx="500" cy="300" r="340" fill="none" stroke="#38BDF8" stroke-width="1" strokeDasharray="10 8" opacity="0.12" />
            </svg>
          </div>

          {/* Relativistic Jets (North and South Polar Outflow) */}
          <div
            style={{
              position: 'absolute',
              width: '260px',
              height: '920px',
              opacity: 0.85 + jetPulse * 0.15,
              filter: 'drop-shadow(0 0 24px #00E5FF)',
            }}
          >
            <svg viewBox="0 0 200 800" width="100%" height="100%">
              <defs>
                <linearGradient id="jetTop" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="25%" stopColor="#00E5FF" stopOpacity="0.9" />
                  <stop offset="70%" stopColor="#0284C7" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="jetBot" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="25%" stopColor="#00E5FF" stopOpacity="0.9" />
                  <stop offset="70%" stopColor="#0284C7" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points="96,380 104,380 140,20 60,20" fill="url(#jetTop)" />
              <line x1="100" y1="380" x2="100" y2="20" stroke="#FFFFFF" strokeWidth="4" />
              <polygon points="96,420 104,420 140,780 60,780" fill="url(#jetBot)" />
              <line x1="100" y1="420" x2="100" y2="780" stroke="#FFFFFF" strokeWidth="4" />
            </svg>
          </div>

          {/* Accretion Disk with Gravitational Lensing & Orbital Particles */}
          <div
            style={{
              position: 'absolute',
              width: '1000px',
              height: '400px',
              transform: `scaleX(${diskScaleX}) rotate(-8deg)`,
              filter: 'drop-shadow(0 0 35px #FF6B00)',
            }}
          >
            <svg viewBox="0 0 900 360" width="100%" height="100%">
              <defs>
                <linearGradient id="diskGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E0F7FA" stopOpacity="0.95" />
                  <stop offset="25%" stopColor="#00E5FF" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#FFB700" stopOpacity="0.85" />
                  <stop offset="85%" stopColor="#FF5500" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#B91C1C" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              {/* Gravitational lensed light arc */}
              <path d="M 180 180 C 180 30 720 30 720 180" fill="none" stroke="url(#diskGrad)" strokeWidth="26" opacity="0.9" />
              <path d="M 220 180 C 220 65 680 65 680 180" fill="none" stroke="#FFF7ED" strokeWidth="6" opacity="0.95" />
              {/* Outer horizontal rings */}
              <ellipse cx="450" cy="180" rx="430" ry="95" fill="none" stroke="url(#diskGrad)" strokeWidth="18" />
              <ellipse cx="450" cy="180" rx="360" ry="80" fill="none" stroke="#FF8C00" strokeWidth="14" opacity="0.85" />
              <ellipse cx="450" cy="180" rx="280" ry="60" fill="none" stroke="#FFF7ED" strokeWidth="8" />
            </svg>
          </div>

          {/* Central Singularity & Event Horizon */}
          <div
            style={{
              position: 'absolute',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              backgroundColor: '#000000',
              border: '3px solid #FFB700',
              boxShadow: '0 0 30px #FFB700, inset 0 0 40px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Inner Photon Ring */}
            <div
              style={{
                width: '304px',
                height: '304px',
                borderRadius: '50%',
                border: '1.5px solid #00E5FF',
                boxShadow: '0 0 15px #00E5FF',
              }}
            />
          </div>

          {/* Orbiting Photons / Infalling Matter Packets */}
          <OrbitAnimation
            centerX={960}
            centerY={540}
            orbits={[
              {
                id: 'photon-1',
                radiusX: 380,
                radiusY: 85,
                speed: 0.05,
                tiltDeg: -8,
                renderObject: (isForeground) => (
                  <div
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 0 16px #00E5FF',
                      opacity: isForeground ? 1 : 0.4,
                    }}
                  />
                ),
              },
              {
                id: 'matter-2',
                radiusX: 290,
                radiusY: 62,
                speed: 0.08,
                tiltDeg: -8,
                initialAngle: Math.PI,
                renderObject: (isForeground) => (
                  <div
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      backgroundColor: '#FFB700',
                      boxShadow: '0 0 18px #FF6B00',
                      opacity: isForeground ? 1 : 0.35,
                    }}
                  />
                ),
              },
            ]}
          />
        </div>

        {/* =========================================================================
            SCENE TIMELINE & EDITORIAL TYPOGRAPHY
            ========================================================================= */}

        {/* Scene 1: Act I — The Gravitational Abyss (Frames 0 - 160 / 0s - 5.3s) */}
        <Sequence from={0} durationInFrames={160}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="01"
              category="ASTROPHYSICAL ANOMALY"
              headline="The Anatomy of a Supermassive Black Hole"
            />
            <div style={{ display: 'flex', gap: '20px' }}>
              <MetricBadge label="Mass" value="4.1M Solar Masses" color="#FFB700" delay={15} />
              <MetricBadge label="Schwarzschild Radius" value="12 Million km" color="#00E5FF" delay={25} />
            </div>
          </div>
        </Sequence>

        {/* Scene 2: Act II — Relativistic Doppler Beaming (Frames 150 - 360 / 5s - 12s) */}
        <Sequence from={150} durationInFrames={210}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="02"
              category="ACCRETION DYNAMICS"
              headline="Relativistic Beaming & Light Bending"
            />
            <SlideIn direction="up" distance={40} delay={15}>
              <div style={{ maxWidth: '640px', backgroundColor: 'rgba(2, 2, 4, 0.85)', padding: '20px 24px', borderRadius: '12px', border: '1px solid #1E293B' }}>
                <p style={{ margin: 0, fontSize: '18px', color: '#E2E8F0', lineHeight: 1.5 }}>
                  Matter in the accretion disk orbits near the speed of light. Light emitted towards the observer is boosted into incandescent cyan, while receding light dims to crimson.
                </p>
              </div>
            </SlideIn>
            <div style={{ display: 'flex', gap: '20px' }}>
              <MetricBadge label="Orbital Velocity" value="0.32c (96,000 km/s)" color="#00E5FF" delay={20} />
              <MetricBadge label="Accretion Temp" value="10 Million Kelvin" color="#FF6B00" delay={30} />
            </div>
          </div>
        </Sequence>

        {/* Scene 3: Act III — The Point of No Return & Outro (Frames 350 - 600 / 11.6s - 20s) */}
        <Sequence from={350} durationInFrames={250}>
          <div style={{ position: 'absolute', inset: 0, padding: '100px 140px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle
              figureNumber="03"
              category="THE EVENT HORIZON"
              headline="The Point of No Return"
            />
            <div style={{ textAlign: 'center', margin: 'auto 0' }}>
              <KineticHeadline
                title="NOT EVEN LIGHT CAN ESCAPE."
                subtitle="Spacetime curves infinitely toward the gravitational singularity."
                delay={15}
                highlightWords={['NOT', 'EVEN', 'LIGHT']}
                highlightColor="#FFB700"
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <MetricBadge label="Escape Velocity" value="> c (300,000 km/s)" color="#EF4444" delay={25} />
              <span style={{ fontSize: '12px', color: '#64748B', fontFamily: 'monospace' }}>
                PRO-MOTION ILLUSTRATION ENGINE :: DEEP SPACE OBSIDIAN
              </span>
            </div>
          </div>
        </Sequence>
      </CameraController>
    </div>
  );
};
