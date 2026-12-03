import React from 'react';
import { useCurrentFrame } from 'remotion';
import { HybridScene, CharacterIn3DWorld } from '../../runtime/hybrid';
import { Camera3D } from '../../runtime/scene';
import { StudioEnvironment, ProductShowcase3D, AnimatedCube, TorusObject } from '../../runtime/three';
import { EditorialTitle, MetricBadge } from '../../components';
import { FilmGrain } from '../../presets';

/**
 * Example 5: 2D mascot character interacting with a 3D product on a turntable stage.
 * 300 Frames @ 30 FPS (10 Seconds, 1920x1080)
 */
export const Mascot3DProductExample: React.FC = () => {
  const frame = useCurrentFrame();
  const camPos: [number, number, number] = [0, 1.4, 8.2];

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative' }}>
      <HybridScene
        backgroundColor="#0B0F17"
        threeContent={
          <>
            <StudioEnvironment floorColor="#0B0F17" />
            <group position={[1.4, 0.2, 0]}>
              <ProductShowcase3D pedestalColor="#1E293B" turnSpeed={0.02}>
                <AnimatedCube size={[1.4, 1.4, 1.4]} color="#0284C7" metalness={0.85} roughness={0.18} />
                <TorusObject radius={1.6} tube={0.07} color="#10B981" />
              </ProductShowcase3D>
            </group>
            <Camera3D position={camPos} lookAt={[0.3, 0.4, 0]} fov={45} />
          </>
        }
        overlayContent={
          <CharacterIn3DWorld
            strategy="overlay"
            archetype="mascot"
            animationStyle="cartoon"
            worldPosition={[-1.9, -1.2, 0.2]}
            cameraPosition={camPos}
            cameraFov={45}
            baseScale={1.25}
            lightingTint="rgba(56, 189, 248, 0.35)"
            facial={{ expression: frame > 90 ? 'happy' : 'surprised', eyeDirection: [0.8, -0.2] }}
            actions={[
              { action: 'lookAround', startFrame: 0, endFrame: 70 },
              { action: 'point', startFrame: 70, endFrame: 185, direction: 1 },
              { action: 'talk', startFrame: 185, endFrame: 300, intensity: 0.9 },
            ]}
          />
        }
        uiContent={
          <div style={{ position: 'absolute', inset: 0, padding: '70px 100px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <EditorialTitle figureNumber="CHAR. 05" category="MASCOT + 3D PRODUCT" headline="2D Mascot Presenting 3D Hardware Core" />
            <div style={{ display: 'flex', gap: 16 }}>
              <MetricBadge label="Mascot Action" value={frame < 70 ? 'INSPECT' : frame < 185 ? 'POINT AT PRODUCT' : 'EXPLAIN SPECS'} color="#10B981" />
              <MetricBadge label="3D Core" value="Quantum Cube v4" color="#00ADD8" />
            </div>
          </div>
        }
      />
      <FilmGrain opacity={0.03} />
    </div>
  );
};
