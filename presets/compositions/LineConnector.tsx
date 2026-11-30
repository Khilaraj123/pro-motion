import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface LineConnectorProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  startFrame?: number;
  durationInFrames?: number;
  stroke?: string;
  strokeWidth?: number;
  showPacket?: boolean;
  packetProgress?: number; // 0 to 1
  packetColor?: string;
}

export const LineConnector: React.FC<LineConnectorProps> = ({
  x1,
  y1,
  x2,
  y2,
  startFrame = 0,
  durationInFrames = 25,
  stroke = '#334155',
  strokeWidth = 2,
  showPacket = false,
  packetProgress = 0,
  packetColor = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const lineLength = Math.hypot(x2 - x1, y2 - y1);

  const drawProgress = interpolate(frame - startFrame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dashOffset = lineLength * (1 - drawProgress);

  const packetX = x1 + (x2 - x1) * packetProgress;
  const packetY = y1 + (y2 - y1) * packetProgress;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={lineLength}
        strokeDashoffset={dashOffset}
      />
      {showPacket && packetProgress > 0 && packetProgress < 1 && (
        <circle
          cx={packetX}
          cy={packetY}
          r={5}
          fill={packetColor}
          filter={`drop-shadow(0 0 6px ${packetColor})`}
        />
      )}
    </g>
  );
};
