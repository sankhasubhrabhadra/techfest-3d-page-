import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';

export const Scene08FutureCity: React.FC = () => {
  const { scrollProgress } = useExperience();
  const buildingsGroupRef = useRef<THREE.Group>(null);
  const skyTrafficRef = useRef<THREE.Points>(null);
  const searchlightRef1 = useRef<THREE.Mesh>(null);
  const searchlightRef2 = useRef<THREE.Mesh>(null);

  // 75 procedural skyline towers with glowing edge wireframes & windows
  const buildings = useMemo(() => {
    const list = [];
    for (let i = 0; i < 75; i++) {
      const x = (i % 2 === 0 ? 1 : -1) * (4.5 + Math.random() * 24);
      const z = -300 - Math.random() * 115;
      const height = 7 + Math.random() * 26;
      const width = 2.2 + Math.random() * 4.5;
      const depth = 2.2 + Math.random() * 4.5;
      const color = i % 3 === 0 ? '#00f3ff' : i % 3 === 1 ? '#f59e0b' : '#a855f7';

      list.push({ x, z, height, width, depth, color });
    }
    return list;
  }, []);

  // Floating Monolithic Glyphs
  const floatingWords = [
    { word: 'CREATE', pos: [-5.0, 6.5, -315], color: '#00f3ff' },
    { word: 'EXPLORE', pos: [5.5, 7.5, -335], color: '#38bdf8' },
    { word: 'COMPETE', pos: [-5.5, 6.0, -355], color: '#f59e0b' },
    { word: 'DISCOVER', pos: [5.0, 7.0, -375], color: '#a855f7' },
    { word: 'BUILD', pos: [0, 8.5, -395], color: '#ff0055' },
  ];

  // Skyway traffic beams
  const trafficCount = 450;
  const [trafficPos, trafficColors, trafficSpeeds] = useMemo(() => {
    const pos = new Float32Array(trafficCount * 3);
    const col = new Float32Array(trafficCount * 3);
    const spd = new Float32Array(trafficCount);

    const c1 = new THREE.Color('#00f3ff');
    const c2 = new THREE.Color('#f59e0b');
    const c3 = new THREE.Color('#ff0055');

    for (let i = 0; i < trafficCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 34;
      pos[i * 3 + 1] = 2 + Math.random() * 16;
      pos[i * 3 + 2] = -300 - Math.random() * 115;
      spd[i] = 12 + Math.random() * 25;

      const c = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col, spd];
  }, [trafficCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (skyTrafficRef.current) {
      const posAttr = skyTrafficRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < trafficCount; i++) {
        const idx = i * 3;
        arr[idx + 2] += trafficSpeeds[i] * delta;
        if (arr[idx + 2] > -295) arr[idx + 2] = -415;
      }
      posAttr.needsUpdate = true;
    }

    // Sweeping sky searchlights
    if (searchlightRef1.current) {
      searchlightRef1.current.rotation.z = Math.sin(t * 0.8) * 0.5;
      searchlightRef1.current.rotation.x = Math.cos(t * 0.6) * 0.3;
    }
    if (searchlightRef2.current) {
      searchlightRef2.current.rotation.z = -Math.cos(t * 0.9) * 0.5;
      searchlightRef2.current.rotation.x = -Math.sin(t * 0.7) * 0.3;
    }
  });

  if (scrollProgress < 0.78 || scrollProgress > 0.98) return null;

  return (
    <group position={[0, 0, 0]}>
      {/* Sky Searchlights */}
      <group position={[-12, -8, -340]}>
        <mesh ref={searchlightRef1} position={[0, 15, 0]}>
          <coneGeometry args={[4.5, 35, 16, 1, true]} />
          <meshStandardMaterial
            color="#00f3ff"
            emissive="#00f3ff"
            emissiveIntensity={1.2}
            transparent={true}
            opacity={0.18}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <group position={[12, -8, -360]}>
        <mesh ref={searchlightRef2} position={[0, 15, 0]}>
          <coneGeometry args={[4.5, 35, 16, 1, true]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={1.2}
            transparent={true}
            opacity={0.18}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Procedural Skyscraper Towers */}
      <group ref={buildingsGroupRef}>
        {buildings.map((b, idx) => (
          <group key={idx} position={[b.x, b.height / 2 - 12, b.z]}>
            <mesh>
              <boxGeometry args={[b.width, b.height, b.depth]} />
              <meshStandardMaterial
                color="#060f1e"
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
                opacity={0.35}
              />
            </mesh>
            {/* Rooftop Holographic Beacon */}
            <mesh position={[0, b.height / 2 + 0.4, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 1.4, 8]} />
              <meshBasicMaterial color={b.color} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Floating Monolithic Words */}
      {floatingWords.map((fw) => (
        <group key={fw.word} position={fw.pos as [number, number, number]}>
          <Html distanceFactor={15} center>
            <div
              className="font-orbitron font-black text-4xl md:text-5xl tracking-widest pointer-events-none select-none drop-shadow-[0_0_25px_rgba(0,243,255,0.8)]"
              style={{ color: fw.color }}
            >
              {fw.word}
            </div>
          </Html>
        </group>
      ))}

      {/* Multi-Colored Skyway Traffic Particle Streams */}
      <points ref={skyTrafficRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[trafficPos, 3]} />
          <bufferAttribute attach="attributes-color" args={[trafficColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          vertexColors={true}
          transparent={true}
          opacity={0.88}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
