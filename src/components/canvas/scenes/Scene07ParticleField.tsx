import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene07ParticleField: React.FC = () => {
  const { mousePos, performanceMode, scrollProgress } = useExperience();
  const pointsRef = useRef<THREE.Points>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const count = performanceMode === 'low' ? 800 : performanceMode === 'medium' ? 1800 : 3000;

  const [positions, initialPositions, colors, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const initPos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const phs = new Float32Array(count);

    const palette = [
      new THREE.Color('#00f3ff'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#ff0055'),
      new THREE.Color('#ffffff'),
    ];

    for (let i = 0; i < count; i++) {
      // Swirling torus & sphere morph distribution
      const radius = 2.0 + Math.random() * 9.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      initPos[i * 3] = x;
      initPos[i * 3 + 1] = y;
      initPos[i * 3 + 2] = z;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      phs[i] = Math.random() * Math.PI * 2;
    }

    return [pos, initPos, col, phs];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y += delta * 0.15;
    pointsRef.current.rotation.z += delta * 0.08;

    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.4;
      ringRef.current.rotation.y = t * 0.6;
    }

    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    const targetX = mousePos.x * 7.0;
    const targetY = mousePos.y * 6.0;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const ix = initialPositions[idx];
      const iy = initialPositions[idx + 1];
      const iz = initialPositions[idx + 2];
      const phase = phases[i];

      // Morphing harmonic vortex wave
      const wave = Math.sin(t * 2.2 + phase) * 0.4;
      const spiralX = Math.cos(t * 1.5 + phase) * 0.3;
      const spiralY = Math.sin(t * 1.5 + phase) * 0.3;

      // Cursor magnetic repulsion
      const dx = arr[idx] - targetX;
      const dy = arr[idx + 1] - targetY;
      const distSq = dx * dx + dy * dy;

      let repelX = 0;
      let repelY = 0;
      if (distSq < 25) {
        const force = (25 - distSq) / 25;
        repelX = (dx / (Math.sqrt(distSq) + 0.01)) * force * 2.2;
        repelY = (dy / (Math.sqrt(distSq) + 0.01)) * force * 2.2;
      }

      arr[idx] = ix * (1 + wave * 0.2) + spiralX + repelX;
      arr[idx + 1] = iy * (1 + wave * 0.2) + spiralY + repelY;
      arr[idx + 2] = iz * (1 + wave * 0.2);
    }
    posAttr.needsUpdate = true;
  });

  if (scrollProgress < 0.70 || scrollProgress > 0.90) return null;

  return (
    <group position={[0, 0, -255]}>
      {/* Central Quantum Horizon Rings */}
      <mesh ref={ringRef}>
        <torusGeometry args={[4.5, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={1.2}
          wireframe={true}
        />
      </mesh>

      {/* 3,000+ Harmonic Reactive Particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          vertexColors={true}
          transparent={true}
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
