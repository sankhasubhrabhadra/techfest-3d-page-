import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperience } from '../../context/ExperienceContext';

export const CameraController: React.FC = () => {
  const { scrollProgress, mousePos, isEntered, performanceMode } = useExperience();
  const { camera } = useThree();

  const currentCamPos = useRef(new THREE.Vector3(0, 0, 18));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetCamPos = useRef(new THREE.Vector3(0, 0, 18));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    // Parallax strength tailored for ultra-smooth responsiveness
    const pMultiplier = performanceMode === 'low' ? 0.2 : 0.8;
    const mx = mousePos.x * 1.2 * pMultiplier;
    const my = mousePos.y * 0.9 * pMultiplier;

    const p = scrollProgress;

    if (!isEntered) {
      // Scene 01: Entry Monolith Orbit
      targetCamPos.current.set(mx * 1.0, my * 0.6, 16);
      targetLookAt.current.set(0, 0, 0);
    } else if (p <= 0.20) {
      // Scene 02: Core Reactor (p: 0.08 to 0.20)
      const subT = (p - 0.08) / 0.12;
      const radius = THREE.MathUtils.lerp(12, 7.8, Math.min(1, Math.max(0, subT)));
      const angle = subT * Math.PI * 0.5;
      targetCamPos.current.set(
        Math.sin(angle) * radius + mx * 0.7,
        1.2 + my * 0.5,
        Math.cos(angle) * radius
      );
      targetLookAt.current.set(0, 0, 0);
    } else if (p <= 0.34) {
      // Scene 03: Entering the Core & Cyber Corridor (p: 0.20 to 0.34)
      const subT = (p - 0.20) / 0.14;
      const zPos = THREE.MathUtils.lerp(2, -45, subT);
      targetCamPos.current.set(mx * 0.4, my * 0.3, zPos);
      targetLookAt.current.set(0, 0, zPos - 20);
    } else if (p <= 0.48) {
      // Scene 04: 5 Technology Worlds (p: 0.34 to 0.48)
      const subT = (p - 0.34) / 0.14;
      const zPos = THREE.MathUtils.lerp(-55, -85, subT);
      const xOffset = Math.sin(subT * Math.PI * 2) * 2.2;
      targetCamPos.current.set(xOffset + mx * 0.6, 1.4 + my * 0.5, zPos);
      targetLookAt.current.set(0, 0.4, zPos - 15);
    } else if (p <= 0.62) {
      // Scene 05: 3D Event Explorer (p: 0.48 to 0.62)
      const subT = (p - 0.48) / 0.14;
      const zPos = THREE.MathUtils.lerp(-95, -135, subT);
      targetCamPos.current.set(mx * 0.8, 3.0 + my * 0.6, zPos);
      targetLookAt.current.set(0, 0.6, zPos - 18);
    } else if (p <= 0.74) {
      // Scene 06: 3D Timeline Tunnel (p: 0.62 to 0.74)
      const subT = (p - 0.62) / 0.12;
      const zPos = THREE.MathUtils.lerp(-145, -215, subT);
      targetCamPos.current.set(mx * 0.5, 0.5 + my * 0.4, zPos);
      targetLookAt.current.set(0, 0, zPos - 25);
    } else if (p <= 0.84) {
      // Scene 07: Interactive Particle Field (p: 0.74 to 0.84)
      const subT = (p - 0.74) / 0.10;
      const zPos = THREE.MathUtils.lerp(-225, -275, subT);
      targetCamPos.current.set(mx * 1.0, 1.8 + my * 0.8, zPos);
      targetLookAt.current.set(0, 0, zPos - 20);
    } else if (p <= 0.94) {
      // Scene 08: Future City Flythrough (p: 0.84 to 0.94)
      const subT = (p - 0.84) / 0.10;
      const zPos = THREE.MathUtils.lerp(-285, -395, subT);
      const yPos = THREE.MathUtils.lerp(5.5, 2.8, subT);
      targetCamPos.current.set(mx * 1.2, yPos + my * 0.6, zPos);
      targetLookAt.current.set(0, 0, zPos - 35);
    } else {
      // Scene 09: Final Reveal - Pullout to Grand Techfest Universe (p: 0.94 to 1.0)
      const subT = (p - 0.94) / 0.06;
      const zPos = THREE.MathUtils.lerp(-410, -480, subT);
      const yPos = THREE.MathUtils.lerp(3.5, 8.5, subT);
      targetCamPos.current.set(mx * 1.2, yPos + my * 0.8, zPos);
      targetLookAt.current.set(0, 1.8, zPos - 30);
    }

    // Ultra-smooth lerping with delta damping
    const lerpFactor = Math.min(1, delta * 3.8);
    currentCamPos.current.lerp(targetCamPos.current, lerpFactor);
    currentLookAt.current.lerp(targetLookAt.current, lerpFactor);

    camera.position.copy(currentCamPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};
