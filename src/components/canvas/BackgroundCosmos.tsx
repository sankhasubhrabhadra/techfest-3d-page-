import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../context/ExperienceContext';

export const BackgroundCosmos: React.FC = () => {
  const { performanceMode } = useExperience();
  const starsRef = useRef<THREE.Points>(null);
  const gridRef = useRef<THREE.GridHelper>(null);

  const starCount = performanceMode === 'low' ? 1400 : performanceMode === 'medium' ? 2800 : 4500;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);

    // IIT Bombay Palette: Electric Blue, Sapphire, Academic Gold, Pure White
    const palette = [
      new THREE.Color('#00f3ff'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#fbbf24'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#1e40af'),
    ];

    for (let i = 0; i < starCount; i++) {
      const radius = 25 + Math.random() * 130;
      const theta = Math.random() * Math.PI * 2;
      const z = 50 - Math.random() * 600;

      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = Math.sin(theta) * radius;
      pos[i * 3 + 2] = z;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [starCount]);

  useFrame((_, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.z += delta * 0.015;
    }
  });

  return (
    <group>
      {/* Deep IIT Bombay Cosmic Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={performanceMode === 'low' ? 1.0 : 0.75}
          sizeAttenuation={true}
          vertexColors={true}
          transparent={true}
          opacity={0.88}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Crisp Floor Cyber Grid Matrix */}
      <group position={[0, -12, -250]} rotation={[0, 0, 0]}>
        <gridHelper
          ref={gridRef}
          args={[600, 120, '#00f3ff', '#003366']}
          position={[0, 0, 0]}
        >
          <lineBasicMaterial
            attach="material"
            color="#00f3ff"
            transparent={true}
            opacity={0.15}
            blending={THREE.AdditiveBlending}
          />
        </gridHelper>
      </group>
    </group>
  );
};
