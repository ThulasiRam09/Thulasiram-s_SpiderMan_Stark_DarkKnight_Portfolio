import React from 'react';

interface BatmanLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
  color?: string;
}

export const BatmanLogo: React.FC<BatmanLogoProps> = ({
  className = "w-10 h-10",
  size = 40,
  glow = true,
  color = "currentColor"
}) => {
  return (
    <svg
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={`inline-block transition-transform duration-300 ${glow ? 'drop-shadow-[0_0_12px_rgba(245,197,24,0.65)]' : ''} ${className}`}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* High-Precision Iconic Batman Bat Emblem Vector */}
      <path d="M256 128 C266 160 286 166 296 150 C316 200 396 170 440 256 C390 270 360 250 330 300 C300 350 280 320 256 384 C232 320 212 350 182 300 C152 250 122 270 72 256 C116 170 196 200 216 150 C226 166 246 160 256 128 Z" />
    </svg>
  );
};

export const BatSignalSpotlight: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Volumetric Light Beam */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-gradient-radial from-[#F5C518]/25 via-[#D4A900]/10 to-transparent blur-[70px] animate-bat-glow pointer-events-none" />
      {/* Projected Emblem Ring */}
      <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full border-2 border-[#F5C518]/40 bg-[#F5C518]/10 backdrop-blur-sm flex items-center justify-center shadow-[0_0_80px_rgba(245,197,24,0.45)]">
        <BatmanLogo size={120} className="text-[#F5C518]" glow />
      </div>
    </div>
  );
};

export const WayneEnterprisesLogo: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => {
  return (
    <div className={`flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest uppercase ${className}`}>
      <span className="w-4 h-4 rounded-sm bg-[#F5C518] text-black flex items-center justify-center font-black text-[10px]">
        W
      </span>
      <span className="text-slate-400">WAYNE <span className="text-[#F5C518]">TECH</span></span>
    </div>
  );
};

export const BatmanEmblem = BatmanLogo;
export const BatSignalBeam = BatSignalSpotlight;
