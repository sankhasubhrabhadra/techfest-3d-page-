import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';
import type { WorldCategory } from '../../../types';
import { WORLDS_DATA } from '../../../data/techfestData';
import { soundFx } from '../../../audio/soundFx';

interface OrbitalNodeProps {
  id: WorldCategory;
  name: string;
  angle: number;
  radius: number;
  active: boolean;
  color: string;
  onHover: (id: WorldCategory) => void;
  onClick: (id: WorldCategory) => void;
}

const OrbitalNode: React.FC<OrbitalNodeProps> = ({
  id,
  name,
  angle,
  radius,
  active,
  color,
  onHover,
  onClick,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const currentAngle = angle + state.clock.elapsedTime * 0.14;
    meshRef.current.position.x = Math.cos(currentAngle) * radius;
    meshRef.current.position.z = Math.sin(currentAngle) * radius;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1 + angle) * 0.35;

    const targetScale = (active || hovered) ? 1.35 : 1.0;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
  });

  return (
    <group>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(id);
          soundFx.playHover();
        }}
        onPointerOut={() => {
          setHovered(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(id);
          soundFx.playClick();
        }}
      >
        <octahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active || hovered ? 1.8 : 0.7}
          roughness={0.15}
          metalness={0.9}
        />

        <Html distanceFactor={14} position={[0, 0.6, 0]} center>
          <button
            onClick={() => onClick(id)}
            className={`px-3 py-1 rounded-md text-xs font-mono tracking-wider transition-all duration-300 pointer-events-auto cursor-pointer border ${
              active || hovered
                ? 'bg-black/90 text-amber-300 border-amber-400 shadow-[0_0_18px_rgba(245,158,11,0.8)] scale-110'
                : 'bg-black/60 text-slate-300 border-slate-700/80 hover:border-amber-500/60'
            }`}
          >
            {name}
          </button>
        </Html>
      </mesh>
    </group>
  );
};

export const Scene02Core: React.FC = () => {
  const { activeWorld, setActiveWorld, teleportToScene, mousePos, scrollProgress } = useExperience();
  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const gimbalXRef = useRef<THREE.Mesh>(null);
  const gimbalYRef = useRef<THREE.Mesh>(null);
  const gimbalZRef = useRef<THREE.Mesh>(null);
  const innerEnergyRef = useRef<THREE.Mesh>(null);

  const categories: { id: WorldCategory; name: string; color: string }[] = [
    { id: 'ai', name: 'AI DOMAIN', color: '#00f3ff' },
    { id: 'robotics', name: 'ROBOWARS', color: '#f59e0b' },
    { id: 'space', name: 'ISRO SPACE', color: '#a855f7' },
    { id: 'cyber', name: 'CYBER DEFENSE', color: '#ff0055' },
    { id: 'bio', name: 'BIO & BIONICS', color: '#10b981' },
    { id: 'innovation', name: 'TECHCONNECT', color: '#38bdf8' }
  ];

  const activeColor = WORLDS_DATA[activeWorld]?.themeColor || '#00f3ff';

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      // Mouse interaction smoothly tilts the core
      groupRef.current.rotation.y = mousePos.x * 0.35 + t * 0.04;
      groupRef.current.rotation.x = -mousePos.y * 0.22;
    }

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y += delta * 0.7;
      coreMeshRef.current.rotation.x += delta * 0.25;
      const pulse = 1.0 + Math.sin(t * 2.8) * 0.04;
      coreMeshRef.current.scale.set(pulse, pulse, pulse);
    }

    if (innerEnergyRef.current) {
      innerEnergyRef.current.rotation.z -= delta * 1.0;
      const innerPulse = 1.0 + Math.cos(t * 3.5) * 0.06;
      innerEnergyRef.current.scale.set(innerPulse, innerPulse, innerPulse);
    }

    if (gimbalXRef.current) gimbalXRef.current.rotation.x += delta * 0.45;
    if (gimbalYRef.current) gimbalYRef.current.rotation.y -= delta * 0.6;
    if (gimbalZRef.current) gimbalZRef.current.rotation.z += delta * 0.35;
  });

  // Only render with full opacity around core scene
  if (scrollProgress > 0.35) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Inner Glowing Plasma Energy Reactor */}
      <mesh ref={innerEnergyRef}>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={1.9}
          roughness={0.1}
          metalness={0.95}
        />
      </mesh>

      {/* Crystalline Technological Wireframe Lattice */}
      <mesh ref={coreMeshRef}>
        <dodecahedronGeometry args={[2.05, 1]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={0.85}
          roughness={0.1}
          metalness={0.9}
          wireframe={true}
        />
      </mesh>

      {/* Triple Rotating Gimbal Rings in IITB Blue & Gold */}
      <mesh ref={gimbalXRef}>
        <torusGeometry args={[3.2, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={0.7}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={gimbalYRef}>
        <torusGeometry args={[4.0, 0.045, 16, 100]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={gimbalZRef}>
        <torusGeometry args={[4.8, 0.035, 16, 100]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* 6 Orbiting IIT Bombay Techfest Domain Nodes */}
      {categories.map((cat, index) => {
        const angle = (index / categories.length) * Math.PI * 2;
        return (
          <OrbitalNode
            key={cat.id}
            id={cat.id}
            name={cat.name}
            angle={angle}
            radius={5.2}
            active={activeWorld === cat.id}
            color={cat.color}
            onHover={(id) => setActiveWorld(id)}
            onClick={(id) => {
              setActiveWorld(id);
              teleportToScene('worlds');
            }}
          />
        );
      })}
    </group>
  );
};
