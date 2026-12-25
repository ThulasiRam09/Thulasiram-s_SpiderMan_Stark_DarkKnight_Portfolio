import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export const WebCatchAnimation: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // 1. Background darkening & dramatic radial pulse
  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0.45, 0.96, 0.96, 0.5]);
  // 2. Andrew Garfield Spider-Man descends from upper left
  const spideyY = useTransform(scrollYProgress, [0.02, 0.3, 0.6, 0.95], ['-55vh', '0vh', '4vh', '-8vh']);
  const spideyX = useTransform(scrollYProgress, [0.02, 0.3, 0.7], ['-12vw', '0vw', '2vw']);
  const spideyRotate = useTransform(scrollYProgress, [0.02, 0.35, 0.65], [-16, -4, 6]);
  const spideyScale = useTransform(scrollYProgress, [0.02, 0.35, 0.7], [0.85, 1.05, 1.0]);

  // 3. Falling silhouette drops and gets caught
  const fallY = useTransform(scrollYProgress, [0.08, 0.45, 0.62, 0.82], ['-18vh', '22vh', '17vh', '19vh']);
  const fallRotate = useTransform(scrollYProgress, [0.08, 0.45, 0.62], [18, 32, 12]);

  // 4. Web shoots out and stretches taut to catch silhouette
  const webLength = useTransform(scrollYProgress, [0.22, 0.52], [0, 1]);
  const webOpacity = useTransform(scrollYProgress, [0.2, 0.28, 0.88, 1], [0, 1, 1, 0]);

  // 5. Catch impact shockwave
  const catchFlashScale = useTransform(scrollYProgress, [0.48, 0.6, 0.75], [0.3, 1.6, 2.2]);
  const catchFlashOpacity = useTransform(scrollYProgress, [0.48, 0.54, 0.72], [0, 0.85, 0]);

  // 6. Cinematic quote overlay
  const quoteOpacity = useTransform(scrollYProgress, [0.56, 0.68, 0.88, 0.98], [0, 1, 1, 0]);
  const quoteY = useTransform(scrollYProgress, [0.56, 0.7], [24, 0]);

  // Static fallback for reduced-motion preference
  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Spider-Man web-catching cinematic moment"
        className="relative py-24 bg-[#07090D] border-y border-[#E32636]/25 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-44 h-44 rounded-full overflow-hidden border-2 border-[#00D9FF]/60 shadow-[0_0_40px_rgba(0,217,255,0.3)] mx-auto bg-[#050505]">
            <img
              src="/assets/marvel/spiderman/three-spidermen-landing.jpg"
              alt="Andrew Garfield Spider-Man"
              className="w-full h-full object-cover"
              style={{ objectPosition: '88% 36%' }}
            />
          </div>
          <h3 className="text-3xl sm:text-5xl font-heading font-black tracking-[0.08em] uppercase text-[#F5F5F5]">
            With great power comes <span className="text-[#E11D48]">Great Responsibility.</span>
          </h3>
          <p className="font-mono text-xs tracking-widest uppercase text-[#00D9FF]">
            // ANDREW GARFIELD TRIBUTE — MISSION LOGS BELOW
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="web-catch-scene"
      aria-label="Andrew Garfield Spider-Man web-catching scroll animation"
      className="relative h-[220vh] w-full bg-[#050508]"
    >
      {/* Sticky full-viewport cinematic stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background atmosphere darkening */}
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#071421] via-[#050508] to-[#10070B]" />
          <div className="absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full bg-gradient-radial from-[#00D9FF]/18 via-[#174A80]/15 to-transparent blur-[130px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[480px] h-[480px] rounded-full bg-gradient-radial from-[#E32636]/20 via-[#8B0000]/12 to-transparent blur-[130px]" />
          {/* Subtle clocktower gridlines */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(191,199,213,0.08)_0%,transparent_55%)]" />
        </motion.div>

        {/* Top Scene Label */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#BFC7D5]/75 whitespace-nowrap">
          // EARTH-120703 • KEEP SCROLLING
        </div>

        {/* SVG Web Shooting Layer */}
        <svg
          viewBox="0 0 1200 720"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="andrewWebGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="55%" stopColor="#BFC7D5" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.95" />
            </linearGradient>
            <filter id="webGlow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Primary taut web strand */}
          <motion.path
            d="M 300 205 Q 520 265 810 475"
            fill="none"
            stroke="url(#andrewWebGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#webGlow)"
            style={{ pathLength: webLength, opacity: webOpacity }}
          />
          {/* Secondary silk tension line */}
          <motion.path
            d="M 304 212 Q 555 310 810 475"
            fill="none"
            stroke="#E32636"
            strokeWidth="1.5"
            strokeDasharray="10 8"
            style={{ pathLength: webLength, opacity: webOpacity }}
          />
          {/* Web-spread hand burst at catch point */}
          <motion.circle
            cx="810"
            cy="475"
            r="24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            style={{
              scale: catchFlashScale,
              opacity: catchFlashOpacity,
              transformOrigin: '810px 475px',
            }}
          />
          <motion.circle
            cx="810"
            cy="475"
            r="46"
            fill="none"
            stroke="#00D9FF"
            strokeWidth="1.5"
            style={{
              scale: catchFlashScale,
              opacity: catchFlashOpacity,
              transformOrigin: '810px 475px',
            }}
          />
        </svg>

        {/* Andrew Garfield Spider-Man descending from upper left */}
        <motion.div
          style={{ x: spideyX, y: spideyY, rotate: spideyRotate, scale: spideyScale }}
          className="absolute top-[16%] sm:top-[18%] left-[8%] sm:left-[14%] lg:left-[17%] z-20 flex flex-col items-center"
        >
          <div className="relative w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-[3px] border-[#00D9FF]/80 shadow-[0_0_55px_rgba(0,217,255,0.4),0_0_90px_rgba(227,38,54,0.28)] bg-[#050505]">
            <img
              src="/assets/marvel/spiderman/three-spidermen-landing.jpg"
              alt="Andrew Garfield Spider-Man descending"
              className="w-full h-full object-cover scale-110"
              style={{ objectPosition: '89% 38%' }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#174A80]/30 via-transparent to-[#E32636]/20 pointer-events-none" />
          </div>
          <span className="mt-3 px-3 py-1 rounded-full bg-black/75 border border-[#00D9FF]/50 font-mono text-[10px] tracking-widest uppercase text-[#00D9FF]">
            AMAZING SPIDER-MAN // UNIVERSE 002
          </span>
        </motion.div>

        {/* Falling MJ-inspired generic silhouette caught by the web */}
        <motion.div
          style={{ y: fallY, rotate: fallRotate }}
          className="absolute top-[28%] right-[12%] sm:right-[20%] lg:right-[23%] z-20 flex flex-col items-center"
        >
          <div className="relative flex flex-col items-center">
            <div className="absolute -inset-6 rounded-full bg-[#00D9FF]/15 blur-xl pointer-events-none" />
            <svg viewBox="0 0 110 140" className="w-20 h-28 sm:w-28 sm:h-36 drop-shadow-[0_0_18px_rgba(191,199,213,0.7)]">
              {/* Head */}
              <circle cx="54" cy="22" r="11" fill="#F5F5F5" fillOpacity="0.92" />
              {/* Hair trail */}
              <path d="M44 18 C34 10 24 14 18 24 C26 24 35 28 45 27 Z" fill="#E32636" fillOpacity="0.7" />
              {/* Reaching arm toward web */}
              <path d="M52 38 L22 14 L18 19 L46 44 Z" fill="#BFC7D5" fillOpacity="0.95" />
              {/* Torso & coat silhouette */}
              <path d="M46 36 C56 34 65 38 68 50 L74 88 L42 90 L44 52 Z" fill="#F5F5F5" fillOpacity="0.88" />
              {/* Trailing arm */}
              <path d="M64 44 L88 64 L84 69 L60 50 Z" fill="#BFC7D5" fillOpacity="0.85" />
              {/* Legs */}
              <path d="M46 88 L36 128 L44 130 L56 90 Z" fill="#BFC7D5" fillOpacity="0.85" />
              <path d="M62 88 L74 124 L82 121 L70 86 Z" fill="#BFC7D5" fillOpacity="0.85" />
            </svg>
          </div>
        </motion.div>

        {/* Dramatic Hold Quote */}
        <motion.div
          style={{ opacity: quoteOpacity, y: quoteY }}
          className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 z-30 text-center px-6 w-full max-w-4xl"
        >
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#00D9FF] mb-2">
            // WEB_LOCK CONFIRMED
          </p>
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-heading font-black uppercase tracking-[0.08em] text-[#F5F5F5] drop-shadow-[0_0_28px_rgba(0,0,0,0.95)]">
            With great power comes{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E11D48] via-[#E2E8F0] to-[#3B82F6]">
              Great Responsibility.
            </span>
          </h3>
        </motion.div>
      </div>
    </section>
  );
};
