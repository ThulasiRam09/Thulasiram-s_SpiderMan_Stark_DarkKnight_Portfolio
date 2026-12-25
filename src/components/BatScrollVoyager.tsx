import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export const BatScrollVoyager: React.FC = () => {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 25,
    restDelta: 0.001,
  });

  // For Spider-Man mode: Spider-Man rides down the web with MJ directly BELOW his web tip
  const webHeight = useTransform(smoothProgress, [0, 1], ['8%', '76%']);
  const spideyTop = useTransform(smoothProgress, [0, 1], ['8%', '76%']);

  // Gliders removed from Batman, Iron Man, Matrix, and Light themes
  if (theme !== 'spider-verse') return null;

  return (
    <div
      className="fixed top-28 bottom-28 right-2.5 z-20 w-11 pointer-events-none select-none hidden xl:flex flex-col items-center"
      aria-hidden="true"
    >
      {/* Clean vertical track lifted above the JARVIS button */}
      <div className="relative w-full h-full rounded-full overflow-hidden border border-[#3B82F6]/40 bg-[#071026]/65 backdrop-blur-sm shadow-[0_0_24px_rgba(37,99,235,0.28)]">
        {/* Subtle reference art tint */}
        <img
          src="/assets/marvel/spiderman/web-catch-scroll.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-20 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071026]/55 via-transparent to-[#071026]/70" />

        {/* Active taut silver-white web strand ending RIGHT at Spider-Man */}
        <motion.div
          style={{ height: webHeight }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#FFFFFF] via-[#E2E8F0] to-[#3B82F6] shadow-[0_0_10px_rgba(255,255,255,0.9)]"
        />

        {/* Spider-Man + short downward web line + MJ directly BELOW the web */}
        <motion.div
          style={{ top: spideyTop }}
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          {/* Hanging Spider-Man Silhouette */}
          <svg
            viewBox="0 0 60 66"
            className="w-7 h-8 sm:w-8 sm:h-9 -mt-2 drop-shadow-[0_0_10px_rgba(225,29,72,0.9)]"
          >
            <path d="M30 0 L30 18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="30" cy="21" r="6" fill="#0F172A" stroke="#E11D48" strokeWidth="1.5" />
            <ellipse cx="28" cy="21" rx="1.8" ry="1" fill="#FFFFFF" transform="rotate(-15 28 21)" />
            <ellipse cx="32" cy="21" rx="1.8" ry="1" fill="#FFFFFF" transform="rotate(15 32 21)" />
            <path d="M26 27 L34 27 L36 42 L24 42 Z" fill="#1E3A8A" stroke="#E11D48" strokeWidth="1.2" />
            <path d="M26 42 L18 51 L24 58" stroke="#E11D48" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M34 42 L42 50 L36 58" stroke="#E11D48" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30 40 L30 66" stroke="#FFFFFF" strokeWidth="2" />
          </svg>

          {/* Connecting web strand from Spidey to MJ */}
          <div className="w-[1.5px] h-7 sm:h-9 bg-gradient-to-b from-[#FFFFFF] via-[#E2E8F0] to-[#3B82F6] shadow-[0_0_8px_rgba(255,255,255,0.85)]" />

          {/* Falling MJ Silhouette hanging DIRECTLY below the web */}
          <svg
            viewBox="0 0 64 42"
            className="w-8 sm:w-10 h-6 sm:h-7 -mt-0.5 drop-shadow-[0_0_10px_rgba(255,255,255,0.85)]"
          >
            <path d="M32 0 L24 11 M32 0 L32 12 M32 0 L40 11" stroke="#FFFFFF" strokeWidth="1.2" />
            <path
              d="M10 28 Q22 10 34 12 Q46 14 54 30 L48 32 Q40 20 30 19 Q20 19 15 31 Z"
              fill="#0F172A"
              stroke="#E2E8F0"
              strokeWidth="1.3"
            />
            <circle cx="13" cy="24" r="4.2" fill="#0F172A" stroke="#E11D48" strokeWidth="1" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};
