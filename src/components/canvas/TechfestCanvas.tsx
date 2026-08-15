import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CameraController } from './CameraController';
import { LightingEnvironment } from './LightingEnvironment';
import { BackgroundCosmos } from './BackgroundCosmos';
import { Scene01Entry } from './scenes/Scene01Entry';
import { Scene02Core } from './scenes/Scene02Core';
import { Scene03Corridor } from './scenes/Scene03Corridor';
import { Scene04Worlds } from './scenes/Scene04Worlds';
import { Scene05Events } from './scenes/Scene05Events';
import { Scene06Timeline } from './scenes/Scene06Timeline';
import { Scene07ParticleField } from './scenes/Scene07ParticleField';
import { Scene08FutureCity } from './scenes/Scene08FutureCity';
import { Scene09Reveal } from './scenes/Scene09Reveal';
import { useExperience } from '../../context/ExperienceContext';

export const TechfestCanvas: React.FC = () => {
  const { performanceMode } = useExperience();

  const dpr: [number, number] = performanceMode === 'low' ? [1, 1] : performanceMode === 'medium' ? [1, 1.5] : [1, 2];

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-auto bg-[#030914]">
      <Canvas
        camera={{ position: [0, 0, 18], fov: 48, near: 0.1, far: 900 }}
        dpr={dpr}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          <CameraController />
          <LightingEnvironment />
          <BackgroundCosmos />

          {/* 3D Interactive Scenes */}
          <Scene01Entry />
          <Scene02Core />
          <Scene03Corridor />
          <Scene04Worlds />
          <Scene05Events />
          <Scene06Timeline />
          <Scene07ParticleField />
          <Scene08FutureCity />
          <Scene09Reveal />
        </Suspense>
      </Canvas>
    </div>
  );
};
