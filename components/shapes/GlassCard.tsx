import React from 'react';

export interface GlassCardProps {
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  glowColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  width = 'auto',
  height = 'auto',
  borderRadius = 16,
  glowColor = 'rgba(56, 189, 248, 0.15)',
  children,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 0 16px ${glowColor}`,
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
    >
      {/* Specular Top Rim */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
        }}
      />
      {children}
    </div>
  );
};
