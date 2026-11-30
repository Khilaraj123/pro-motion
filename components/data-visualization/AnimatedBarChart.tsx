import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_BOUNCY } from '../../presets/springs';

export interface BarDatum {
  label: string;
  value: number;
  formattedValue?: string;
  color?: string;
}

export interface AnimatedBarChartProps {
  data: BarDatum[];
  maxValue?: number;
  height?: number;
  width?: number;
  delay?: number;
}

export const AnimatedBarChart: React.FC<AnimatedBarChartProps> = ({
  data,
  maxValue,
  height = 280,
  width = 600,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const computedMax = maxValue || Math.max(...data.map((d) => d.value));

  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: '24px',
        padding: '20px',
        backgroundColor: '#0F172A',
        border: '1px solid #1E293B',
        borderRadius: '16px',
        boxSizing: 'border-box',
      }}
    >
      {data.map((item, i) => {
        const itemDelay = delay + i * 4;
        const progress = spring({
          frame: frame - itemDelay,
          fps,
          config: SPRING_BOUNCY,
        });

        const targetHeight = (item.value / computedMax) * (height - 80);
        const currentHeight = targetHeight * progress;

        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              height: '100%',
              justifyContent: 'flex-end',
              gap: '8px',
            }}
          >
            {/* Value Counter */}
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#FFFFFF',
                opacity: Math.min(1, Math.max(0, progress)),
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {item.formattedValue || Math.round(item.value * progress)}
            </span>

            {/* Bar */}
            <div
              style={{
                width: '100%',
                maxWidth: '64px',
                height: `${currentHeight}px`,
                backgroundColor: item.color || '#38BDF8',
                borderRadius: '6px 6px 0 0',
                boxShadow: `0 0 16px ${item.color || '#38BDF8'}40`,
              }}
            />

            {/* Label */}
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: '#94A3B8',
                textAlign: 'center',
                whiteSpace: 'nowrap',
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
