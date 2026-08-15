import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { soundFx } from '../../audio/soundFx';

export const EntryOverlay: React.FC = () => {
  const { isEntered, enterExperience, setCommandPaletteOpen } = useExperience();
  const [initProgress, setInitProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    if (isEntered) return;
    const interval = setInterval(() => {
      setInitProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [isEntered]);

  if (isEntered) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-6 text-center pointer-events-none">
      {/* Dark Radial Contrast Mask - Ensures text is 100% crisp and readable over 3D space */}
      <div className="absolute inset-0 bg-radial from-[#030914]/90 via-[#030914]/60 to-transparent pointer-events-none" />

      <div className="max-w-2xl w-full flex flex-col items-center gap-5 relative z-10">
        {/* Top Tagline */}
        <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-lg text-[11px] font-mono tracking-widest text-amber-400">
          <span>IIT BOMBAY PRESENTS</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-300">28TH EDITION</span>
        </div>

        {/* Main Headline - Bold, Sharp & Clean */}
        <div className="flex flex-col items-center gap-1.5 my-1">
          <h1 className="font-orbitron font-black text-6xl sm:text-7xl md:text-8xl tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            TECHFEST
          </h1>

          <div className="font-syne font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-[0.2em] text-cyan-400 uppercase">
            THE NEXT DIMENSION
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 mt-2">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span className="tracking-wider">POWAI, MUMBAI // ASIA'S LARGEST TECH FESTIVAL</span>
          </div>
        </div>

        {/* Concise Description */}
        <p className="text-sm sm:text-base text-slate-300 font-space font-normal max-w-lg leading-relaxed bg-black/40 px-4 py-2 rounded-xl border border-slate-800/80 backdrop-blur-sm">
          An interactive 3D digital universe featuring International Robowars, Neural AI, Deep Space, and Quantum Innovation.
        </p>

        {/* Action Button & Loader */}
        <div className="mt-3 flex flex-col items-center gap-3">
          {!isReady ? (
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 tracking-widest animate-pulse">
                INITIALIZING UNIVERSE... {initProgress}%
              </span>
              <div className="w-44 h-1 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-200"
                  style={{ width: `${initProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  soundFx.playWarp();
                  enterExperience();
                }}
                className="pointer-events-auto cursor-pointer px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-cyan-400 text-black font-orbitron font-black tracking-widest text-xs uppercase shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:shadow-[0_0_35px_rgba(0,243,255,0.8)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5"
              >
                <span>ENTER THE FUTURE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setCommandPaletteOpen(true);
                }}
                className="pointer-events-auto cursor-pointer px-4 py-3.5 rounded-xl bg-slate-900/90 text-slate-300 hover:text-white border border-slate-700 hover:border-cyan-400 font-mono text-xs tracking-wider transition-all flex items-center gap-2 shadow-md"
              >
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>QUICK WARP</span>
              </button>
            </div>
          )}
        </div>

        {/* Simple Footnote */}
        <div className="mt-3 text-[11px] font-mono text-slate-500 tracking-widest uppercase">
          DECEMBER 27–29, 2026 • IIT BOMBAY CAMPUS
        </div>
      </div>
    </div>
  );
};
