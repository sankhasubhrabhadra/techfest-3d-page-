import React, { useRef, useState, useMemo } from 'react';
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
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const currentAngle = angle + state.clock.elapsedTime * 0.18;
    meshRef.current.position.x = Math.cos(currentAngle) * radius;
    meshRef.current.position.z = Math.sin(currentAngle) * radius;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4 + angle) * 0.45;

    meshRef.current.rotation.x += delta * 1.2;
    meshRef.current.rotation.y += delta * 1.5;

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 2;
    }

    const targetScale = active || hovered ? 1.4 : 1.0;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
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
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active || hovered ? 2.4 : 1.0}
          roughness={0.1}
          metalness={0.95}
        />

        {/* Orbiting Mini Halo */}
        <mesh ref={ringRef}>
          <torusGeometry args={[0.55, 0.02, 8, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.8}
            wireframe={true}
          />
        </mesh>

        <Html distanceFactor={13} position={[0, 0.7, 0]} center>
          <button
            onClick={() => onClick(id)}
            className={`px-3 py-1 rounded-md text-[11px] font-mono tracking-widest uppercase transition-all duration-300 pointer-events-auto cursor-pointer border ${
              active || hovered
                ? 'bg-black text-amber-300 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.8)] scale-110'
                : 'bg-black/80 text-slate-300 border-slate-700/80 hover:border-cyan-400'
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
  const { activeWorld, setActiveWorld, teleportToScene, mousePos, scrollProgress, performanceMode } = useExperience();
  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const innerEnergyRef = useRef<THREE.Mesh>(null);
  const gimbalXRef = useRef<THREE.Mesh>(null);
  const gimbalYRef = useRef<THREE.Mesh>(null);
  const gimbalZRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);
  const sparkStreamRef = useRef<THREE.Points>(null);

  const categories: { id: WorldCategory; name: string; color: string }[] = [
    { id: 'ai', name: 'AI DOMAIN', color: '#00f3ff' },
    { id: 'robotics', name: 'ROBOWARS', color: '#f59e0b' },
    { id: 'space', name: 'ISRO SPACE', color: '#a855f7' },
    { id: 'cyber', name: 'CYBER DEFENSE', color: '#ff0055' },
    { id: 'bio', name: 'BIO & BIONICS', color: '#10b981' },
    { id: 'innovation', name: 'TECHCONNECT', color: '#38bdf8' }
  ];

  const activeColor = WORLDS_DATA[activeWorld]?.themeColor || '#00f3ff';

  // Core Plasma Spark Particles
  const sparkCount = performanceMode === 'low' ? 300 : 700;
  const [sparkPos, sparkColors] = useMemo(() => {
    const pos = new Float32Array(sparkCount * 3);
    const col = new Float32Array(sparkCount * 3);
    const c1 = new THREE.Color('#00f3ff');
    const c2 = new THREE.Color('#f59e0b');

    for (let i = 0; i < sparkCount; i++) {
      const radius = 1.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      pos[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      pos[i * 3 + 1] = radius * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const mixC = Math.random() > 0.5 ? c1 : c2;
      col[i * 3] = mixC.r;
      col[i * 3 + 1] = mixC.g;
      col[i * 3 + 2] = mixC.b;
    }
    return [pos, col];
  }, [sparkCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = mousePos.x * 0.35 + t * 0.05;
      groupRef.current.rotation.x = -mousePos.y * 0.22;
    }

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y += delta * 0.8;
      coreMeshRef.current.rotation.x += delta * 0.3;
      const pulse = 1.0 + Math.sin(t * 3.2) * 0.06;
      coreMeshRef.current.scale.set(pulse, pulse, pulse);
    }

    if (innerEnergyRef.current) {
      innerEnergyRef.current.rotation.z -= delta * 1.2;
      const innerPulse = 1.0 + Math.cos(t * 4.0) * 0.08;
      innerEnergyRef.current.scale.set(innerPulse, innerPulse, innerPulse);
    }

    if (gimbalXRef.current) gimbalXRef.current.rotation.x += delta * 0.55;
    if (gimbalYRef.current) gimbalYRef.current.rotation.y -= delta * 0.75;
    if (gimbalZRef.current) gimbalZRef.current.rotation.z += delta * 0.45;

    // Pulsing vertical laser beam
    if (beamRef.current) {
      const beamScale = 0.8 + Math.sin(t * 6) * 0.25;
      beamRef.current.scale.set(beamScale, 1, beamScale);
    }

    if (sparkStreamRef.current) {
      sparkStreamRef.current.rotation.y += delta * 0.3;
      sparkStreamRef.current.rotation.x -= delta * 0.15;
    }
  });

  if (scrollProgress > 0.35) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Vertical Quantum Core Laser Pillar */}
      <mesh ref={beamRef} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.18, 40, 16]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={2.5}
          transparent={true}
          opacity={0.65}
        />
      </mesh>

      {/* Inner Glowing Plasma Energy Reactor */}
      <mesh ref={innerEnergyRef}>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={2.2}
          roughness={0.08}
          metalness={0.98}
        />
      </mesh>

      {/* Crystalline Technological Wireframe Lattice */}
      <mesh ref={coreMeshRef}>
        <dodecahedronGeometry args={[2.15, 1]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.95}
          wireframe={true}
        />
      </mesh>

      {/* Triple Rotating Gimbal Rings in IITB Blue & Gold */}
      <mesh ref={gimbalXRef}>
        <torusGeometry args={[3.3, 0.055, 16, 100]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={1.0}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={gimbalYRef}>
        <torusGeometry args={[4.2, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={1.2}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={gimbalZRef}>
        <torusGeometry args={[5.0, 0.04, 16, 100]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Dynamic Swirling Sparks */}
      <points ref={sparkStreamRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[sparkPos, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[sparkColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors={true}
          transparent={true}
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 6 Orbiting IIT Bombay Techfest Domain Nodes */}
      {categories.map((cat, index) => {
        const angle = (index / categories.length) * Math.PI * 2;
        return (
          <OrbitalNode
            key={cat.id}
            id={cat.id}
            name={cat.name}
            angle={angle}
            radius={5.6}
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
