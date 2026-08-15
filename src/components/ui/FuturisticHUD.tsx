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
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 md:p-6 select-none font-mono">
      {/* Top Bar HUD */}
      <div className="flex items-center justify-between w-full">
        {/* Top Left: Official IIT Bombay Techfest Brand */}
        <div className="flex items-center gap-3">
          <div className="bg-[#060f1e] border border-slate-700 px-3 py-1.5 rounded-xl pointer-events-auto shadow-lg">
            <TechfestLogo size="sm" showSubtitle={false} />
          </div>
        </div>

        {/* Top Right: Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Command Palette Trigger */}
          <button
            onClick={() => {
              soundFx.playClick();
              setCommandPaletteOpen(true);
            }}
            aria-label="Open Command Interface"
            className="bg-[#060f1e] border border-slate-700 hover:border-cyan-400 px-2.5 py-1.5 rounded-lg text-slate-300 hover:text-cyan-300 transition-all flex items-center gap-1.5 text-xs cursor-pointer group shadow-md"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline text-[11px]">CMD</span>
            <kbd className="text-[9px] bg-slate-850 px-1.5 py-0.5 rounded text-slate-400 border border-slate-700">
              ^K
            </kbd>
          </button>

          {/* Performance Mode Switch */}
          <button
            onClick={() => {
              soundFx.playClick();
              const next = performanceMode === 'high' ? 'medium' : performanceMode === 'medium' ? 'low' : 'high';
              setPerformanceMode(next);
            }}
            aria-label="Toggle Performance Mode"
            className="bg-[#060f1e] border border-slate-700 hover:border-cyan-400 px-2.5 py-1.5 rounded-lg text-slate-300 hover:text-cyan-300 transition-all flex items-center gap-1.5 text-xs cursor-pointer shadow-md"
            title={`Graphics Mode: ${performanceMode.toUpperCase()}`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline text-[10px] uppercase">{performanceMode}</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              toggleSound();
            }}
            aria-label="Toggle Sound"
            className={`bg-[#060f1e] border px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 text-xs cursor-pointer shadow-md ${
              soundMuted ? 'text-slate-500 border-slate-700 hover:text-slate-300' : 'text-cyan-300 border-cyan-400'
            }`}
          >
            {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
            <span className="hidden sm:inline text-[10px]">{soundMuted ? 'AUDIO OFF' : 'AUDIO ON'}</span>
          </button>

          {/* Claim Pass CTA */}
          <button
            onClick={() => {
              soundFx.playClick();
              setPassModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs tracking-wider transition-all shadow-md cursor-pointer"
          >
            VIP PASS
          </button>
        </div>
      </div>

      {/* Center Left Sector Readout (Visible once entered) */}
      {isEntered && (
        <div className="hidden sm:flex flex-col gap-2 max-w-xs self-start my-auto">
          <div className="bg-[#060f1e] p-3.5 rounded-xl border border-slate-700 shadow-xl">
            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
              <span className="tracking-widest">IIT BOMBAY // SECTOR</span>
              <span className="text-cyan-400 font-bold">DIM-06</span>
            </div>
            <div className="font-orbitron font-bold text-sm tracking-wider text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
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
            </div>
          </div>
        </div>
      )}

      {/* Bottom Center Prompt */}
      <div className="flex flex-col items-center justify-center text-center gap-1 pointer-events-none pb-2">
        {isEntered ? (
          <div className="bg-[#060f1e] px-4 py-1.5 rounded-full flex items-center gap-2 text-xs text-slate-300 shadow-xl border border-slate-700">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="tracking-widest uppercase text-[11px]">SCROLL TO TRAVEL THROUGH TECHFEST DIMENSIONS</span>
          </div>
        ) : (
          <div className="text-[10px] text-slate-400 tracking-widest uppercase font-mono bg-[#060f1e]/90 px-3 py-1 rounded-md border border-slate-800">
            IIT BOMBAY • ASIA'S LARGEST SCIENCE & TECHNOLOGY FESTIVAL
          </div>
        )}
      </div>
    </div>
  );
};
