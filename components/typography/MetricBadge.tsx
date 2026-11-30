import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SNAPPY } from '../../presets/springs';

export interface MetricBadgeProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  color?: string;
  delay?: number;
  pulse?: boolean;
}

export const MetricBadge: React.FC<MetricBadgeProps> = ({
  label,
  value,
  icon,
  color = '#10B981',
  delay = 0,
  pulse = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: SPRING_SNAPPY,
  });

  const sin = (Math.sin(frame * 0.1) + 1) / 2;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 14px',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        border: `1px solid ${color}40`,
        borderRadius: '9999px',
        backdropFilter: 'blur(12px)',
        transform: `scale(${progress})`,
        opacity: Math.min(1, Math.max(0, progress)),
        boxShadow: pulse ? `0 0 ${8 + sin * 8}px ${color}30` : 'none',
      }}
    >
      {icon && <span style={{ display: 'flex', color }}>{icon}</span>}
      <span style={{ fontSize: '11px', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </span>
      <span style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF', fontVariantNumeric: 'tabular-nums' }}>
        {value}
      </span>
    </div>
  );
};
