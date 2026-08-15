import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene03Corridor: React.FC = () => {
  const { performanceMode, scrollProgress } = useExperience();
  const streaksRef = useRef<THREE.Points>(null);
  const gatesRef = useRef<THREE.Group>(null);

  const gateCount = 18;
  const streakCount = performanceMode === 'low' ? 300 : 800;

  const gates = useMemo(() => {
    return Array.from({ length: gateCount }, (_, i) => ({
      z: -14 - i * 2.4,
      rotation: (i * Math.PI) / 8,
      color: i % 2 === 0 ? '#00f3ff' : '#ff0055',
    }));
  }, [gateCount]);

  const [streakPositions, streakSpeeds] = useMemo(() => {
    const pos = new Float32Array(streakCount * 3);
    const spd = new Float32Array(streakCount);

    for (let i = 0; i < streakCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.4 + Math.random() * 1.8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = -12 - Math.random() * 45;
      spd[i] = 12 + Math.random() * 25;
    }

    return [pos, spd];
  }, [streakCount]);

  useFrame((state, delta) => {
    if (streaksRef.current) {
      const posAttr = streaksRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const array = posAttr.array as Float32Array;

      for (let i = 0; i < streakCount; i++) {
        const idx = i * 3;
        array[idx + 2] += streakSpeeds[i] * delta;
        if (array[idx + 2] > -10) {
          array[idx + 2] = -55;
        }
      }
      posAttr.needsUpdate = true;
    }

    if (gatesRef.current) {
      const t = state.clock.elapsedTime;
      gatesRef.current.children.forEach((child, index) => {
        const mesh = child as THREE.Mesh;
        mesh.rotation.z = Math.sin(t * 1.5 + index * 0.2) * 0.15 + (index * Math.PI) / 12;
      });
    }
  });

  // Only render during corridor and adjacent transitions
  if (scrollProgress < 0.12 || scrollProgress > 0.50) return null;

  return (
    <group position={[0, 0, 0]}>
      {/* Hexagonal Cyber Gates */}
      <group ref={gatesRef}>
        {gates.map((g, idx) => (
          <mesh key={idx} position={[0, 0, g.z]} rotation={[0, 0, g.rotation]}>
            <ringGeometry args={[3.2, 3.32, 6]} />
            <meshStandardMaterial
              color={g.color}
              emissive={g.color}
              emissiveIntensity={0.9}
              roughness={0.2}
              metalness={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* Cyber Neon Rails */}
      <mesh position={[0, -2.4, -32]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 45]} />
        <meshBasicMaterial
          color="#00f3ff"
          transparent={true}
          opacity={0.3}
          wireframe={true}
        />
      </mesh>

      <mesh position={[0, 2.4, -32]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 45]} />
        <meshBasicMaterial
          color="#ff0055"
          transparent={true}
          opacity={0.25}
          wireframe={true}
        />
      </mesh>

      {/* Warp Speed Streak Particles */}
      <points ref={streaksRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[streakPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#00f3ff"
          transparent={true}
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
