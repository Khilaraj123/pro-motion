import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SMOOTH } from '../../presets/springs';

export interface ServerRackViewProps {
  serverName?: string;
  units?: number;
  activeUnitIndex?: number;
  delay?: number;
  width?: number;
}

export const ServerRackView: React.FC<ServerRackViewProps> = ({
  serverName = 'KESTREL HOST :: LINUX-X64',
  units = 4,
  activeUnitIndex = 1,
  delay = 0,
  width = 380,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rackSpring = spring({
    frame: frame - delay,
    fps,
    config: SPRING_SMOOTH,
  });

  return (
    <div
      style={{
        width,
        backgroundColor: '#0A0F1D',
        border: '2px solid #1E293B',
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.7)',
        transform: `scale(${rackSpring})`,
        opacity: Math.min(1, Math.max(0, rackSpring)),
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1E293B', paddingBottom: '8px' }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8', letterSpacing: '0.08em', fontFamily: 'monospace' }}>
          {serverName}
        </span>
        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 8px #10B981' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {Array.from({ length: units }).map((_, i) => {
          const isActive = i === activeUnitIndex;
          const blink = (Math.sin((frame + i * 15) * 0.2) + 1) / 2;

          return (
            <div
              key={i}
              style={{
                height: '42px',
                backgroundColor: isActive ? '#1E293B' : '#0F172A',
                border: `1px solid ${isActive ? '#38BDF8' : '#334155'}`,
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '10px', color: '#64748B', fontFamily: 'monospace' }}>U{i + 1}</span>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#E2E8F0' }}>
                  {isActive ? 'HttpPipelineWorker' : 'IdleSocketListener'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: isActive ? '#10B981' : '#334155' }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: blink > 0.5 ? '#38BDF8' : '#1E293B' }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
