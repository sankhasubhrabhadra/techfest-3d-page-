import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';
import { EVENTS_DATA } from '../../../data/techfestData';
import type { EventItem } from '../../../types';
import { soundFx } from '../../../audio/soundFx';

interface EventPodiumProps {
  event: EventItem;
  position: [number, number, number];
  isSelected: boolean;
  onSelect: (item: EventItem) => void;
}

const EventPodium: React.FC<EventPodiumProps> = ({ event, position, isSelected, onSelect }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.8;
      meshRef.current.rotation.x = Math.sin(t * 1.5) * 0.2;
      const targetScale = hovered || isSelected ? 1.3 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.2;
    }
  });

  return (
    <group position={position}>
      {/* Base Technological Pedestal */}
      <mesh position={[0, -1.8, 0]}>
        <cylinderGeometry args={[1.2, 1.6, 0.4, 6]} />
        <meshStandardMaterial
          color="#0f172a"
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>

      {/* Floating Holographic Crystal Core */}
      <mesh
        ref={meshRef}
        position={[0, 0, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          soundFx.playHover();
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(event);
          soundFx.playClick();
        }}
      >
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color={event.accentColor}
          emissive={event.accentColor}
          emissiveIntensity={hovered || isSelected ? 1.8 : 0.8}
          roughness={0.2}
          metalness={0.9}
        />

        {/* Orbiting Halo Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[1.2, 0.03, 8, 32]} />
          <meshStandardMaterial
            color={event.accentColor}
            emissive={event.accentColor}
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Interactive 3D HTML Label */}
        <Html distanceFactor={15} position={[0, 1.4, 0]} center>
          <button
            onClick={() => onSelect(event)}
            className={`px-3 py-1.5 rounded text-xs font-mono tracking-wider transition-all duration-300 pointer-events-auto cursor-pointer border flex flex-col items-center gap-0.5 ${
              hovered || isSelected
                ? 'bg-black/90 text-amber-300 border-amber-400 shadow-[0_0_20px_rgba(255,170,0,0.7)] scale-110'
                : 'bg-black/60 text-slate-300 border-slate-700 hover:border-amber-500/60'
            }`}
          >
            <span className="font-bold text-[11px] uppercase tracking-widest">{event.category}</span>
            <span className="text-[9px] text-slate-400 font-sans">{event.title}</span>
          </button>
        </Html>
      </mesh>
    </group>
  );
};

export const Scene05Events: React.FC = () => {
  const { selectedEvent, setSelectedEvent, scrollProgress } = useExperience();

  // Positions arranged in an expansive semi-circular 3D arc
  const arcPositions: [number, number, number][] = [
    [-6.5, 0.5, 2],    // HACKATHONS
    [-3.2, 0.8, -1.5],  // COMPETITIONS
    [0, 1.2, -3.5],     // WORKSHOPS
    [3.2, 0.8, -1.5],   // EXHIBITIONS
    [6.5, 0.5, 2],     // TALKS
  ];

  if (scrollProgress < 0.42 || scrollProgress > 0.70) return null;

  return (
    <group position={[0, 0, -125]}>
      {EVENTS_DATA.map((event: EventItem, idx: number) => (
        <EventPodium
          key={event.id}
          event={event}
          position={arcPositions[idx] || [0, 0, 0]}
          isSelected={selectedEvent?.id === event.id}
          onSelect={(item: EventItem) => setSelectedEvent(item)}
        />
      ))}
    </group>
  );
};
