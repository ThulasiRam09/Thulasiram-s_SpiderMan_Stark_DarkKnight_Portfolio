import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/SoundManager';

interface ArcReactorProps {
  size?: number;
  className?: string;
  interactive?: boolean;
  onPulse?: () => void;
}

export const ArcReactor: React.FC<ArcReactorProps> = ({
  size = 180,
  className = "",
  interactive = true,
  onPulse
}) => {
  const [isPulsing, setIsPulsing] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  const handleClick = () => {
    if (!interactive) return;
    setIsPulsing(true);
    setPulseCount(prev => prev + 1);
    soundManager.playBatSignal();
    if (onPulse) onPulse();
    setTimeout(() => setIsPulsing(false), 1200);
  };

  const coils = Array.from({ length: 10 }, (_, i) => i * 36);

  return (
    <div 
      className={`relative flex items-center justify-center select-none ${interactive ? 'cursor-pointer' : ''} ${className}`}
      onClick={handleClick}
      title={interactive ? "Click to trigger Arc Reactor energy pulse" : undefined}
      style={{ width: size, height: size }}
    >
      {/* Volumetric Radial Glow */}
      <div 
        className="absolute inset-0 rounded-full bg-gradient-radial from-[#00D9FF]/40 via-[#00A8FF]/15 to-transparent blur-2xl pointer-events-none animate-pulse"
        style={{
          transform: isPulsing ? 'scale(1.4)' : 'scale(1)',
          transition: 'transform 0.5s ease-out'
        }}
      />

      {/* Ripple wave on click */}
      {isPulsing && (
        <motion.div
          initial={{ scale: 0.8, opacity: 1 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0 rounded-full border-2 border-[#00D9FF] shadow-[0_0_40px_#00D9FF] pointer-events-none"
        />
      )}

      {/* Outer Armor Ring */}
      <div className="absolute inset-2 rounded-full border-4 border-[#2A374A] bg-[#050B14] shadow-inner" />

      {/* Copper Induction Coils (10 around circumference) */}
      <div className="absolute inset-0 flex items-center justify-center">
        {coils.map((deg, idx) => (
          <div
            key={idx}
            className="absolute w-4 h-6 rounded-sm bg-gradient-to-b from-[#D6A84F] via-[#B8860B] to-[#795548] border border-[#5C3D10] shadow-[0_0_8px_rgba(214,168,79,0.5)]"
            style={{
              transform: `rotate(${deg}deg) translateY(-${size * 0.4}px)`
            }}
          />
        ))}
      </div>

      {/* Rotating Outer Tech Ring with Tick Marks */}
      <div 
        className="absolute inset-6 rounded-full border border-[#00D9FF]/40 border-dashed animate-spin-slow pointer-events-none"
      />

      {/* Counter-Rotating Middle Ring */}
      <div 
        className="absolute inset-10 rounded-full border-2 border-[#00A8FF]/60 animate-spin-reverse-slow pointer-events-none flex items-center justify-center"
      >
        <div className="w-2 h-2 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF] -top-1 absolute" />
        <div className="w-2 h-2 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF] -bottom-1 absolute" />
      </div>

      {/* Inner Glowing Reactor Chamber */}
      <div className="relative w-[45%] h-[45%] rounded-full bg-gradient-radial from-[#FFFFFF] via-[#00D9FF] to-[#004B87] shadow-[0_0_35px_#00D9FF] flex items-center justify-center z-10 animate-reactor-pulse">
        {/* Core Mark 50 Triangular / Ring Node */}
        <div className="w-8 h-8 rounded-full border-2 border-white/80 bg-white flex items-center justify-center shadow-[0_0_20px_#FFFFFF]">
          <Zap className="w-4 h-4 text-[#00A8FF] fill-[#00D9FF] animate-pulse" />
        </div>
      </div>

      {/* Tactical Status Label */}
      {interactive && (
        <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono tracking-widest text-[#00D9FF] uppercase opacity-80 bg-black/60 px-2 py-0.5 rounded border border-[#00D9FF]/30">
          OUTPUT: 100% // TACTICAL PULSE
        </div>
      )}
    </div>
  );
};
