import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';
import { soundFx } from '../../../audio/soundFx';

// WORLD 01: AI NEURAL NETWORK
const AIWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pulsesRef = useRef<THREE.Points>(null);
  const nodeCount = 42;

  const [positions, linePositions, pulsePositions] = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const nodes: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 7.0,
        (Math.random() - 0.5) * 5.5,
        (Math.random() - 0.5) * 5.5
      );
      nodes.push(v);
      pos[i * 3] = v.x;
      pos[i * 3 + 1] = v.y;
      pos[i * 3 + 2] = v.z;
    }

    const lines: number[] = [];
    const pulses: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.8) {
          lines.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lines.push(nodes[j].x, nodes[j].y, nodes[j].z);

          // Data packet mid-point
          const mid = nodes[i].clone().lerp(nodes[j], 0.5);
          pulses.push(mid.x, mid.y, mid.z);
        }
      }
    }

    return [pos, new Float32Array(lines), new Float32Array(pulses)];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.25 + mousePos.x * 0.05;
      pointsRef.current.rotation.x = mousePos.y * 0.3;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y += delta * 0.25 + mousePos.x * 0.05;
      linesRef.current.rotation.x = mousePos.y * 0.3;
    }
    if (pulsesRef.current) {
      pulsesRef.current.rotation.y += delta * 0.25 + mousePos.x * 0.05;
      pulsesRef.current.rotation.x = mousePos.y * 0.3;
      const s = 1.0 + Math.sin(t * 5.0) * 0.3;
      pulsesRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Neuron Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.25}
          color="#00f3ff"
          transparent={true}
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Synaptic Axons */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00f3ff"
          transparent={true}
          opacity={0.45}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Pulsing Synapse Impulses */}
      <points ref={pulsesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#f59e0b"
          transparent={true}
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

// WORLD 02: ROBOTICS KINETIC MECHA & ROBOWARS
const RoboticsWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const armBaseRef = useRef<THREE.Group>(null);
  const armMidRef = useRef<THREE.Group>(null);
  const armEndRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const bladeRef = useRef<THREE.Mesh>(null);
  const laserRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const speed = hovered ? 3.0 : 1.2;

    if (armBaseRef.current) {
      armBaseRef.current.rotation.y += delta * 0.7 * speed + mousePos.x * 0.15;
    }
    if (armMidRef.current) {
      armMidRef.current.rotation.x = Math.sin(t * 1.8 * speed) * 0.45 + mousePos.y * 0.2;
    }
    if (armEndRef.current) {
      armEndRef.current.rotation.z = Math.cos(t * 2.2 * speed) * 0.6;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 1.2;
      ringRef.current.rotation.y += delta * 0.6;
    }
    if (bladeRef.current) {
      bladeRef.current.rotation.z += delta * 15.0; // High speed saw rotation
    }
    if (laserRef.current) {
      const pulse = 0.8 + Math.sin(t * 8) * 0.3;
      laserRef.current.scale.set(pulse, 1, pulse);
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
      {/* Targeting Laser Beam */}
      <mesh ref={laserRef} position={[0, 1.2, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.015, 0.015, 8, 8]} />
        <meshStandardMaterial
          color="#ff0055"
          emissive="#ff0055"
          emissiveIntensity={2.5}
          transparent={true}
          opacity={0.8}
        />
      </mesh>

      <group ref={armBaseRef}>
        {/* Heavy Robotic Base Pillar */}
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[1.1, 1.5, 0.7, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* Lower Arm */}
        <group ref={armMidRef} position={[0, -1.0, 0]}>
          <mesh position={[0, 1.0, 0]}>
            <boxGeometry args={[0.45, 2.0, 0.45]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.85} />
          </mesh>

          {/* Elbow Joint */}
          <mesh position={[0, 2.0, 0]}>
            <sphereGeometry args={[0.55, 16, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.95} />
          </mesh>

          {/* Upper Arm & Combat End Effector */}
          <group ref={armEndRef} position={[0, 2.0, 0]}>
            <mesh position={[0, 1.0, 0]}>
              <boxGeometry args={[0.35, 1.8, 0.35]} />
              <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.85} />
            </mesh>

            {/* High-speed Kinetic Combat Blade */}
            <mesh ref={bladeRef} position={[0, 2.0, 0]}>
              <cylinderGeometry args={[0.8, 0.8, 0.05, 8]} />
              <meshStandardMaterial
                color="#00f3ff"
                emissive="#00f3ff"
                emissiveIntensity={hovered ? 2.2 : 1.2}
                metalness={0.95}
                wireframe={true}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Orbiting Arena Combat Ring */}
      <mesh ref={ringRef} position={[0, 0.5, 0]}>
        <torusGeometry args={[3.2, 0.04, 16, 48]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={hovered ? 1.8 : 0.9}
        />
      </mesh>
    </group>
  );
};

// WORLD 03: SPACE PLANETARY & ISRO ORBITAL
const SpaceWorld: React.FC = () => {
  const sunRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const planet1Ref = useRef<THREE.Group>(null);
  const planet2Ref = useRef<THREE.Group>(null);
  const planet3Ref = useRef<THREE.Group>(null);
  const saturnRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.3;
      const pulse = 1.0 + Math.sin(t * 2.5) * 0.05;
      sunRef.current.scale.set(pulse, pulse, pulse);
    }
    if (coronaRef.current) {
      coronaRef.current.rotation.z -= delta * 0.4;
      const s = 1.0 + Math.cos(t * 3.0) * 0.08;
      coronaRef.current.scale.set(s, s, s);
    }
    if (planet1Ref.current) planet1Ref.current.rotation.y += delta * 1.2;
    if (planet2Ref.current) planet2Ref.current.rotation.y += delta * 0.65;
    if (planet3Ref.current) planet3Ref.current.rotation.y += delta * 0.4;
    if (saturnRingRef.current) saturnRingRef.current.rotation.z += delta * 0.8;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Star / Plasma Sun */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={2.2}
          roughness={0.05}
        />
      </mesh>

      {/* Sun Volumetric Corona Ring */}
      <mesh ref={coronaRef}>
        <ringGeometry args={[1.35, 1.8, 32]} />
        <meshStandardMaterial
          color="#c084fc"
          emissive="#c084fc"
          emissiveIntensity={1.5}
          transparent={true}
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Planet 1 - Inner Cyan ISRO Probe */}
      <group ref={planet1Ref}>
        <mesh position={[2.5, 0, 0]}>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial color="#00f3ff" roughness={0.3} metalness={0.8} />
        </mesh>
      </group>

      {/* Planet 2 - Ringed Gas Giant */}
      <group ref={planet2Ref}>
        <group position={[4.0, 0.4, 0]}>
          <mesh>
            <sphereGeometry args={[0.6, 24, 24]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh ref={saturnRingRef} rotation={[Math.PI / 3, 0, 0]}>
            <ringGeometry args={[0.8, 1.3, 32]} />
            <meshStandardMaterial
              color="#f59e0b"
              emissive="#f59e0b"
              emissiveIntensity={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </group>

      {/* Planet 3 - Outer Crimson Planet */}
      <group ref={planet3Ref}>
        <mesh position={[5.4, -0.3, 0]}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial color="#ff0055" roughness={0.5} metalness={0.7} />
        </mesh>
      </group>

      {/* Orbital Guides */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.48, 2.52, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.98, 4.02, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.38, 5.42, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

// WORLD 04: CYBERSECURITY HOLOGRAPHIC SHIELD & CIPHER
const CyberWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const shieldRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const streamRef = useRef<THREE.Points>(null);

  const streamCount = 500;
  const [streamPos, streamSpeeds] = useMemo(() => {
    const pos = new Float32Array(streamCount * 3);
    const spd = new Float32Array(streamCount);
    for (let i = 0; i < streamCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
      spd[i] = 2.5 + Math.random() * 5.0;
    }
    return [pos, spd];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shieldRef.current) {
      shieldRef.current.rotation.y = mousePos.x * 0.5;
      shieldRef.current.rotation.x = -mousePos.y * 0.4;
      const pulse = 1.0 + Math.sin(t * 3.5) * 0.06;
      shieldRef.current.scale.set(pulse, pulse, pulse);
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 1.0;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 1.3;

    if (streamRef.current) {
      const posAttr = streamRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < streamCount; i++) {
        const idx = i * 3;
        arr[idx + 1] -= streamSpeeds[i] * delta;
        if (arr[idx + 1] < -3.5) arr[idx + 1] = 3.5;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Hex Shield / Geometric Lock */}
      <mesh ref={shieldRef}>
        <cylinderGeometry args={[1.8, 1.8, 0.25, 6]} />
        <meshStandardMaterial
          color="#ff0055"
          emissive="#ff0055"
          emissiveIntensity={1.5}
          roughness={0.1}
          metalness={0.95}
          wireframe={true}
        />
      </mesh>

      {/* Encrypted Inner Core */}
      <mesh>
        <dodecahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ff0055"
          emissiveIntensity={1.8}
          roughness={0.1}
        />
      </mesh>

      {/* Outer Cipher Lock Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.7, 0.045, 8, 36]} />
        <meshStandardMaterial color="#ff0055" emissive="#ff0055" emissiveIntensity={1.0} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.4, 0.035, 8, 48]} />
        <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={0.9} />
      </mesh>

      {/* Matrix Data Stream Rain */}
      <points ref={streamRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[streamPos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.09}
          color="#ff0055"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

// WORLD 05: SYNTHETIC BIOTECH & BIONICS (Double Helix)
const BioWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const groupRef = useRef<THREE.Group>(null);
  const pairCount = 20;

  const [pairs] = useMemo(() => {
    return Array.from({ length: pairCount }, (_, i) => {
      const t = (i / pairCount) * Math.PI * 4;
      const y = (i - pairCount / 2) * 0.3;
      const radius = 1.3;
      return {
        x1: Math.cos(t) * radius,
        z1: Math.sin(t) * radius,
        x2: Math.cos(t + Math.PI) * radius,
        z2: Math.sin(t + Math.PI) * radius,
        y,
      };
    });
  }, [pairCount]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.8 + mousePos.x * 0.1;
      groupRef.current.rotation.x = mousePos.y * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {pairs.map((p, idx) => (
        <group key={idx}>
          {/* Strand 1 Node */}
          <mesh position={[p.x1, p.y, p.z1]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.5} />
          </mesh>
          {/* Strand 2 Node */}
          <mesh position={[p.x2, p.y, p.z2]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={1.5} />
          </mesh>
          {/* Base Pair Bridge */}
          <mesh position={[(p.x1 + p.x2) / 2, p.y, (p.z1 + p.z2) / 2]}>
            <boxGeometry args={[1.8, 0.04, 0.04]} />
            <meshStandardMaterial color="#ffffff" emissive="#10b981" emissiveIntensity={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// WORLD 06: INNOVATION QUANTUM LATTICE
const InnovationWorld: React.FC<{ mousePos: { x: number; y: number } }> = ({ mousePos }) => {
  const clusterRef = useRef<THREE.Group>(null);
  const shardsRef = useRef<THREE.Group>(null);

  const shards = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      angle: (i / 16) * Math.PI * 2,
      radius: 2.3 + (i % 3) * 0.6,
      scale: 0.28 + Math.random() * 0.35,
      speed: 0.35 + Math.random() * 0.45,
      yOffset: (Math.random() - 0.5) * 2.2,
    }));
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.5 + mousePos.x * 0.05;
      clusterRef.current.rotation.x = Math.sin(t * 0.8) * 0.25 + mousePos.y * 0.2;
    }
    if (shardsRef.current) {
      shardsRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        const s = shards[idx];
        const currentAngle = s.angle + t * s.speed;
        mesh.position.x = Math.cos(currentAngle) * s.radius;
        mesh.position.z = Math.sin(currentAngle) * s.radius;
        mesh.position.y = s.yOffset + Math.sin(t * 2 + idx) * 0.35;
        mesh.rotation.x += delta * 1.0;
        mesh.rotation.y += delta * 0.8;
      });
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Refracting Crystal Spire */}
      <group ref={clusterRef}>
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[1.6, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.2}
            roughness={0.08}
            metalness={0.95}
          />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[2.0, 1]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.8}
            wireframe={true}
          />
        </mesh>
      </group>

      {/* Orbiting Crystal Shards */}
      <group ref={shardsRef}>
        {shards.map((s, idx) => (
          <mesh key={idx} scale={[s.scale, s.scale * 1.8, s.scale]}>
            <octahedronGeometry args={[0.6, 0]} />
            <meshStandardMaterial
              color="#00f3ff"
              emissive="#00f3ff"
              emissiveIntensity={1.0}
              roughness={0.15}
              metalness={0.85}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const Scene04Worlds: React.FC = () => {
  const { activeWorld, mousePos, scrollProgress } = useExperience();

  if (scrollProgress < 0.28 || scrollProgress > 0.58) return null;

  return (
    <group position={[0, 0, -75]}>
      {activeWorld === 'ai' && <AIWorld mousePos={mousePos} />}
      {activeWorld === 'robotics' && <RoboticsWorld mousePos={mousePos} />}
      {activeWorld === 'space' && <SpaceWorld />}
      {activeWorld === 'cyber' && <CyberWorld mousePos={mousePos} />}
      {activeWorld === 'bio' && <BioWorld mousePos={mousePos} />}
      {activeWorld === 'innovation' && <InnovationWorld mousePos={mousePos} />}
    </group>
  );
};
