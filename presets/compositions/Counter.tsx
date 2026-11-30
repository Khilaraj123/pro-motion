import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface CounterProps {
  from?: number;
  to: number;
  startFrame?: number;
  durationInFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  style?: React.CSSProperties;
}

export const Counter: React.FC<CounterProps> = ({
  from = 0,
  to,
  startFrame = 0,
  durationInFrames = 45,
  prefix = '',
  suffix = '',
  decimals = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const currentVal = interpolate(frame - startFrame, [0, durationInFrames], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const formatted = decimals > 0 ? currentVal.toFixed(decimals) : Math.floor(currentVal).toLocaleString();

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {prefix}{formatted}{suffix}
    </span>
  );
};
