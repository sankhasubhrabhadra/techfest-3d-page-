import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene03Corridor: React.FC = () => {
  const { scrollProgress, performanceMode } = useExperience();
  const groupRef = useRef<THREE.Group>(null);
  const streaksRef = useRef<THREE.Points>(null);

  const gateCount = 20;
  const streakCount = performanceMode === 'low' ? 600 : 1400;

  // Streak positions along the tunnel z-axis
  const [streakPos, streakColors] = useMemo(() => {
    const pos = new Float32Array(streakCount * 3);
    const col = new Float32Array(streakCount * 3);
    const c1 = new THREE.Color('#00f3ff');
    const c2 = new THREE.Color('#f59e0b');
    const c3 = new THREE.Color('#ffffff');

    for (let i = 0; i < streakCount; i++) {
      const radius = 2.0 + Math.random() * 5.0;
      const theta = Math.random() * Math.PI * 2;

      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = Math.sin(theta) * radius;
      pos[i * 3 + 2] = -5 - Math.random() * 50;

      const c = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [streakCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.children.forEach((child, idx) => {
        if (child.type === 'Mesh') {
          // Pulse scale and rotate each hex gate in sequence
          child.rotation.z = t * 0.4 + idx * 0.15;
          const scale = 1.0 + Math.sin(t * 3.0 + idx * 0.4) * 0.08;
          child.scale.set(scale, scale, scale);
        }
      });
    }

    if (streaksRef.current) {
      const posAttr = streaksRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < streakCount; i++) {
        const zIdx = i * 3 + 2;
        arr[zIdx] += delta * 35; // High-speed warp forward
        if (arr[zIdx] > 5) {
          arr[zIdx] = -50;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  if (scrollProgress < 0.15 || scrollProgress > 0.45) return null;

  return (
    <group position={[0, 0, 0]}>
      {/* 20 Interlocking Hexagonal Cyber Gates */}
      <group ref={groupRef}>
        {Array.from({ length: gateCount }).map((_, i) => {
          const zPos = -i * 2.6 - 2;
          const isGold = i % 2 === 0;
          return (
            <mesh key={i} position={[0, 0, zPos]}>
              <ringGeometry args={[3.8, 4.0, 6]} />
              <meshStandardMaterial
                color={isGold ? '#f59e0b' : '#00f3ff'}
                emissive={isGold ? '#f59e0b' : '#00f3ff'}
                emissiveIntensity={1.2}
                roughness={0.2}
                metalness={0.9}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        })}
      </group>

      {/* 4 Longitudinal Laser Guide Rails */}
      {[-3.5, 3.5].map((x, xi) =>
        [-3.5, 3.5].map((y, yi) => (
          <mesh key={`${xi}-${yi}`} position={[x, y, -26]}>
            <cylinderGeometry args={[0.025, 0.025, 55, 8]} />
            <meshStandardMaterial
              color="#00f3ff"
              emissive="#00f3ff"
              emissiveIntensity={2.0}
            />
          </mesh>
        ))
      )}

      {/* Warp Speed Streak Particles */}
      <points ref={streaksRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[streakPos, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[streakColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          vertexColors={true}
          transparent={true}
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
