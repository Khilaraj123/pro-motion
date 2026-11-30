import React from 'react';

export interface BrowserWindowProps {
  url?: string;
  width?: number | string;
  height?: number | string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const BrowserWindow: React.FC<BrowserWindowProps> = ({
  url = 'https://api.internal/v1/checkout',
  width = 720,
  height = 440,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0F172A',
        border: '1px solid #1E293B',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      {/* Chrome header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          backgroundColor: '#1E293B',
          borderBottom: '1px solid #334155',
        }}
      >
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981' }} />
        </div>

        {/* URL Pill */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0F172A',
            padding: '4px 12px',
            borderRadius: '6px',
            border: '1px solid #334155',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '10px', color: '#10B981' }}>🔒</span>
          <span style={{ fontSize: '11px', color: '#94A3B8', fontFamily: 'monospace' }}>{url}</span>
        </div>
      </div>

      {/* Viewport content */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
};
