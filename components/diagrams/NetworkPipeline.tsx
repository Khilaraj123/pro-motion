import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_BOUNCY } from '../../presets/springs';

export interface PipelineStage {
  id: string;
  title: string;
  badge?: string;
  color?: string;
}

export const NetworkPipeline: React.FC<{
  stages: PipelineStage[];
  packetProgress?: number; // 0 to 1 across full pipeline
  startFrame?: number;
  width?: number;
}> = ({ stages, packetProgress = 0, startFrame = 0, width = 1200 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stageSpacing = width / (stages.length - 1);

  return (
    <div style={{ position: 'relative', width, height: '140px', display: 'flex', alignItems: 'center' }}>
      {/* Background Pipeline Track */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      >
        <line
          x1={40}
          y1={70}
          x2={width - 40}
          y2={70}
          stroke="#1E293B"
          strokeWidth={4}
          strokeLinecap="round"
        />
        {/* Active Flow Line */}
        <line
          x1={40}
          y1={70}
          x2={40 + (width - 80) * packetProgress}
          y2={70}
          stroke="#38BDF8"
          strokeWidth={4}
          strokeLinecap="round"
          filter="drop-shadow(0 0 8px #38BDF8)"
        />
        {/* Packet */}
        {packetProgress > 0 && packetProgress < 1 && (
          <circle
            cx={40 + (width - 80) * packetProgress}
            cy={70}
            r={8}
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth={3}
            filter="drop-shadow(0 0 12px #38BDF8)"
          />
        )}
      </svg>

      {/* Stage Nodes */}
      {stages.map((st, i) => {
        const itemDelay = startFrame + i * 5;
        const nodeSpring = spring({
          frame: frame - itemDelay,
          fps,
          config: SPRING_BOUNCY,
        });

        const nodeX = 40 + i * stageSpacing;
        const stageProgressThreshold = i / (stages.length - 1);
        const hasPassed = packetProgress >= stageProgressThreshold;

        return (
          <div
            key={st.id}
            style={{
              position: 'absolute',
              left: nodeX,
              top: '50%',
              transform: `translate(-50%, -50%) scale(${nodeSpring})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: hasPassed ? (st.color || '#38BDF8') : '#0F172A',
                border: `3px solid ${st.color || '#38BDF8'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: hasPassed ? '#000000' : '#FFFFFF',
                fontWeight: 800,
                fontSize: '14px',
                boxShadow: hasPassed ? `0 0 16px ${st.color || '#38BDF8'}` : 'none',
                transition: 'background-color 0.2s, box-shadow 0.2s',
              }}
            >
              {i + 1}
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                {st.title}
              </div>
              {st.badge && (
                <div style={{ fontSize: '10px', color: '#94A3B8', fontFamily: 'monospace' }}>
                  {st.badge}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
