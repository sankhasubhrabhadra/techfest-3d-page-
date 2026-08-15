import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';
import { soundFx } from '../../../audio/soundFx';

// WORLD 01: AI NEURAL NETWORK
const AIWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const nodeCount = 36;

  const [positions, linePositions] = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const nodes: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 6.5,
        (Math.random() - 0.5) * 5.0,
        (Math.random() - 0.5) * 5.0
      );
      nodes.push(v);
      pos[i * 3] = v.x;
      pos[i * 3 + 1] = v.y;
      pos[i * 3 + 2] = v.z;
    }

    const lines: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.6) {
          lines.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lines.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    return [pos, new Float32Array(lines)];
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.2 + mousePos.x * 0.05;
      pointsRef.current.rotation.x = mousePos.y * 0.3;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y += delta * 0.2 + mousePos.x * 0.05;
      linesRef.current.rotation.x = mousePos.y * 0.3;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.22}
          color="#00f3ff"
          transparent={true}
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00f3ff"
          transparent={true}
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};

// WORLD 02: ROBOTICS KINETIC MECHA
const RoboticsWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const armBaseRef = useRef<THREE.Group>(null);
  const armMidRef = useRef<THREE.Group>(null);
  const armEndRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const speed = hovered ? 2.5 : 1.0;

    if (armBaseRef.current) {
      armBaseRef.current.rotation.y += delta * 0.6 * speed + mousePos.x * 0.1;
    }
    if (armMidRef.current) {
      armMidRef.current.rotation.x = Math.sin(t * 1.5 * speed) * 0.4 + mousePos.y * 0.2;
    }
    if (armEndRef.current) {
      armEndRef.current.rotation.z = Math.cos(t * 2 * speed) * 0.5;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.8;
      ringRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group
      position={[0, 0, 0]}
      onPointerOver={() => {
        setHovered(true);
        soundFx.playHover();
      }}
      onPointerOut={() => setHovered(false)}
    >
      <group ref={armBaseRef}>
        {/* Base Pillar */}
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[1.0, 1.4, 0.6, 16]} />
          <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.9} />
        </mesh>

        {/* Lower Arm */}
        <group ref={armMidRef} position={[0, -1.0, 0]}>
          <mesh position={[0, 1.0, 0]}>
            <boxGeometry args={[0.4, 2.0, 0.4]} />
            <meshStandardMaterial color="#ffaa00" roughness={0.2} metalness={0.8} />
          </mesh>

          {/* Elbow Joint */}
          <mesh position={[0, 2.0, 0]}>
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshStandardMaterial color="#1e293b" roughness={0.1} metalness={0.9} />
          </mesh>

          {/* Upper Arm & End Effector */}
          <group ref={armEndRef} position={[0, 2.0, 0]}>
            <mesh position={[0, 1.0, 0]}>
              <boxGeometry args={[0.3, 1.8, 0.3]} />
              <meshStandardMaterial color="#ffaa00" roughness={0.2} metalness={0.8} />
            </mesh>
            {/* Gripper Clamp */}
            <mesh position={[0, 2.0, 0]}>
              <torusGeometry args={[0.4, 0.08, 8, 24]} />
              <meshStandardMaterial
                color="#00f3ff"
                emissive="#00f3ff"
                emissiveIntensity={hovered ? 1.5 : 0.8}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Target Reticle Orbiting Ring */}
      <mesh ref={ringRef} position={[0, 0.5, 0]}>
        <torusGeometry args={[2.8, 0.03, 16, 48]} />
        <meshStandardMaterial
          color="#ffaa00"
          emissive="#ffaa00"
          emissiveIntensity={hovered ? 1.4 : 0.7}
        />
      </mesh>
    </group>
  );
};

// WORLD 03: SPACE PLANETARY SYSTEM
const SpaceWorld: React.FC = () => {
  const sunRef = useRef<THREE.Mesh>(null);
  const planet1Ref = useRef<THREE.Group>(null);
  const planet2Ref = useRef<THREE.Group>(null);
  const planet3Ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.2;
      const pulse = 1.0 + Math.sin(t * 2) * 0.04;
      sunRef.current.scale.set(pulse, pulse, pulse);
    }
    if (planet1Ref.current) planet1Ref.current.rotation.y += delta * 0.9;
    if (planet2Ref.current) planet2Ref.current.rotation.y += delta * 0.5;
    if (planet3Ref.current) planet3Ref.current.rotation.y += delta * 0.3;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Star / Plasma Sun */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.8}
          roughness={0.1}
        />
      </mesh>

      {/* Planet 1 - Inner Cyan */}
      <group ref={planet1Ref}>
        <mesh position={[2.2, 0, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#00f3ff" roughness={0.3} metalness={0.8} />
        </mesh>
      </group>

      {/* Planet 2 - Ringed Gas Giant */}
      <group ref={planet2Ref}>
        <group position={[3.6, 0.4, 0]}>
          <mesh>
            <sphereGeometry args={[0.5, 24, 24]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <ringGeometry args={[0.7, 1.1, 32]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#c084fc"
              emissiveIntensity={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </group>

      {/* Planet 3 - Outer Crimson Terrestrial */}
      <group ref={planet3Ref}>
        <mesh position={[4.8, -0.3, 0]}>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial color="#ff0055" roughness={0.5} metalness={0.7} />
        </mesh>
      </group>

      {/* Orbital Guides */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.18, 2.22, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.58, 3.62, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.78, 4.82, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

// WORLD 04: CYBERSECURITY HOLOGRAPHIC SHIELD
const CyberWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const shieldRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const streamRef = useRef<THREE.Points>(null);

  const streamCount = 400;
  const [streamPos, streamSpeeds] = useMemo(() => {
    const pos = new Float32Array(streamCount * 3);
    const spd = new Float32Array(streamCount);
    for (let i = 0; i < streamCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
      spd[i] = 2 + Math.random() * 4;
    }
    return [pos, spd];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shieldRef.current) {
      shieldRef.current.rotation.y = mousePos.x * 0.5;
      shieldRef.current.rotation.x = -mousePos.y * 0.4;
      const pulse = 1.0 + Math.sin(t * 3) * 0.05;
      shieldRef.current.scale.set(pulse, pulse, pulse);
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.8;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 1.0;

    if (streamRef.current) {
      const posAttr = streamRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < streamCount; i++) {
        const idx = i * 3;
        arr[idx + 1] -= streamSpeeds[i] * delta;
        if (arr[idx + 1] < -3) arr[idx + 1] = 3;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Hex Shield / Geometric Lock */}
      <mesh ref={shieldRef}>
        <cylinderGeometry args={[1.6, 1.6, 0.2, 6]} />
        <meshStandardMaterial
          color="#ff0055"
          emissive="#ff0055"
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.9}
          wireframe={true}
        />
      </mesh>

      {/* Encrypted Inner Core */}
      <mesh>
        <dodecahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ff0055"
          emissiveIntensity={1.4}
          roughness={0.2}
        />
      </mesh>

      {/* Outer Cipher Lock Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.5, 0.04, 8, 36]} />
        <meshStandardMaterial color="#ff0055" emissive="#ff0055" emissiveIntensity={0.8} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.2, 0.03, 8, 48]} />
        <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={0.7} />
      </mesh>

      {/* Data Stream Rain */}
      <points ref={streamRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[streamPos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#ff0055"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

// WORLD 05: INNOVATION CRYSTALLINE LATTICE
const InnovationWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const clusterRef = useRef<THREE.Group>(null);
  const shardsRef = useRef<THREE.Group>(null);

  const shards = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      radius: 2.2 + (i % 3) * 0.6,
      scale: 0.25 + Math.random() * 0.35,
      speed: 0.3 + Math.random() * 0.4,
      yOffset: (Math.random() - 0.5) * 2.0,
    }));
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.4 + mousePos.x * 0.05;
      clusterRef.current.rotation.x = Math.sin(t * 0.8) * 0.2 + mousePos.y * 0.2;
    }
    if (shardsRef.current) {
      shardsRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        const s = shards[idx];
        const currentAngle = s.angle + t * s.speed;
        mesh.position.x = Math.cos(currentAngle) * s.radius;
        mesh.position.z = Math.sin(currentAngle) * s.radius;
        mesh.position.y = s.yOffset + Math.sin(t * 2 + idx) * 0.3;
        mesh.rotation.x += delta * 0.8;
        mesh.rotation.y += delta * 0.6;
      });
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Refracting Crystal Spire */}
      <group ref={clusterRef}>
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.9}
            roughness={0.1}
            metalness={0.9}
            wireframe={false}
          />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.8, 1]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={0.5}
            wireframe={true}
          />
        </mesh>
      </group>

      {/* Orbiting Crystal Shards */}
      <group ref={shardsRef}>
        {shards.map((s, idx) => (
          <mesh key={idx} scale={[s.scale, s.scale * 1.6, s.scale]}>
            <octahedronGeometry args={[0.6, 0]} />
            <meshStandardMaterial
              color="#00f3ff"
              emissive="#00f3ff"
              emissiveIntensity={0.8}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const Scene04Worlds: React.FC = () => {
  const { activeWorld, mousePos, scrollProgress } = useExperience();

  // Active world is rendered at z = -75
  if (scrollProgress < 0.28 || scrollProgress > 0.58) return null;

  return (
    <group position={[0, 0, -75]}>
      {activeWorld === 'ai' && <AIWorld mousePos={mousePos} />}
      {activeWorld === 'robotics' && <RoboticsWorld mousePos={mousePos} />}
      {activeWorld === 'space' && <SpaceWorld />}
      {activeWorld === 'cyber' && <CyberWorld mousePos={mousePos} />}
      {activeWorld === 'bio' && <AIWorld mousePos={mousePos} />}
      {activeWorld === 'innovation' && <InnovationWorld mousePos={mousePos} />}
    </group>
  );
};
