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
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto hidden md:flex items-center gap-1.5 p-1 rounded-full bg-[#060f1e] border border-slate-700 shadow-xl">
      {navItems.map((item) => {
        const isActive = currentScene === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              soundFx.playClick();
              teleportToScene(item.id);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-cyan-500 text-black font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800 border border-transparent'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
};
