import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_BOUNCY } from '../springs';

export interface NodeRevealProps {
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
  delay?: number;
  isActive?: boolean;
  activeColor?: string;
  baseColor?: string;
}

export const NodeReveal: React.FC<NodeRevealProps> = ({
  x,
  y,
  label,
  sublabel,
  icon,
  delay = 0,
  isActive = false,
  activeColor = '#38BDF8',
  baseColor = '#1E293B',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${progress})`,
        opacity: Math.min(1, Math.max(0, progress)),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '16px',
          backgroundColor: baseColor,
          border: `2px solid ${isActive ? activeColor : '#334155'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isActive ? `0 0 20px ${activeColor}40` : '0 8px 16px rgba(0,0,0,0.4)',
          transition: 'border 0.2s, box-shadow 0.2s',
        }}
      >
        {icon}
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
          {label}
        </div>
        {sublabel && (
          <div style={{ fontSize: '11px', color: '#94A3B8', whiteSpace: 'nowrap' }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};
