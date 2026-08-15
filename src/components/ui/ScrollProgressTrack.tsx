import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { SECTOR_PROGRESS_MAP } from '../../data/techfestData';
import type { SceneId } from '../../types';
import { soundFx } from '../../audio/soundFx';

export const ScrollProgressTrack: React.FC = () => {
  const { currentScene, scrollProgress, teleportToScene, isEntered } = useExperience();

  if (!isEntered) return null;

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-3 select-none pointer-events-auto">
      {/* Track Line */}
      <div className="relative flex flex-col items-center gap-4 py-3 px-2 rounded-full glass-panel border border-slate-800">
        <div className="absolute top-0 bottom-0 w-[2px] bg-slate-800 rounded-full" />
        
        {/* Progress filling bar */}
        <div
          className="absolute top-0 w-[2px] bg-gradient-to-b from-cyan-400 via-pink-500 to-amber-400 rounded-full transition-all duration-150"
          style={{ height: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />

        {SECTOR_PROGRESS_MAP.map((sector) => {
          const isActive = currentScene === sector.id;
          return (
            <button
              key={sector.id}
              onClick={() => {
                soundFx.playClick();
                teleportToScene(sector.id as SceneId);
              }}
              className="group relative flex items-center justify-center cursor-pointer z-10 p-1"
              aria-label={`Jump to ${sector.name}`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'scale-150 bg-cyan-400 shadow-[0_0_12px_rgba(0,243,255,0.9)] ring-2 ring-cyan-300/50'
                    : 'bg-slate-700 hover:bg-slate-400'
                }`}
              />

              {/* Tooltip on hover */}
              <span className="absolute right-7 px-2.5 py-1 rounded bg-black/90 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                {sector.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
