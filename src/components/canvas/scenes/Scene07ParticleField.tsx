import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene07ParticleField: React.FC = () => {
  const { mousePos, performanceMode, scrollProgress } = useExperience();
  const pointsRef = useRef<THREE.Points>(null);

  const count = performanceMode === 'low' ? 600 : performanceMode === 'medium' ? 1400 : 2200;

  const [positions, initialPositions, colors, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const initPos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const phs = new Float32Array(count);

    const palette = [
      new THREE.Color('#00f3ff'),
      new THREE.Color('#10b981'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#ffd700'),
    ];

    for (let i = 0; i < count; i++) {
      const radius = 2.0 + Math.random() * 8.0;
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
    pointsRef.current.rotation.y += delta * 0.1;
    pointsRef.current.rotation.z += delta * 0.05;

    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    // Pointer target in local space
    const targetX = mousePos.x * 6.0;
    const targetY = mousePos.y * 5.0;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const ix = initialPositions[idx];
      const iy = initialPositions[idx + 1];
      const iz = initialPositions[idx + 2];
      const phase = phases[i];

      // Swirling wave motion
      const wave = Math.sin(t * 1.8 + phase) * 0.35;

      // Distance to cursor
      const dx = arr[idx] - targetX;
      const dy = arr[idx + 1] - targetY;
      const distSq = dx * dx + dy * dy;

      let repelX = 0;
      let repelY = 0;
      if (distSq < 16) {
        const force = (16 - distSq) / 16;
        repelX = (dx / (Math.sqrt(distSq) + 0.1)) * force * 1.5;
        repelY = (dy / (Math.sqrt(distSq) + 0.1)) * force * 1.5;
      }

      arr[idx] = ix * (1 + wave * 0.15) + repelX;
      arr[idx + 1] = iy * (1 + wave * 0.15) + repelY;
      arr[idx + 2] = iz * (1 + wave * 0.15);
    }
    posAttr.needsUpdate = true;
  });

  if (scrollProgress < 0.70 || scrollProgress > 0.90) return null;

  return (
    <group position={[0, 0, -255]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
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
