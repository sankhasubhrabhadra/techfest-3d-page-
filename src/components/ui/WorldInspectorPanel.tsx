import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { WORLDS_DATA } from '../../data/techfestData';
import type { WorldCategory } from '../../types';
import { soundFx } from '../../audio/soundFx';
import { Cpu, Bot, Rocket, ShieldCheck, Dna, Lightbulb, Play, CheckCircle2, ChevronRight } from 'lucide-react';

export const WorldInspectorPanel: React.FC = () => {
  const { activeWorld, setActiveWorld, currentScene, isEntered } = useExperience();
  const [simulating, setSimulating] = useState(false);
  const [simResult, setSimResult] = useState<string | null>(null);

  // Show panel when in 'worlds' or 'core' scene
  const isVisible = isEntered && (currentScene === 'worlds' || currentScene === 'core');

  if (!isVisible) return null;

  const worldInfo = WORLDS_DATA[activeWorld];
  if (!worldInfo) return null;

  const categories: { id: WorldCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'ai', label: 'AI', icon: <Cpu className="w-4 h-4" /> },
    { id: 'robotics', label: 'ROBOTICS', icon: <Bot className="w-4 h-4" /> },
    { id: 'space', label: 'SPACE', icon: <Rocket className="w-4 h-4" /> },
    { id: 'cyber', label: 'CYBER', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'bio', label: 'BIO', icon: <Dna className="w-4 h-4" /> },
    { id: 'innovation', label: 'INNOVATION', icon: <Lightbulb className="w-4 h-4" /> },
  ];

  const runSimulation = () => {
    soundFx.playClick();
    setSimulating(true);
    setSimResult(null);

    setTimeout(() => {
      soundFx.playSectorSwitch();
      setSimulating(false);
      setSimResult(`SIMULATION COMPLETE: Latency 0.04ms | Efficiency 99.8% | Coherence Locked`);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 left-6 right-6 lg:left-auto lg:right-16 lg:bottom-12 z-20 pointer-events-auto max-w-lg w-full">
      <div className="bg-[#060f1e] p-5 rounded-2xl border border-slate-700 shadow-2xl transition-all">
        {/* World Tabs Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-800 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeWorld === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundFx.playClick();
                  setActiveWorld(cat.id);
                  setSimResult(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-black font-bold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800 border border-transparent'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active World Content Header */}
        <div className="mt-4 flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] font-mono tracking-widest uppercase font-bold"
              style={{ color: worldInfo.themeColor }}
            >
              WORLD SECTOR // 0{categories.findIndex((c) => c.id === activeWorld) + 1}
            </span>
            <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              SYNCHRONIZED
            </span>
          </div>

          <h3 className="font-orbitron font-bold text-lg md:text-xl text-slate-100 tracking-wide">
            {worldInfo.name}
          </h3>
          <p className="text-xs text-slate-400 font-mono tracking-wide">
            {worldInfo.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="mt-2.5 text-xs text-slate-300 leading-relaxed font-space font-light">
          {worldInfo.description}
        </p>

        {/* Live Specs & Telemetry Grid */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 bg-[#030914] p-2.5 rounded-xl border border-slate-800">
          {worldInfo.stats.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">
                {stat.label}
              </span>
              <span className="text-xs font-mono font-bold text-cyan-300 mt-0.5">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Breakthroughs List */}
        <div className="mt-3 flex flex-col gap-1.5">
          <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">
            KEY BREAKTHROUGHS
          </span>
          <div className="space-y-1">
            {worldInfo.breakthroughs.map((bt, idx) => (
              <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{bt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Simulation Trigger */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col gap-2">
          <button
            onClick={runSimulation}
            disabled={simulating}
            className="w-full py-2 px-4 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/50 text-cyan-300 text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className={`w-3.5 h-3.5 ${simulating ? 'animate-spin' : ''}`} />
            <span>{simulating ? 'COMPUTING TENSORS...' : `RUN ${activeWorld.toUpperCase()} SIMULATION`}</span>
          </button>

          {simResult && (
            <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 p-2 rounded-lg">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{simResult}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
