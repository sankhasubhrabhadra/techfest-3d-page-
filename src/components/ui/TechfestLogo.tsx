import React from 'react';

interface TechfestLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const TechfestLogo: React.FC<TechfestLogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true,
}) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Iconic Stylized TF Emblem SVG with IIT Bombay Gold & Electric Blue */}
      <svg
        viewBox="0 0 120 120"
        className={`shrink-0 ${
          size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-14 h-14' : 'w-9 h-9'
        }`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="iitbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f3ff" />
            <stop offset="45%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <filter id="iitbGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Dynamic Stylized TF Glyph */}
        <path
          d="M22 18 H98 L88 38 H64 L48 98 H24 L40 38 H22 Z"
          fill="url(#iitbGrad)"
          filter="url(#iitbGlow)"
        />
        {/* Inner cross cut for iconic F stroke */}
        <path
          d="M52 50 H84 L78 66 H48 Z"
          fill="#030914"
        />
        <path
          d="M54 52 H80 L76 64 H51 Z"
          fill="url(#iitbGrad)"
        />
      </svg>

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1">
          <span
            className={`font-orbitron font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-amber-300 ${
              size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-xl'
            }`}
          >
            Techfest
          </span>
          <span className="text-[10px] text-amber-400 font-mono font-bold">™</span>
          <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold ml-1 px-1.5 py-0.2 bg-amber-500/10 rounded border border-amber-500/30">
            IIT BOMBAY
          </span>
        </div>

        {showSubtitle && (
          <span
            className={`font-space italic font-medium tracking-tight text-cyan-200/80 ${
              size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-xs' : 'text-[10px]'
            }`}
          >
            Asia's Largest Science & Technology Festival
          </span>
        )}
      </div>
    </div>
  );
};
