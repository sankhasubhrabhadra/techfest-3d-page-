import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { WORLDS_DATA } from '../../data/techfestData';
import { Volume2, VolumeX, Terminal, Zap, Cpu } from 'lucide-react';
import { soundFx } from '../../audio/soundFx';
import { TechfestLogo } from './TechfestLogo';

export const FuturisticHUD: React.FC = () => {
  const {
    currentScene,
    activeWorld,
    soundMuted,
    toggleSound,
    performanceMode,
    setPerformanceMode,
    setCommandPaletteOpen,
    setPassModalOpen,
    isEntered
  } = useExperience();

  const activeWorldInfo = WORLDS_DATA[activeWorld];

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-5 md:p-6 select-none font-mono">
      {/* Top Bar HUD */}
      <div className="flex items-center justify-between w-full">
        {/* Top Left: Clean Floating Brand (No box container) */}
        <div className="pointer-events-auto cursor-pointer">
          <TechfestLogo size="sm" showSubtitle={false} />
        </div>

        {/* Top Right: Clean Floating Controls */}
        <div className="flex items-center gap-4 pointer-events-auto">
          {/* Command Palette Trigger */}
          <button
            onClick={() => {
              soundFx.playClick();
              setCommandPaletteOpen(true);
            }}
            aria-label="Open Command Interface"
            className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-xs cursor-pointer group py-1"
          >
            <Terminal className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline text-xs font-mono tracking-wider">CMD</span>
            <span className="text-[10px] text-slate-500 font-mono">^K</span>
          </button>

          {/* Performance Mode Switch */}
          <button
            onClick={() => {
              soundFx.playClick();
              const next = performanceMode === 'high' ? 'medium' : performanceMode === 'medium' ? 'low' : 'high';
              setPerformanceMode(next);
            }}
            aria-label="Toggle Performance Mode"
            className="text-slate-400 hover:text-amber-300 transition-colors flex items-center gap-1.5 text-xs cursor-pointer py-1"
            title={`Graphics Mode: ${performanceMode.toUpperCase()}`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline text-[11px] uppercase font-mono">{performanceMode}</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              toggleSound();
            }}
            aria-label="Toggle Sound"
            className={`transition-colors flex items-center gap-1.5 text-xs cursor-pointer py-1 ${
              soundMuted ? 'text-slate-500 hover:text-slate-300' : 'text-cyan-400 hover:text-cyan-300'
            }`}
          >
            {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline text-[11px] font-mono">{soundMuted ? 'MUTE' : 'AUDIO'}</span>
          </button>

          {/* Claim Pass CTA (Clean text button with cyan underline) */}
          <button
            onClick={() => {
              soundFx.playClick();
              setPassModalOpen(true);
            }}
            className="text-xs font-mono font-bold tracking-widest text-cyan-300 hover:text-white uppercase transition-all py-1 border-b-2 border-cyan-400 hover:border-amber-400 cursor-pointer"
          >
            GET PASS
          </button>
        </div>
      </div>

      {/* Center Left Sector Readout (Clean floating text) */}
      {isEntered && (
        <div className="hidden sm:flex flex-col gap-1 max-w-xs self-start my-auto">
          <div className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">
            IIT BOMBAY // CURRENT SECTOR
          </div>
          <div className="font-orbitron font-bold text-sm tracking-wider text-slate-100 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>
              {currentScene === 'worlds'
                ? activeWorldInfo?.name || 'TECHNOLOGY WORLDS'
                : currentScene === 'core'
                ? 'THE TECHFEST CORE'
                : currentScene === 'corridor'
                ? 'WARP CORRIDOR'
                : currentScene === 'events'
                ? 'IIT BOMBAY ARENA'
                : currentScene === 'timeline'
                ? '3D TIME TUNNEL'
                : currentScene === 'city'
                ? 'FUTURE METROPOLIS'
                : currentScene === 'reveal'
                ? 'COSMIC REVEAL'
                : 'QUANTUM FIELD'}
            </span>
          </div>
        </div>
      )}

      {/* Bottom Center Clean Floating Prompt */}
      <div className="flex flex-col items-center justify-center text-center gap-1 pointer-events-none pb-2">
        {isEntered ? (
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>SCROLL TO TRAVEL THROUGH TECHFEST DIMENSIONS</span>
          </div>
        ) : (
          <div className="text-[10px] text-slate-500 tracking-widest uppercase font-mono">
            IIT BOMBAY • ASIA'S LARGEST SCIENCE & TECHNOLOGY FESTIVAL
          </div>
        )}
      </div>
    </div>
  );
};
