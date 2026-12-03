import React from 'react';
import { Composition } from 'remotion';

// 2D & Technical Explainer Examples
import { GoVerticalExplainer } from '../examples/go-vertical-demo/GoVerticalExplainer';
import { BlackHoleExplainer } from '../examples/blackhole-demo/BlackHoleExplainer';
import { RedisExplainer } from '../examples/redis-demo/RedisExplainer';
import { HttpRequestExplainer } from '../templates/technical-explainer/HttpRequestExplainer';
import { TransitionShowcase } from '../examples/transition-showcase/Root';

// 3D & Hybrid Examples
import {
  RotatingPlanetExample,
  AbstractProductExample,
  TechnicalInfrastructureExample,
  ExplodedCpuExample,
} from '../examples/3d';
import { HybridSpaceExample } from '../examples/hybrid';
import {
  CartoonParkExample,
  AnimeActionExample,
  ParallaxCityWalkExample,
  CharacterIn3DCityExample,
  Mascot3DProductExample,
  MultiSceneContinuityExample,
  ImportedSVGRigExample,
} from '../examples/character';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ================================================================== */}
      {/* 2D Compositions                                                    */}
      {/* ================================================================== */}

      {/* 1. 10s Vertical Motion Graphics: Go Programming Language (9:16) */}
      <Composition
        id="GoVerticalExplainer"
        component={GoVerticalExplainer}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 2. 20s Illustration-Driven Explainer: Supermassive Black Hole (16:9) */}
      <Composition
        id="BlackHoleExplainer"
        component={BlackHoleExplainer}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 3. 15s Technical Performance Explainer: Redis In-Memory Speed (16:9) */}
      <Composition
        id="RedisExplainer"
        component={RedisExplainer}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 4. 30s Architecture Explainer: ASP.NET Core HTTP Request Journey (16:9) */}
      <Composition
        id="HttpRequestExplainer"
        component={HttpRequestExplainer}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 5. Transition Showcase (16:9) */}
      <Composition
        id="TransitionShowcase"
        component={TransitionShowcase}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ================================================================== */}
      {/* 3D & Hybrid Compositions                                           */}
      {/* ================================================================== */}

      {/* 6. Example 1: Rotating Planet 3D Scene (16:9) */}
      <Composition
        id="RotatingPlanet"
        component={RotatingPlanetExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 7. Example 2: Abstract 3D Product Animation (16:9) */}
      <Composition
        id="AbstractProduct"
        component={AbstractProductExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 8. Example 3: Technical Infrastructure 3D Datacenter Rack (16:9) */}
      <Composition
        id="TechnicalInfrastructure"
        component={TechnicalInfrastructureExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 9. Example 4: Exploded CPU 3D Microprocessor Architecture (16:9) */}
      <Composition
        id="ExplodedCpu"
        component={ExplodedCpuExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 10. Example 5: Hybrid Educational Space & Orbital Mechanics (16:9) */}
      <Composition
        id="HybridSpace"
        component={HybridSpaceExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ================================================================== */}
      {/* Character Animation, Rigging & Hybrid 2D/3D Compositions           */}
      {/* ================================================================== */}

      <Composition
        id="CartoonParkDemo"
        component={CartoonParkExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AnimeActionDemo"
        component={AnimeActionExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ParallaxCityWalkDemo"
        component={ParallaxCityWalkExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CharacterIn3DCityDemo"
        component={CharacterIn3DCityExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Mascot3DProductDemo"
        component={Mascot3DProductExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MultiSceneContinuityDemo"
        component={MultiSceneContinuityExample}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ImportedSVGRigDemo"
        component={ImportedSVGRigExample}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
