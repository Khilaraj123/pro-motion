import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SNAPPY } from '../../presets/springs';

export interface MiddlewareLayer {
  name: string;
  desc: string;
  color: string;
  icon?: string;
}

export interface MiddlewareStackProps {
  layers: MiddlewareLayer[];
  activeStep?: number; // 0 to layers.length * 2 (downwards then upwards)
  startFrame?: number;
  width?: number;
}

export const MiddlewareStack: React.FC<MiddlewareStackProps> = ({
  layers,
  activeStep = 0,
  startFrame = 0,
  width = 720,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        position: 'relative',
      }}
    >
      {layers.map((layer, index) => {
        const itemDelay = startFrame + index * 4;
        const progress = spring({
          frame: frame - itemDelay,
          fps,
          config: SPRING_SNAPPY,
        });

        const isCurrentInbound = activeStep === index;
        const isCurrentOutbound = activeStep === (layers.length * 2 - 1 - index);
        const isActive = isCurrentInbound || isCurrentOutbound;

        return (
          <div
            key={index}
            style={{
              padding: '16px 20px',
              backgroundColor: isActive ? 'rgba(30, 41, 59, 0.95)' : 'rgba(15, 23, 42, 0.75)',
              border: `2px solid ${isActive ? layer.color : '#334155'}`,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `scale(${progress}) translateY(${(1 - progress) * 20}px)`,
              opacity: Math.min(1, Math.max(0, progress)),
              boxShadow: isActive ? `0 0 24px ${layer.color}40` : '0 4px 12px rgba(0,0,0,0.3)',
              transition: 'border 0.2s, box-shadow 0.2s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: `${layer.color}20`,
                  border: `1px solid ${layer.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: layer.color,
                }}
              >
                {index + 1}
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>
                  {layer.name}
                </div>
                <div style={{ fontSize: '12px', color: '#94A3B8' }}>
                  {layer.desc}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {isCurrentInbound && (
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8', backgroundColor: '#0284C720', padding: '3px 8px', borderRadius: '4px' }}>
                  INBOUND ↓
                </span>
              )}
              {isCurrentOutbound && (
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#10B981', backgroundColor: '#10B98120', padding: '3px 8px', borderRadius: '4px' }}>
                  OUTBOUND ↑
                </span>
              )}
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: isActive ? layer.color : '#475569',
                  boxShadow: isActive ? `0 0 10px ${layer.color}` : 'none',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
