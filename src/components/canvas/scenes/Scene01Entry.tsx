import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene01Entry: React.FC = () => {
  const { isEntered, mousePos } = useExperience();
  const groupRef = useRef<THREE.Group>(null);
  const coreIcosahedronRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particleCount = 1000;

  const [positions, initialPositions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const initPos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#00f3ff'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#ffffff'),
    ];

    for (let i = 0; i < particleCount; i++) {
      // Ring and halo distribution so center remains clean and clear
      const radius = 5.5 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const ySpread = (Math.random() - 0.5) * 5.0;

      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius * 0.75 + ySpread * 0.3;
      const z = -2 - Math.random() * 5.0;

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
    }

    return [pos, initPos, col];
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const t = state.clock.elapsedTime;

    if (coreIcosahedronRef.current) {
      coreIcosahedronRef.current.rotation.x += delta * 0.25;
      coreIcosahedronRef.current.rotation.y += delta * 0.4;
      const scale = 1.0 + Math.sin(t * 2) * 0.04;
      coreIcosahedronRef.current.scale.set(scale, scale, scale);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.2;
      ring1Ref.current.rotation.y = t * 0.35;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.25;
      ring2Ref.current.rotation.z = t * 0.2;
    }

    // Particle subtle drift
    if (particlesRef.current) {
      particlesRef.current.rotation.z += delta * 0.08;
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const array = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const ix = initialPositions[idx];
        const iy = initialPositions[idx + 1];
        const iz = initialPositions[idx + 2];

        const wave = Math.sin(t * 1.2 + i * 0.08) * 0.15;
        array[idx] = ix * (1 + wave * 0.1);
        array[idx + 1] = iy * (1 + wave * 0.1);
        array[idx + 2] = iz;
      }
      posAttr.needsUpdate = true;
    }

    if (!isEntered) {
      groupRef.current.rotation.y = mousePos.x * 0.18;
      groupRef.current.rotation.x = -mousePos.y * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -3.5]}>
      {/* Outer Halo Rings framing the screen cleanly */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[5.2, 0.035, 16, 80]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[6.8, 0.03, 16, 80]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Central Ambient Geometry (Spaced back for crisp contrast) */}
      <mesh ref={coreIcosahedronRef} position={[0, 0, -2]}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.9}
          wireframe={true}
        />
      </mesh>

      {/* Outer Framing Particle Halo */}
      <points ref={particlesRef}>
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
          size={0.065}
          vertexColors={true}
          transparent={true}
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
