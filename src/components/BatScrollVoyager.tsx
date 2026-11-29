import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { BatmanLogo } from './BatmanLogo';
import { Zap } from 'lucide-react';

export const BatScrollVoyager: React.FC = () => {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();

  // Smooth physics spring for organic, weightful flight
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 25,
    restDelta: 0.001
  });

  // Scale: zooms forward toward viewer as you scroll down (from 0.7 to 2.2)
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.75, 1.45, 2.2]);
  
  // Y position: glides vertically through Gotham's atmosphere
  const y = useTransform(smoothProgress, [0, 1], [-40, window.innerHeight * 0.75 || 600]);
  
  // Opacity: stays cinematic and non-intrusive
  const opacity = useTransform(smoothProgress, [0, 0.05, 0.9, 1], [0.25, 0.75, 0.75, 0.3]);
  
  // Subtle banking rotation
  const rotateZ = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0, 6, -6, 0]);
  const rotateX = useTransform(smoothProgress, [0, 1], [20, -15]);

  if (theme === 'gotham-day') return null;

  const isBatman = theme === 'gotham-night';
  const isIronMan = theme === 'iron-man';
  const isMatrix = theme === 'batcomputer';

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden flex items-start justify-end pr-6 sm:pr-14 pt-24 select-none">
      <motion.div
        style={{
          scale,
          y,
          opacity,
          rotateZ,
          rotateX,
          perspective: 1000
        }}
        className="relative flex items-center justify-center pointer-events-none"
      >
        {/* Batman Mode: Glowing Batwing / Bat-Symbol zooming forward */}
        {isBatman && (
          <div className="relative flex items-center justify-center">
            {/* Ambient gold wing glow */}
            <div className="absolute w-44 h-44 rounded-full bg-gradient-radial from-[#F5C518]/30 via-[#D4A900]/10 to-transparent blur-2xl animate-bat-pulse" />
            
            {/* Wing sound wave trail */}
            <div className="absolute -inset-4 rounded-full border border-[#F5C518]/20 animate-ping opacity-40" />

            {/* Emblem */}
            <div className="relative filter drop-shadow-[0_0_25px_rgba(245,197,24,0.7)]">
              <BatmanLogo size={90} className="text-[#F5C518]" glow />
            </div>

            {/* Altitude Telemetry Pin */}
            <div className="absolute -bottom-5 font-mono text-[9px] text-[#F5C518]/60 tracking-widest uppercase">
              ALT: GLIDE ACTIVE
            </div>
          </div>
        )}

        {/* Iron Man Mode: Stark Arc Repulsor Flight Node */}
        {isIronMan && (
          <div className="relative flex items-center justify-center">
            <div className="absolute w-44 h-44 rounded-full bg-gradient-radial from-[#00D9FF]/30 via-[#E62429]/15 to-transparent blur-2xl animate-pulse" />
            <div className="w-20 h-20 rounded-full border-2 border-[#00D9FF] bg-[#050D18]/80 backdrop-blur-md flex items-center justify-center shadow-[0_0_35px_#00D9FF]">
              <div className="w-10 h-10 rounded-full border border-dashed border-[#00D9FF] animate-spin-slow flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#00D9FF] fill-[#00D9FF] animate-pulse" />
              </div>
            </div>
            <div className="absolute -bottom-5 font-mono text-[9px] text-[#00D9FF]/80 tracking-widest uppercase">
              REPULSOR: THRUST
            </div>
          </div>
        )}

        {/* Matrix Mode: Neon Green Cyber Bat Token */}
        {isMatrix && (
          <div className="relative flex items-center justify-center filter drop-shadow-[0_0_20px_#00FF66]">
            <BatmanLogo size={80} className="text-[#00FF66]" glow />
            <div className="absolute -bottom-5 font-mono text-[9px] text-[#00FF66]/80 tracking-widest">
              0xBAT_GLIDE
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
