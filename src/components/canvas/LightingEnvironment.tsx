import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../context/ExperienceContext';
import { WORLDS_DATA } from '../../data/techfestData';

export const LightingEnvironment: React.FC = () => {
  const { activeWorld, currentScene } = useExperience();
  const pointLight1 = useRef<THREE.PointLight>(null);
  const pointLight2 = useRef<THREE.PointLight>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const ambientLight = useRef<THREE.AmbientLight>(null);

  // IIT Bombay Signature Color targets
  const targetColor1 = useRef(new THREE.Color('#00f3ff')); // Cyber Blue
  const targetColor2 = useRef(new THREE.Color('#f59e0b')); // IITB Academic Gold

  useFrame((state, delta) => {
    // Dynamic color shifting based on current scene and active world
    if (currentScene === 'worlds' || currentScene === 'core') {
      const activeColor = WORLDS_DATA[activeWorld]?.themeColor || '#00f3ff';
      targetColor1.current.set(activeColor);
      targetColor2.current.set('#f59e0b');
    } else if (currentScene === 'events') {
      targetColor1.current.set('#f59e0b'); // IITB Gold
      targetColor2.current.set('#00e5ff'); // Navy Cyan
    } else if (currentScene === 'timeline') {
      targetColor1.current.set('#ffd700'); // Saffron Gold
      targetColor2.current.set('#38bdf8');
    } else if (currentScene === 'city') {
      targetColor1.current.set('#00f3ff');
      targetColor2.current.set('#f59e0b');
    } else {
      targetColor1.current.set('#00f3ff');
      targetColor2.current.set('#f59e0b');
    }

    if (pointLight1.current) {
      pointLight1.current.color.lerp(targetColor1.current, delta * 3);
      const camZ = state.camera.position.z;
      pointLight1.current.position.set(
        Math.sin(state.clock.elapsedTime * 0.8) * 8,
        Math.cos(state.clock.elapsedTime * 0.6) * 6 + 2,
        camZ - 6
      );
    }

    if (pointLight2.current) {
      pointLight2.current.color.lerp(targetColor2.current, delta * 3);
      const camZ = state.camera.position.z;
      pointLight2.current.position.set(
        -Math.sin(state.clock.elapsedTime * 0.7) * 8,
        -Math.cos(state.clock.elapsedTime * 0.5) * 6 + 2,
        camZ - 16
      );
    }
  });

  return (
    <>
      {/* Deep IIT Bombay Sapphire Atmosphere */}
      <ambientLight ref={ambientLight} intensity={0.5} color="#0a1931" />

      {/* Main crisp key lighting with warm golden edge */}
      <directionalLight
        ref={keyLight}
        position={[12, 22, 16]}
        intensity={1.1}
        color="#f0f9ff"
      />
      <directionalLight
        position={[-15, -10, -10]}
        intensity={0.4}
        color="#003366"
      />

      {/* Dynamic volumetric-feel point lights in IITB Blue & Gold */}
      <pointLight ref={pointLight1} intensity={2.6} distance={50} decay={2} />
      <pointLight ref={pointLight2} intensity={2.2} distance={55} decay={2} />

      {/* Crystal-clear exponential atmospheric depth fog */}
      <fogExp2 attach="fog" args={['#030914', 0.0055]} />
    </>
  );
};
