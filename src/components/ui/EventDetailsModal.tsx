import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { X, Trophy, Calendar, MapPin, Users, CheckCircle2, Send } from 'lucide-react';
import { soundFx } from '../../audio/soundFx';

export const EventDetailsModal: React.FC = () => {
  const { selectedEvent, setSelectedEvent } = useExperience();
  const [registered, setRegistered] = useState(false);
  const [teamName, setTeamName] = useState('');

  if (!selectedEvent) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim()) return;
    soundFx.playSuccess();
    setRegistered(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md pointer-events-auto">
      <div className="glass-panel max-w-xl w-full p-6 rounded-2xl border border-cyan-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative">
        {/* Close Button */}
        <button
          onClick={() => {
            soundFx.playClick();
            setSelectedEvent(null);
            setRegistered(false);
            setTeamName('');
          }}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category Badge & Title */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span
              className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-widest font-bold"
              style={{
                backgroundColor: `${selectedEvent.accentColor}20`,
                color: selectedEvent.accentColor,
                border: `1px solid ${selectedEvent.accentColor}60`,
              }}
            >
              {selectedEvent.category}
            </span>
            <span className="text-xs font-mono text-slate-400">TECHFEST 2026 OFFICIAL</span>
          </div>

          <h2 className="font-orbitron font-black text-2xl md:text-3xl text-slate-100 tracking-wide mt-1">
            {selectedEvent.title}
          </h2>
          <p className="text-xs font-mono text-cyan-300 tracking-wider">
            {selectedEvent.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="mt-4 text-xs md:text-sm text-slate-300 leading-relaxed font-space">
          {selectedEvent.description}
        </p>

        {/* Event Stats Grid */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-amber-400">
              <Trophy className="w-3.5 h-3.5" />
              <span>PRIZE POOL</span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-200 mt-1">
              {selectedEvent.prizePool}
            </span>
          </div>

          <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-cyan-400">
              <Calendar className="w-3.5 h-3.5" />
              <span>DATE</span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-200 mt-1">
              {selectedEvent.date}
            </span>
          </div>

          <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-purple-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>VENUE</span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-200 mt-1">
              {selectedEvent.venue}
            </span>
          </div>

          <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-pink-400">
              <Users className="w-3.5 h-3.5" />
              <span>TEAM SIZE</span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-200 mt-1">
              {selectedEvent.teamSize}
            </span>
          </div>
        </div>

        {/* Tracks / Sub-categories */}
        <div className="mt-4 flex flex-col gap-2">
          <span className="text-[11px] font-mono text-slate-400 tracking-widest uppercase">
            CHALLENGE TRACKS
          </span>
          <div className="flex flex-wrap gap-1.5">
            {selectedEvent.tracks.map((track, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-800/80 text-slate-300 border border-slate-700"
              >
                {track}
              </span>
            ))}
          </div>
        </div>

        {/* Registration Section */}
        <div className="mt-6 pt-4 border-t border-slate-800">
          {!registered ? (
            <form onSubmit={handleRegister} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Enter Team / Lead Name..."
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="flex-1 px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                required
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs font-mono tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(0,243,255,0.5)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>CONFIRM REGISTRATION</span>
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="font-bold">SLOT RESERVED FOR TEAM "{teamName.toUpperCase()}"</div>
                <div className="text-[10px] text-emerald-400/80">
                  Verification pass sent to quantum ledger. Badge unlocked.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
