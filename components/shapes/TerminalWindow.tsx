import React from 'react';

export interface TerminalWindowProps {
  title?: string;
  width?: number | string;
  height?: number | string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title = 'bash — 80x24',
  width = 640,
  height = 360,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#090D16',
        border: '1px solid #1E293B',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          backgroundColor: '#0F1523',
          borderBottom: '1px solid #1E293B',
        }}
      >
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#10B981' }} />
        </div>
        <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'monospace' }}>{title}</span>
        <div style={{ width: 30 }} />
      </div>

      <div style={{ flex: 1, padding: '16px', fontFamily: "'JetBrains Mono', monospace", color: '#E2E8F0', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
};
