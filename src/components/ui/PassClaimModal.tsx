import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { X, Sparkles, QrCode, Check, Download, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../../audio/soundFx';
import { TechfestLogo } from './TechfestLogo';

export const PassClaimModal: React.FC = () => {
  const { passModalOpen, setPassModalOpen } = useExperience();
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [role, setRole] = useState('AI Researcher');
  const [claimed, setClaimed] = useState(false);
  const [serial] = useState(`IITB-TF26-${Math.floor(1000 + Math.random() * 9000)}-VIP`);

  if (!passModalOpen) return null;

  const handleClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    soundFx.playSuccess();
    setClaimed(true);

    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00f3ff', '#ff0055', '#ffd700', '#38bdf8'],
      });
    } catch {
      // Confetti fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md pointer-events-auto font-mono">
      <div className="glass-panel max-w-lg w-full p-6 rounded-3xl border border-cyan-500/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] relative">
        {/* Close button */}
        <button
          onClick={() => {
            soundFx.playClick();
            setPassModalOpen(false);
            setClaimed(false);
          }}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold tracking-widest uppercase">
          <Sparkles className="w-4 h-4 text-cyan-300" />
          <span>TECHFEST 2026 // IIT BOMBAY ALL-ACCESS PASS</span>
        </div>

        {!claimed ? (
          <div className="mt-4">
            <h2 className="font-orbitron font-black text-2xl text-slate-100 tracking-wide">
              CLAIM OFFICIAL DELEGATE PASS
            </h2>
            <p className="text-xs text-slate-300 mt-1 font-space font-light">
              Get all-access accreditation to International Robowars, HackAI Arena, World Leadership Summit, and Technoholix night shows.
            </p>

            <form onSubmit={handleClaim} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-wider mb-1">
                  Attendee / Delegate Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-cyan-200 focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-wider mb-1">
                  College / Institution / Organization
                </label>
                <input
                  type="text"
                  placeholder="e.g. IIT Bombay / BITS Pilani / MIT"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-cyan-200 focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-wider mb-1">
                  Primary Domain of Interest
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-cyan-200 focus:outline-none focus:border-cyan-400"
                >
                  <option value="Robowars & Autonomous Combat">Robowars & Autonomous Combat</option>
                  <option value="AI Neural Architectures">AI Neural Architectures</option>
                  <option value="Aerospace & ISRO Telemetry">Aerospace & ISRO Telemetry</option>
                  <option value="Cyber Defense & Crypto">Cyber Defense & Crypto</option>
                  <option value="Quantum TechConnect">Quantum TechConnect</option>
                  <option value="BioTech & Bionics">BioTech & Bionics</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-black font-orbitron font-bold tracking-widest text-xs uppercase shadow-[0_0_20px_rgba(0,243,255,0.6)] hover:shadow-[0_0_35px_rgba(0,243,255,0.8)] transition-all cursor-pointer mt-2"
              >
                MINT IIT BOMBAY VIP PASS
              </button>
            </form>
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center">
            <h2 className="font-orbitron font-bold text-lg text-emerald-300 tracking-wide mb-3 flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400" />
              <span>OFFICIAL PASS MINTED</span>
            </h2>

            {/* Holographic Pass 3D Card */}
            <div className="w-full relative rounded-2xl p-5 bg-gradient-to-br from-slate-900 via-cyan-950/40 to-slate-950 border-2 border-cyan-400/80 shadow-[0_0_30px_rgba(0,243,255,0.3)] overflow-hidden">
              {/* Holographic background sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-400/10 to-pink-500/10 pointer-events-none" />

              {/* Pass Top Bar */}
              <div className="flex items-center justify-between relative z-10 border-b border-cyan-500/30 pb-3">
                <TechfestLogo size="sm" showSubtitle={false} />
                <span className="px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 text-[9px] font-mono tracking-widest uppercase">
                  VIP ALL ACCESS
                </span>
              </div>

              {/* Pass Center Content */}
              <div className="my-4 flex items-center justify-between relative z-10">
                <div>
                  <div className="text-[10px] text-slate-400 tracking-widest uppercase">DELEGATE</div>
                  <div className="font-orbitron font-black text-lg text-white mt-0.5">
                    {name.toUpperCase()}
                  </div>
                  <div className="text-xs text-slate-300">{college || 'IIT Bombay Guest'}</div>
                  <div className="text-[11px] text-cyan-300 mt-1 font-mono">{role}</div>
                </div>

                <div className="p-2 bg-white rounded-lg shadow-md">
                  <QrCode className="w-12 h-12 text-black" />
                </div>
              </div>

              {/* Pass Footer */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[9px] text-slate-400 relative z-10">
                <span>SERIAL: <strong className="text-slate-200">{serial}</strong></span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-pink-500" />
                  POWAI, MUMBAI
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-4 flex items-center gap-3 w-full">
              <button
                onClick={() => {
                  soundFx.playClick();
                  alert(`Official IIT Bombay Techfest Pass for ${name} (${serial}) saved!`);
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-700"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>DOWNLOAD PASS</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setPassModalOpen(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 text-black font-bold text-xs font-mono tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(0,243,255,0.5)] cursor-pointer"
              >
                CONTINUE
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
