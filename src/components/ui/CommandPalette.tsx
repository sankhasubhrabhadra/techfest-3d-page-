import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { soundFx } from '../../audio/soundFx';
import {
  Terminal,
  X,
  Compass,
  Cpu,
  Bot,
  Rocket,
  Shield,
  Dna,
  Lightbulb,
  Calendar,
  Clock,
  Building2,
  Sparkles,
  Ticket,
  Volume2
} from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    teleportToScene,
    setActiveWorld,
    setPassModalOpen,
    toggleSound
  } = useExperience();

  const [query, setQuery] = useState('');

  if (!commandPaletteOpen) return null;

  const commands: CommandItem[] = [
    {
      id: 'core',
      label: 'GO TO THE TECHFEST CORE',
      category: 'NAVIGATION',
      icon: <Compass className="w-4 h-4 text-cyan-400" />,
      action: () => teleportToScene('core'),
    },
    {
      id: 'ai',
      label: 'EXPLORE AI NEURAL DOMAIN',
      category: 'WORLDS',
      icon: <Cpu className="w-4 h-4 text-cyan-400" />,
      action: () => {
        setActiveWorld('ai');
        teleportToScene('worlds');
      },
    },
    {
      id: 'robotics',
      label: 'EXPLORE ROBOTICS & MECHATRONICS',
      category: 'WORLDS',
      icon: <Bot className="w-4 h-4 text-amber-400" />,
      action: () => {
        setActiveWorld('robotics');
        teleportToScene('worlds');
      },
    },
    {
      id: 'space',
      label: 'EXPLORE DEEP SPACE ORBITS',
      category: 'WORLDS',
      icon: <Rocket className="w-4 h-4 text-purple-400" />,
      action: () => {
        setActiveWorld('space');
        teleportToScene('worlds');
      },
    },
    {
      id: 'cyber',
      label: 'EXPLORE CYBERSECURITY SHIELD',
      category: 'WORLDS',
      icon: <Shield className="w-4 h-4 text-pink-400" />,
      action: () => {
        setActiveWorld('cyber');
        teleportToScene('worlds');
      },
    },
    {
      id: 'bio',
      label: 'EXPLORE SYNTHETIC BIOTECH',
      category: 'WORLDS',
      icon: <Dna className="w-4 h-4 text-emerald-400" />,
      action: () => {
        setActiveWorld('bio');
        teleportToScene('worlds');
      },
    },
    {
      id: 'innovation',
      label: 'EXPLORE QUANTUM INNOVATION',
      category: 'WORLDS',
      icon: <Lightbulb className="w-4 h-4 text-sky-400" />,
      action: () => {
        setActiveWorld('innovation');
        teleportToScene('worlds');
      },
    },
    {
      id: 'events',
      label: 'VIEW 3D EVENT EXPLORER',
      category: 'PROGRAM',
      icon: <Calendar className="w-4 h-4 text-amber-400" />,
      action: () => teleportToScene('events'),
    },
    {
      id: 'timeline',
      label: 'VIEW 3D TIMELINE TUNNEL',
      category: 'PROGRAM',
      icon: <Clock className="w-4 h-4 text-yellow-400" />,
      action: () => teleportToScene('timeline'),
    },
    {
      id: 'city',
      label: 'FLYTHROUGH FUTURE CITY',
      category: 'EXPERIENCE',
      icon: <Building2 className="w-4 h-4 text-cyan-400" />,
      action: () => teleportToScene('city'),
    },
    {
      id: 'reveal',
      label: 'FINAL REVEAL & CLIMAX',
      category: 'EXPERIENCE',
      icon: <Sparkles className="w-4 h-4 text-pink-400" />,
      action: () => teleportToScene('reveal'),
    },
    {
      id: 'pass',
      label: 'GENERATE VIP ATTENDEE PASS',
      category: 'ACTION',
      icon: <Ticket className="w-4 h-4 text-cyan-300" />,
      action: () => setPassModalOpen(true),
    },
    {
      id: 'sound',
      label: 'TOGGLE SPATIAL AUDIO FX',
      category: 'SETTINGS',
      icon: <Volume2 className="w-4 h-4 text-slate-300" />,
      action: () => toggleSound(),
    },
  ];

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/75 backdrop-blur-md pointer-events-auto">
      <div className="glass-panel max-w-xl w-full rounded-2xl border border-cyan-500/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden font-mono">
        {/* Search Bar Input */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-800 bg-black/40">
          <Terminal className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            placeholder="Type a command or sector to teleport..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-sm text-cyan-200 focus:outline-none placeholder-slate-500 font-mono"
          />
          <button
            onClick={() => {
              soundFx.playClick();
              setCommandPaletteOpen(false);
            }}
            className="p-1 rounded text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                onClick={() => {
                  soundFx.playClick();
                  setCommandPaletteOpen(false);
                  cmd.action();
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-500/40 border border-transparent transition-all text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-cyan-500/50">
                    {cmd.icon}
                  </div>
                  <div>
                    <div className="text-xs text-slate-200 font-bold group-hover:text-cyan-300">
                      {cmd.label}
                    </div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-wider">
                      {cmd.category}
                    </div>
                  </div>
                </div>

                <kbd className="text-[10px] text-slate-500 group-hover:text-cyan-400 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                  WARP ↵
                </kbd>
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-xs text-slate-500">
              No matching neural commands found.
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-950/80 border-t border-slate-800 text-[10px] text-slate-500 flex items-center justify-between">
          <span>NAVIGATION CONSOLE</span>
          <span>PRESS ESC TO CLOSE</span>
        </div>
      </div>
    </div>
  );
};
