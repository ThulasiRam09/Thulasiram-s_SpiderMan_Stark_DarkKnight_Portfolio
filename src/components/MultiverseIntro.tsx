import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SpiderEmblem } from './SpiderEmblem';
import { ArcReactor } from './ArcReactor';
import { FastForward } from 'lucide-react';

interface MultiverseIntroProps {
  onComplete: () => void;
}

export const MultiverseIntro: React.FC<MultiverseIntroProps> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  const finishIntro = () => {
    sessionStorage.setItem('spiderverse-intro-seen', 'true');
    onComplete();
  };

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),  // Webs spread
      setTimeout(() => setStage(2), 1150), // Arc reactor activates
      setTimeout(() => setStage(3), 1850), // Symbiote tendrils & Venom eyes
      setTimeout(() => setStage(4), 2550), // INITIALIZING MULTIVERSE...
      setTimeout(() => setStage(5), 3250), // STARK SYSTEMS ONLINE.
      setTimeout(() => setStage(6), 3950), // WELCOME TO THULASIRAM'S UNIVERSE.
      setTimeout(finishIntro, 5000),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const messages = [
    'CALIBRATING DIMENSIONAL RIFT...',
    'SPINNING QUANTUM WEBS...',
    'STARK ARC REACTOR IGNITING...',
    'SYMBIOTE SIGNATURE DETECTED...',
    'INITIALIZING MULTIVERSE...',
    'STARK SYSTEMS ONLINE.',
    "WELCOME TO THULASIRAM'S UNIVERSE.",
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        className="fixed inset-0 z-[10100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden select-none"
      >
        {/* Subtle red & cyan multiverse atmosphere */}
        <motion.div
          animate={{
            opacity: stage >= 3 ? 0.55 : stage >= 2 ? 0.35 : 0.15,
            scale: stage >= 4 ? 1.15 : 1,
          }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              stage >= 3
                ? 'radial-gradient(circle at 50% 50%, rgba(139,0,0,0.45) 0%, rgba(7,9,13,0.92) 55%, #050505 100%)'
                : stage >= 2
                ? 'radial-gradient(circle at 50% 50%, rgba(0,217,255,0.28) 0%, rgba(227,38,54,0.18) 38%, #050505 78%)'
                : 'radial-gradient(circle at 50% 50%, rgba(227,38,54,0.22) 0%, #050505 70%)',
          }}
        />

        {/* Spreading Spider Web SVG */}
        {stage >= 1 && (
          <motion.svg
            viewBox="0 0 800 800"
            className="absolute w-[125vmax] h-[125vmax] max-w-none pointer-events-none opacity-30"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.32 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1="400"
                  y1="400"
                  x2={400 + Math.cos(angle) * 400}
                  y2={400 + Math.sin(angle) * 400}
                  stroke="#BFC7D5"
                  strokeWidth="1"
                  strokeOpacity="0.6"
                />
              );
            })}
            {[80, 150, 230, 320].map((r) => (
              <circle
                key={r}
                cx="400"
                cy="400"
                r={r}
                fill="none"
                stroke="#E32636"
                strokeWidth="0.9"
                strokeOpacity="0.45"
                strokeDasharray="18 12"
              />
            ))}
          </motion.svg>
        )}

        {/* Black Symbiote Tendrils sweeping in from edges */}
        {stage >= 3 && (
          <>
            <motion.svg
              viewBox="0 0 400 200"
              className="absolute top-0 left-0 w-80 sm:w-[460px] pointer-events-none"
              initial={{ x: -160, opacity: 0 }}
              animate={{ x: 0, opacity: 0.95 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <path
                d="M0 0 C60 40 120 10 190 55 C235 84 265 45 320 70 C245 68 205 102 145 78 C95 58 60 110 0 125 Z"
                fill="#050505"
                stroke="#8B0000"
                strokeWidth="1.5"
              />
            </motion.svg>
            <motion.svg
              viewBox="0 0 400 200"
              className="absolute bottom-0 right-0 w-80 sm:w-[460px] pointer-events-none"
              initial={{ x: 160, opacity: 0 }}
              animate={{ x: 0, opacity: 0.95 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <path
                d="M400 200 C330 160 270 190 210 140 C160 98 130 145 75 118 C145 128 190 88 250 118 C305 145 340 95 400 72 Z"
                fill="#050505"
                stroke="#8B0000"
                strokeWidth="1.5"
              />
            </motion.svg>
          </>
        )}

        {/* Venom Eyes Brief Flash */}
        <AnimatePresence>
          {stage === 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 0.9, scale: 1 }}
              exit={{ opacity: 0, scale: 1.15 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center gap-12 sm:gap-20 pointer-events-none z-20"
            >
              <svg viewBox="0 0 120 70" className="w-24 sm:w-36 drop-shadow-[0_0_24px_rgba(255,255,255,0.75)]">
                <path d="M5 10 C38 8 88 25 115 62 C68 64 25 46 5 10 Z" fill="#F5F5F5" />
              </svg>
              <svg
                viewBox="0 0 120 70"
                className="w-24 sm:w-36 scale-x-[-1] drop-shadow-[0_0_24px_rgba(255,255,255,0.75)]"
              >
                <path d="M5 10 C38 8 88 25 115 62 C68 64 25 46 5 10 Z" fill="#F5F5F5" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Central Emblem Stage */}
        <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-8">
            {stage >= 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <ArcReactor size={156} />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, scale: 0.4, rotate: -18 }}
              animate={{ opacity: 1, scale: stage >= 2 ? 0.68 : 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative z-10"
            >
              <SpiderEmblem size={108} color="#E32636" glow />
            </motion.div>
          </div>

          {/* Cinematic Status Text */}
          <AnimatePresence mode="wait">
            <motion.p
              key={stage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className={`font-heading tracking-[0.22em] uppercase ${
                stage === 6
                  ? 'text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#E32636] via-[#D6A84F] to-[#00D9FF]'
                  : stage === 5
                  ? 'text-xl sm:text-3xl font-bold text-[#00D9FF]'
                  : stage === 4
                  ? 'text-xl sm:text-3xl font-bold text-[#F5F5F5]'
                  : 'text-sm sm:text-base font-mono text-[#A6A6B0]'
              }`}
            >
              {messages[stage] ?? messages[messages.length - 1]}
            </motion.p>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="mt-6 w-56 sm:w-72 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(100, ((stage + 1) / 7) * 100)}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#E32636] via-[#D6A84F] to-[#00D9FF]"
            />
          </div>
        </div>

        {/* Skip Intro Button */}
        <button
          onClick={finishIntro}
          className="fixed bottom-8 right-8 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/70 border border-[#E32636]/50 text-[#F5F5F5] hover:bg-[#E32636]/20 hover:border-[#00D9FF] text-xs font-mono tracking-widest uppercase transition-all cursor-pointer"
        >
          <span>Skip Intro</span>
          <FastForward className="w-3.5 h-3.5 text-[#00D9FF]" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
