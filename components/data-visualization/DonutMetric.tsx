import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface DonutMetricProps {
  value: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  startFrame?: number;
  durationInFrames?: number;
}

export const DonutMetric: React.FC<DonutMetricProps> = ({
  value,
  size = 180,
  strokeWidth = 14,
  color = '#38BDF8',
  trackColor = '#1E293B',
  label = 'THROUGHPUT',
  startFrame = 0,
  durationInFrames = 45,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame - startFrame, [0, durationInFrames], [0, value / 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF', fontVariantNumeric: 'tabular-nums' }}>
          {Math.round(progress * 100)}%
        </span>
        <span style={{ fontSize: '10px', fontWeight: 700, color: '#94A3B8', letterSpacing: '0.08em' }}>
          {label}
        </span>
      </div>
    </div>
  );
};
