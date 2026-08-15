import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type { SceneId, WorldCategory, EventItem, PerformanceMode } from '../types';
import { soundFx } from '../audio/soundFx';
import { SECTOR_PROGRESS_MAP } from '../data/techfestData';

interface ExperienceContextType {
  currentScene: SceneId;
  scrollProgress: number;
  targetScrollProgress: number;
  setTargetScrollProgress: (progress: number) => void;
  activeWorld: WorldCategory;
  setActiveWorld: (world: WorldCategory) => void;
  selectedEvent: EventItem | null;
  setSelectedEvent: (event: EventItem | null) => void;
  isEntered: boolean;
  enterExperience: () => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  soundMuted: boolean;
  toggleSound: () => void;
  performanceMode: PerformanceMode;
  setPerformanceMode: (mode: PerformanceMode) => void;
  passModalOpen: boolean;
  setPassModalOpen: (open: boolean) => void;
  mousePos: { x: number; y: number };
  teleportToScene: (sceneId: SceneId) => void;
}

const ExperienceContext = createContext<ExperienceContextType | undefined>(undefined);

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEntered, setIsEntered] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [targetScrollProgress, setTargetScrollProgressState] = useState<number>(0);
  const [currentScene, setCurrentScene] = useState<SceneId>('entry');
  const [activeWorld, setActiveWorld] = useState<WorldCategory>('ai');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(true);
  const [performanceMode, setPerformanceMode] = useState<PerformanceMode>('high');
  const [passModalOpen, setPassModalOpen] = useState<boolean>(false);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const scrollProgressRef = useRef(0);
  const targetScrollRef = useRef(0);

  // Mouse Parallax tracking with gentle damping
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Performance auto-detection
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    const isSlow = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    if (isMobile || isSlow) {
      setPerformanceMode('medium');
    }
  }, []);

  // Ultra-smooth scroll lerp loop
  useEffect(() => {
    let animId: number;

    const tick = () => {
      // Smooth exponential interpolation for scroll (faster response, buttery decay)
      const diff = targetScrollRef.current - scrollProgressRef.current;
      if (Math.abs(diff) > 0.00005) {
        scrollProgressRef.current += diff * 0.095;
        setScrollProgress(scrollProgressRef.current);
      }

      // Determine current scene from scrollProgress
      const p = scrollProgressRef.current;
      let scene: SceneId = 'entry';
      if (!isEntered) {
        scene = 'entry';
      } else if (p < 0.20) {
        scene = 'core';
      } else if (p < 0.34) {
        scene = 'corridor';
      } else if (p < 0.48) {
        scene = 'worlds';
      } else if (p < 0.62) {
        scene = 'events';
      } else if (p < 0.74) {
        scene = 'timeline';
      } else if (p < 0.84) {
        scene = 'particles';
      } else if (p < 0.94) {
        scene = 'city';
      } else {
        scene = 'reveal';
      }
      setCurrentScene(scene);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isEntered]);

  // Refined wheel listener with momentum dampening
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!isEntered) return;
      if (commandPaletteOpen || passModalOpen || selectedEvent) return;

      const delta = e.deltaY * 0.00055;
      const next = Math.max(0.08, Math.min(1.0, targetScrollRef.current + delta));
      targetScrollRef.current = next;
      setTargetScrollProgressState(next);
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isEntered, commandPaletteOpen, passModalOpen, selectedEvent]);

  // Touch swipe support for mobile
  useEffect(() => {
    let startY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (!isEntered || commandPaletteOpen || passModalOpen || selectedEvent) return;
      const currentY = e.touches[0].clientY;
      const diffY = (startY - currentY) * 0.0018;
      startY = currentY;
      const next = Math.max(0.08, Math.min(1.0, targetScrollRef.current + diffY));
      targetScrollRef.current = next;
      setTargetScrollProgressState(next);
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isEntered, commandPaletteOpen, passModalOpen, selectedEvent]);

  // Keybindings (Ctrl+K, Space, M, P, Arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundFx.playClick();
        setCommandPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        setSelectedEvent(null);
        setPassModalOpen(false);
      } else if (e.key.toLowerCase() === 'm' && !commandPaletteOpen) {
        const nextMute = soundFx.toggleMute();
        setSoundMuted(nextMute);
      } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (isEntered && !commandPaletteOpen && !selectedEvent) {
          const next = Math.min(1.0, targetScrollRef.current + 0.08);
          targetScrollRef.current = next;
          setTargetScrollProgressState(next);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (isEntered && !commandPaletteOpen && !selectedEvent) {
          const next = Math.max(0.08, targetScrollRef.current - 0.08);
          targetScrollRef.current = next;
          setTargetScrollProgressState(next);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEntered, commandPaletteOpen, selectedEvent]);

  const setTargetScrollProgress = useCallback((progress: number) => {
    const clamped = Math.max(0.0, Math.min(1.0, progress));
    targetScrollRef.current = clamped;
    setTargetScrollProgressState(clamped);
  }, []);

  const teleportToScene = useCallback((sceneId: SceneId) => {
    soundFx.playWarp();
    if (!isEntered) {
      setIsEntered(true);
    }
    const match = SECTOR_PROGRESS_MAP.find((s) => s.id === sceneId);
    if (match) {
      setTargetScrollProgress(match.scroll);
    }
  }, [isEntered, setTargetScrollProgress]);

  const enterExperience = useCallback(() => {
    soundFx.playWarp();
    setIsEntered(true);
    setTargetScrollProgress(0.12);
  }, [setTargetScrollProgress]);

  const toggleSound = useCallback(() => {
    const nextMute = soundFx.toggleMute();
    setSoundMuted(nextMute);
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        currentScene,
        scrollProgress,
        targetScrollProgress,
        setTargetScrollProgress,
        activeWorld,
        setActiveWorld,
        selectedEvent,
        setSelectedEvent,
        isEntered,
        enterExperience,
        commandPaletteOpen,
        setCommandPaletteOpen,
        soundMuted,
        toggleSound,
        performanceMode,
        setPerformanceMode,
        passModalOpen,
        setPassModalOpen,
        mousePos,
        teleportToScene,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = () => {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error('useExperience must be used within an ExperienceProvider');
  }
  return context;
};
