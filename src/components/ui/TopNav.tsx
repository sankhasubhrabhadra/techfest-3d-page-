import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import type { SceneId } from '../../types';
import { soundFx } from '../../audio/soundFx';

export const TopNav: React.FC = () => {
  const { currentScene, teleportToScene, isEntered } = useExperience();

  if (!isEntered) return null;

  const navItems: { id: SceneId; label: string }[] = [
    { id: 'core', label: 'CORE' },
    { id: 'worlds', label: 'WORLDS' },
    { id: 'events', label: 'EVENTS' },
    { id: 'timeline', label: 'TIMELINE' },
    { id: 'city', label: 'CITY' },
    { id: 'reveal', label: 'REVEAL' },
  ];

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-30 pointer-events-auto hidden md:flex items-center gap-8">
      {navItems.map((item) => {
        const isActive = currentScene === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              soundFx.playClick();
              teleportToScene(item.id);
            }}
            className="group relative flex flex-col items-center py-1 cursor-pointer bg-transparent border-0 outline-none"
          >
            <span
              className={`text-xs font-mono tracking-[0.2em] uppercase transition-all duration-200 ${
                isActive
                  ? 'text-cyan-300 font-bold drop-shadow-[0_0_8px_rgba(0,243,255,0.7)]'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {item.label}
            </span>

            {/* Clean minimalist active underline indicator (no box/capsule) */}
            <span
              className={`h-[2px] rounded-full transition-all duration-300 mt-1 ${
                isActive
                  ? 'w-full bg-cyan-400 shadow-[0_0_8px_rgba(0,243,255,0.9)]'
                  : 'w-0 bg-transparent group-hover:w-1/2 group-hover:bg-slate-500'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};
