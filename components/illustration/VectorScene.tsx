import React from 'react';

export interface VectorLayer {
  id: string;
  zIndex: number;
  content: React.ReactNode;
  opacity?: number;
  transform?: string;
  filter?: string;
}

export interface VectorSceneProps {
  width?: number | string;
  height?: number | string;
  viewBox?: string;
  layers: VectorLayer[];
  style?: React.CSSProperties;
}

/**
 * VectorScene: Layered vector composition with strict depth ordering,
 * independent layer transforms, and SVG container isolation.
 */
export const VectorScene: React.FC<VectorSceneProps> = ({
  width = '100%',
  height = '100%',
  viewBox = '0 0 1920 1080',
  layers,
  style,
}) => {
  const sortedLayers = [...layers].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        viewBox={viewBox}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      >
        {sortedLayers.map((layer) => (
          <g
            key={layer.id}
            id={layer.id}
            style={{
              opacity: layer.opacity ?? 1,
              transform: layer.transform,
              filter: layer.filter,
              transition: 'none',
            }}
          >
            {layer.content}
          </g>
        ))}
      </svg>
    </div>
  );
};
