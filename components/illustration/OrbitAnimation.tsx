import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface OrbitObject {
  id: string;
  radiusX: number;
  radiusY: number;
  speed: number; // Radian speed multiplier
  initialAngle?: number;
  renderObject: (isForeground: boolean) => React.ReactNode;
  tiltDeg?: number;
}

export interface OrbitAnimationProps {
  centerX?: number;
  centerY?: number;
  orbits: OrbitObject[];
  children?: React.ReactNode; // Center body (e.g. Black hole singularity / Star)
  style?: React.CSSProperties;
}

/**
 * OrbitAnimation: Orbital mathematics for celestial bodies, accretion disks,
 * and orbital paths with correct depth layering (occluding behind the center body).
 */
export const OrbitAnimation: React.FC<OrbitAnimationProps> = ({
  centerX = 960,
  centerY = 540,
  orbits,
  children,
  style,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* 1. Background Orbits (Passing behind center body) */}
      {orbits.map((orb) => {
        const angle = (orb.initialAngle || 0) + frame * orb.speed;
        const sin = Math.sin(angle);
        const cos = Math.cos(angle);
        const isBackground = sin < 0; // Behind center plane

        if (!isBackground) return null;

        const tiltRad = ((orb.tiltDeg || 0) * Math.PI) / 180;
        const rawX = cos * orb.radiusX;
        const rawY = sin * orb.radiusY;

        // Apply tilt rotation
        const x = centerX + rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad);
        const y = centerY + rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad);

        return (
          <div
            key={`bg-${orb.id}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              transform: 'translate(-50%, -50%)',
              zIndex: 5,
            }}
          >
            {orb.renderObject(false)}
          </div>
        );
      })}

      {/* 2. Center Body (Singularity / Sun) */}
      <div
        style={{
          position: 'absolute',
          left: centerX,
          top: centerY,
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
        }}
      >
        {children}
      </div>

      {/* 3. Foreground Orbits (Passing in front of center body) */}
      {orbits.map((orb) => {
        const angle = (orb.initialAngle || 0) + frame * orb.speed;
        const sin = Math.sin(angle);
        const cos = Math.cos(angle);
        const isForeground = sin >= 0; // In front of center plane

        if (!isForeground) return null;

        const tiltRad = ((orb.tiltDeg || 0) * Math.PI) / 180;
        const rawX = cos * orb.radiusX;
        const rawY = sin * orb.radiusY;

        const x = centerX + rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad);
        const y = centerY + rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad);

        return (
          <div
            key={`fg-${orb.id}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              transform: 'translate(-50%, -50%)',
              zIndex: 15,
            }}
          >
            {orb.renderObject(true)}
          </div>
        );
      })}
    </div>
  );
};
