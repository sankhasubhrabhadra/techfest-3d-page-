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
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto hidden md:flex items-center gap-1.5 p-1 rounded-full glass-panel border border-cyan-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
      {navItems.map((item) => {
        const isActive = currentScene === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              soundFx.playClick();
              teleportToScene(item.id);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
              isActive
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 shadow-[0_0_15px_rgba(0,243,255,0.4)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
};
