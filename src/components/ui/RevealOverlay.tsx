import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { Sparkles, Ticket, RotateCcw, Award, Globe, Users, Zap, MapPin } from 'lucide-react';
import { soundFx } from '../../audio/soundFx';
import { TechfestLogo } from './TechfestLogo';

export const RevealOverlay: React.FC = () => {
  const { currentScene, isEntered, setPassModalOpen, teleportToScene } = useExperience();

  const [timeLeft, setTimeLeft] = useState({
    days: 134,
    hours: 18,
    minutes: 42,
    seconds: 30,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        return { ...prev, seconds: 59, minutes: prev.minutes > 0 ? prev.minutes - 1 : 59 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isEntered || currentScene !== 'reveal') return null;

  return (
    <div className="fixed inset-0 z-30 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
      <div className="max-w-3xl flex flex-col items-center gap-5 relative z-10 pointer-events-auto">
        {/* Monolithic Badge */}
        <div className="bg-[#060f1e] px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-amber-400 border border-amber-500/50 flex items-center gap-2 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-300" />
          <span>IIT BOMBAY // 28TH GRAND EDITION</span>
        </div>

        {/* Official Brand Logo */}
        <div className="scale-110 my-1">
          <TechfestLogo size="lg" showSubtitle={true} />
        </div>

        {/* Title */}
        <div className="flex flex-col items-center gap-1">
          <div className="font-syne font-black text-2xl sm:text-3xl tracking-[0.2em] text-cyan-300 uppercase glow-cyan">
            THE NEXT DIMENSION
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>CAMPUS OF IIT BOMBAY, POWAI, MUMBAI, INDIA</span>
          </div>
        </div>

        {/* Live Countdown Grid */}
        <div className="flex items-center gap-3 font-mono">
          <div className="bg-[#060f1e] border border-slate-700 px-3 py-2 rounded-xl flex flex-col items-center min-w-16 shadow-md">
            <span className="text-xl font-bold text-white">{timeLeft.days}</span>
            <span className="text-[9px] text-slate-400 uppercase">DAYS</span>
          </div>
          <span className="text-slate-500 font-bold">:</span>
          <div className="bg-[#060f1e] border border-slate-700 px-3 py-2 rounded-xl flex flex-col items-center min-w-16 shadow-md">
            <span className="text-xl font-bold text-cyan-300">{timeLeft.hours}</span>
            <span className="text-[9px] text-slate-400 uppercase">HOURS</span>
          </div>
          <span className="text-slate-500 font-bold">:</span>
          <div className="bg-[#060f1e] border border-slate-700 px-3 py-2 rounded-xl flex flex-col items-center min-w-16 shadow-md">
            <span className="text-xl font-bold text-pink-400">{timeLeft.minutes}</span>
            <span className="text-[9px] text-slate-400 uppercase">MINS</span>
          </div>
          <span className="text-slate-500 font-bold">:</span>
          <div className="bg-[#060f1e] border border-slate-700 px-3 py-2 rounded-xl flex flex-col items-center min-w-16 shadow-md">
            <span className="text-xl font-bold text-amber-400">{timeLeft.seconds}</span>
            <span className="text-[9px] text-slate-400 uppercase">SECS</span>
          </div>
        </div>

        {/* Statistics highlights of IIT Bombay Techfest */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl">
          <div className="bg-[#060f1e] border border-slate-700 p-2.5 rounded-xl flex flex-col items-center shadow-md">
            <Award className="w-4 h-4 text-cyan-400 mb-1" />
            <span className="text-sm font-mono font-bold text-white">INR 60L+</span>
            <span className="text-[9px] font-mono text-slate-400">PRIZE POOL</span>
          </div>
          <div className="bg-[#060f1e] border border-slate-700 p-2.5 rounded-xl flex flex-col items-center shadow-md">
            <Users className="w-4 h-4 text-pink-400 mb-1" />
            <span className="text-sm font-mono font-bold text-white">175,000+</span>
            <span className="text-[9px] font-mono text-slate-400">FOOTFALL</span>
          </div>
          <div className="bg-[#060f1e] border border-slate-700 p-2.5 rounded-xl flex flex-col items-center shadow-md">
            <Globe className="w-4 h-4 text-amber-400 mb-1" />
            <span className="text-sm font-mono font-bold text-white">35+</span>
            <span className="text-[9px] font-mono text-slate-400">NATIONS</span>
          </div>
          <div className="bg-[#060f1e] border border-slate-700 p-2.5 rounded-xl flex flex-col items-center shadow-md">
            <Zap className="w-4 h-4 text-emerald-400 mb-1" />
            <span className="text-sm font-mono font-bold text-white">5 WORLDS</span>
            <span className="text-[9px] font-mono text-slate-400">ROBOWARS & AI</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <button
            onClick={() => {
              soundFx.playClick();
              setPassModalOpen(true);
            }}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-pink-500 text-black font-orbitron font-black tracking-widest text-sm uppercase shadow-lg hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Ticket className="w-4 h-4 text-black" />
            <span>GET OFFICIAL IIT BOMBAY PASS</span>
          </button>

          <button
            onClick={() => {
              soundFx.playWarp();
              teleportToScene('core');
            }}
            className="px-6 py-3.5 rounded-xl bg-[#060f1e] border border-slate-700 text-slate-200 hover:text-cyan-300 hover:border-cyan-400 font-mono text-xs tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-md"
          >
            <RotateCcw className="w-4 h-4 text-cyan-400" />
            <span>EXPLORE UNIVERSE AGAIN</span>
          </button>
        </div>
      </div>
    </div>
  );
};
