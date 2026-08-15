import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene09Reveal: React.FC = () => {
  const { scrollProgress } = useExperience();
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const outerPyramidRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.4;
      ring1Ref.current.rotation.y += delta * 0.7;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.6;
      ring2Ref.current.rotation.z += delta * 0.5;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.9;
      const pulse = 1.0 + Math.sin(t * 3.5) * 0.08;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }
    if (outerPyramidRef.current) {
      outerPyramidRef.current.rotation.y -= delta * 0.3;
    }
  });

  if (scrollProgress < 0.88) return null;

  return (
    <group position={[0, 2.0, -470]}>
      {/* Central Plasma Star Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshStandardMaterial
          color="#ff0055"
          emissive="#ff0055"
          emissiveIntensity={2.5}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Dual Interlocking Crystalline Emblem Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[6.5, 0.15, 16, 100]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[8.5, 0.1, 16, 100]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Outer Crystalline Octahedron Shell */}
      <mesh ref={outerPyramidRef}>
        <octahedronGeometry args={[11.0, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
          wireframe={true}
        />
      </mesh>
    </group>
  );
};
