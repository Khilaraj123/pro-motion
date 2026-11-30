import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface CodeBlockProps {
  filename?: string;
  lines: Array<{ num: number; code: string; color?: string; highlight?: boolean }>;
  startFrame?: number;
  revealDuration?: number;
  width?: number | string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  filename = 'Program.cs',
  lines,
  startFrame = 0,
  revealDuration = 30,
  width = 640,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - startFrame, [0, revealDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const visibleLineCount = Math.ceil(progress * lines.length);

  return (
    <div
      style={{
        width,
        backgroundColor: '#0B0F19',
        border: '1px solid #1E293B',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          backgroundColor: '#111827',
          borderBottom: '1px solid #1F2937',
        }}
      >
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981' }} />
        </div>
        <span style={{ fontSize: '12px', color: '#9CA3AF', fontWeight: 500 }}>{filename}</span>
        <div style={{ width: 40 }} />
      </div>

      {/* Code Area */}
      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {lines.slice(0, visibleLineCount).map((l, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: '16px',
              fontSize: '13px',
              lineHeight: 1.5,
              backgroundColor: l.highlight ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
              borderRadius: '4px',
              padding: '2px 4px',
            }}
          >
            <span style={{ color: '#4B5563', width: '20px', textAlign: 'right', userSelect: 'none' }}>
              {l.num.toString().padStart(2, '0')}
            </span>
            <span style={{ color: l.color || '#E5E7EB' }}>{l.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
