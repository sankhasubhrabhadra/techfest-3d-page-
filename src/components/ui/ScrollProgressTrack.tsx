import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { SECTOR_PROGRESS_MAP } from '../../data/techfestData';
import type { SceneId } from '../../types';
import { soundFx } from '../../audio/soundFx';

export const ScrollProgressTrack: React.FC = () => {
  const { currentScene, scrollProgress, teleportToScene, isEntered } = useExperience();

  if (!isEntered) return null;

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center select-none pointer-events-auto">
      {/* Minimalist Floating Track Line (No Box Backing) */}
      <div className="relative flex flex-col items-center gap-5 py-2">
        <div className="absolute top-0 bottom-0 w-[1.5px] bg-slate-800" />
        
        {/* Progress filling line */}
        <div
          className="absolute top-0 w-[1.5px] bg-gradient-to-b from-cyan-400 to-amber-400 transition-all duration-150"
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
              className="group relative flex items-center justify-center cursor-pointer z-10 p-1 bg-transparent border-0"
              aria-label={`Jump to ${sector.name}`}
            >
              <span
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'scale-150 bg-cyan-400 shadow-[0_0_8px_rgba(0,243,255,1)]'
                    : 'bg-slate-700 hover:bg-slate-400'
                }`}
              />

              {/* Tooltip on hover */}
              <span className="absolute right-6 px-2 py-0.5 rounded bg-[#030914] text-cyan-300 text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-800">
                {sector.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
