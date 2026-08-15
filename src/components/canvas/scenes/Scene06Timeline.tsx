import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useExperience } from '../../../context/ExperienceContext';
import { TIMELINE_DATA } from '../../../data/techfestData';
import type { TimelineMilestone } from '../../../types';

export const Scene06Timeline: React.FC = () => {
  const { scrollProgress } = useExperience();
  const groupRef = useRef<THREE.Group>(null);
  const ring2026Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (ring2026Ref.current) {
      ring2026Ref.current.rotation.z += delta * 1.0;
      const pulse = 1.0 + Math.sin(state.clock.elapsedTime * 3) * 0.08;
      ring2026Ref.current.scale.set(pulse, pulse, pulse);
    }
  });

  if (scrollProgress < 0.58 || scrollProgress > 0.82) return null;

  // Spacing along z-axis
  const milestoneSpacing = 11;
  const startZ = -165;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {TIMELINE_DATA.map((milestone: TimelineMilestone, idx: number) => {
        const zPos = startZ - idx * milestoneSpacing;
        const is2026 = milestone.highlight;
        const xOffset = (idx % 2 === 0 ? -1 : 1) * 1.8;

        return (
          <group key={milestone.year} position={[xOffset, 0, zPos]}>
            {/* Year Portal Ring */}
            <mesh position={[0, 0, 0]}>
              <torusGeometry args={[is2026 ? 3.5 : 2.5, is2026 ? 0.08 : 0.03, 16, 64]} />
              <meshStandardMaterial
                color={milestone.color}
                emissive={milestone.color}
                emissiveIntensity={is2026 ? 2.0 : 0.8}
                roughness={0.2}
                metalness={0.9}
              />
            </mesh>

            {/* Special glowing halo for 2026 */}
            {is2026 && (
              <mesh ref={ring2026Ref}>
                <torusGeometry args={[4.2, 0.04, 16, 64]} />
                <meshStandardMaterial
                  color="#ffd700"
                  emissive="#ffd700"
                  emissiveIntensity={2.5}
                />
              </mesh>
            )}

            {/* 3D HTML Giant Typography and Details */}
            <Html distanceFactor={14} position={[0, 0, 0]} center>
              <div className="flex flex-col items-center text-center select-none pointer-events-none w-72">
                <div
                  className={`font-orbitron font-black tracking-tighter ${
                    is2026
                      ? 'text-5xl md:text-6xl text-amber-300 drop-shadow-[0_0_25px_rgba(255,215,0,0.8)]'
                      : 'text-4xl text-slate-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]'
                  }`}
                >
                  {milestone.year}
                </div>
                <div
                  className={`text-xs font-mono font-bold tracking-widest mt-2 uppercase ${
                    is2026 ? 'text-amber-400' : 'text-cyan-400'
                  }`}
                >
                  {milestone.title}
                </div>
                <div className="text-[11px] text-slate-300 mt-1 font-sans leading-relaxed bg-black/60 backdrop-blur-md p-2 rounded-lg border border-slate-700/50">
                  {milestone.description}
                </div>
                <div className="text-[9px] font-mono text-slate-400 mt-1.5 tracking-wider">
                  {milestone.metrics}
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
