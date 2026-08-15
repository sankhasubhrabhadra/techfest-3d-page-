import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene08FutureCity: React.FC = () => {
  const { scrollProgress } = useExperience();
  const buildingsGroupRef = useRef<THREE.Group>(null);
  const skyTrafficRef = useRef<THREE.Points>(null);

  // Generate 70 procedural skyline towers with glowing edge wireframes
  const buildings = useMemo(() => {
    const list = [];
    for (let i = 0; i < 70; i++) {
      const x = (i % 2 === 0 ? 1 : -1) * (4 + Math.random() * 22);
      const z = -300 - Math.random() * 110;
      const height = 6 + Math.random() * 24;
      const width = 2 + Math.random() * 4;
      const depth = 2 + Math.random() * 4;
      const color = i % 3 === 0 ? '#00f3ff' : i % 3 === 1 ? '#a855f7' : '#ff0055';

      list.push({ x, z, height, width, depth, color });
    }
    return list;
  }, []);

  // Floating Monolithic Glyphs
  const floatingWords = [
    { word: 'CREATE', pos: [-4.5, 6, -315], color: '#00f3ff' },
    { word: 'EXPLORE', pos: [5.2, 7, -335], color: '#38bdf8' },
    { word: 'COMPETE', pos: [-5.0, 5.5, -355], color: '#ffaa00' },
    { word: 'DISCOVER', pos: [4.8, 6.5, -375], color: '#a855f7' },
    { word: 'BUILD', pos: [0, 8, -395], color: '#ff0055' },
  ];

  // Sky traffic beams
  const trafficCount = 300;
  const [trafficPos, trafficSpeeds] = useMemo(() => {
    const pos = new Float32Array(trafficCount * 3);
    const spd = new Float32Array(trafficCount);
    for (let i = 0; i < trafficCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = 2 + Math.random() * 14;
      pos[i * 3 + 2] = -300 - Math.random() * 110;
      spd[i] = 10 + Math.random() * 20;
    }
    return [pos, spd];
  }, []);

  useFrame((_, delta) => {
    if (skyTrafficRef.current) {
      const posAttr = skyTrafficRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < trafficCount; i++) {
        const idx = i * 3;
        arr[idx + 2] += trafficSpeeds[i] * delta;
        if (arr[idx + 2] > -295) arr[idx + 2] = -410;
      }
      posAttr.needsUpdate = true;
    }
  });

  if (scrollProgress < 0.78 || scrollProgress > 0.98) return null;

  return (
    <group position={[0, 0, 0]}>
      {/* Procedural Skyscraper Towers */}
      <group ref={buildingsGroupRef}>
        {buildings.map((b, idx) => (
          <group key={idx} position={[b.x, b.height / 2 - 12, b.z]}>
            <mesh>
              <boxGeometry args={[b.width, b.height, b.depth]} />
              <meshStandardMaterial
                color="#090d16"
                roughness={0.2}
                metalness={0.9}
              />
            </mesh>
            {/* Glowing Edge Accent Frame */}
            <mesh>
              <boxGeometry args={[b.width * 1.01, b.height * 1.01, b.depth * 1.01]} />
              <meshBasicMaterial
                color={b.color}
                wireframe={true}
                transparent={true}
                opacity={0.25}
              />
            </mesh>
            {/* Rooftop Holographic Beacon */}
            <mesh position={[0, b.height / 2 + 0.3, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 1.2, 8]} />
              <meshBasicMaterial color={b.color} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Floating Monolithic Words */}
      {floatingWords.map((fw) => (
        <group key={fw.word} position={fw.pos as [number, number, number]}>
          <Html distanceFactor={16} center>
            <div
              className="font-orbitron font-black text-4xl md:text-5xl tracking-widest pointer-events-none select-none drop-shadow-[0_0_30px_rgba(0,243,255,0.7)]"
              style={{ color: fw.color }}
            >
              {fw.word}
            </div>
          </Html>
        </group>
      ))}

      {/* Skyway Traffic Particle Streams */}
      <points ref={skyTrafficRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[trafficPos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color="#00f3ff"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
