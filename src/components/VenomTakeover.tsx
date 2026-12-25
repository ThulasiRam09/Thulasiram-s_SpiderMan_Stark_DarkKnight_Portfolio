import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { Flame, RotateCcw } from 'lucide-react';

export const VenomTakeover: React.FC = () => {
  const { isSymbioteActive, setIsSymbioteActive } = useTheme();
  const [pulseBanner, setPulseBanner] = useState(false);

  const handleToggleSymbiote = () => {
    soundManager.playBatSignal();
    const next = !isSymbioteActive;
    setIsSymbioteActive(next);
    if (next) {
      setPulseBanner(true);
      setTimeout(() => setPulseBanner(false), 2600);
    }
  };

  return (
    <section
      id="venom"
      className={`py-24 relative overflow-hidden transition-colors duration-700 ${
        isSymbioteActive ? 'bg-[#050505]' : ''
      }`}
    >
      {/* Blood-red radial atmosphere */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
          isSymbioteActive ? 'opacity-100' : 'opacity-65'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 25% 50%, rgba(139,0,0,0.34) 0%, rgba(5,5,5,0.92) 58%, transparent 100%)',
        }}
      />

      {/* Organic Symbiote Tendrils from Edges */}
      <motion.svg
        viewBox="0 0 360 260"
        initial={{ x: -80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 0.9 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute top-0 left-0 w-56 sm:w-80 pointer-events-none animate-tendril-sway"
        aria-hidden="true"
      >
        <path
          d="M0 0 C55 25 85 15 140 60 C180 92 225 48 275 88 C215 95 170 120 125 100 C80 80 55 150 0 190 Z"
          fill="#050505"
          stroke="#8B0000"
          strokeWidth="1.5"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 360 260"
        initial={{ x: 80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 0.9 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute bottom-0 right-0 w-56 sm:w-80 pointer-events-none animate-tendril-sway"
        aria-hidden="true"
      >
        <path
          d="M360 260 C305 225 270 245 210 195 C165 158 135 205 85 165 C150 165 190 135 240 160 C285 182 325 115 360 80 Z"
          fill="#050505"
          stroke="#8B0000"
          strokeWidth="1.5"
        />
      </motion.svg>

      {/* Flash message on activation */}
      <AnimatePresence>
        {pulseBanner && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-28 left-1/2 -translate-x-1/2 z-[10050] px-6 py-3 rounded-2xl bg-[#050505]/95 border border-[#8B0000] shadow-[0_0_40px_rgba(227,38,54,0.6)] font-heading tracking-[0.2em] text-lg uppercase text-[#F5F5F5] pointer-events-none"
          >
            WE ARE <span className="text-[#E32636]">VENOM.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Artwork Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#8B0000]/70 bg-[#050505] shadow-[0_0_55px_rgba(139,0,0,0.5)] group">
              <img
                src="/assets/marvel/venom/venom-vs-spiderman.jpg"
                alt="Venom symbiote confronting Spider-Man"
                className={`w-full aspect-[4/5] object-cover object-center transition-transform duration-700 ${
                  isSymbioteActive ? 'scale-105 contrast-125 saturate-125' : 'group-hover:scale-105'
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30 pointer-events-none" />
              {/* Stylized Venom eyes subtle watermark */}
              <div className="absolute top-5 right-5 flex items-center gap-2 opacity-80 pointer-events-none">
                <svg viewBox="0 0 80 44" className="w-8 drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">
                  <path d="M4 6 C26 4 58 16 76 40 C44 42 18 30 4 6 Z" fill="#F5F5F5" />
                </svg>
                <svg viewBox="0 0 80 44" className="w-8 scale-x-[-1] drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">
                  <path d="M4 6 C26 4 58 16 76 40 C44 42 18 30 4 6 Z" fill="#F5F5F5" />
                </svg>
              </div>
              <div className="absolute bottom-4 left-4 right-4 font-mono text-[10px] tracking-widest uppercase text-[#BFC7D5]">
                {isSymbioteActive ? 'SYMBIOTE BOND: ACTIVE (100%)' : 'SUBJECT: SYMBIOTE // EARTH-616'}
              </div>
            </div>
          </motion.div>

          {/* Narrative Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-5 border bg-[#8B0000]/20 border-[#8B0000]/60 text-[#F5F5F5]">
              <Flame className="w-3.5 h-3.5 text-[#E32636]" />
              <span>SYMBIOTE TAKEOVER PROTOCOL</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-heading font-black uppercase tracking-tight text-[#F5F5F5] leading-[0.95] mb-5">
              THE DARK SIDE OF{' '}
              <span className="text-[#E32636] drop-shadow-[0_0_24px_rgba(139,0,0,0.85)]">
                THE MULTIVERSE.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#A6A6B0] leading-relaxed mb-6 max-w-2xl">
              Just like the symbiote adapts to its host, resilient backend software adapts under heavy load, unexpected edge cases, and production failures. Toggle the symbiote mode below to intensify the crimson lighting across the portfolio — or return to normal mode anytime.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleToggleSymbiote}
                className={`px-7 py-4 rounded-xl font-heading font-black text-base uppercase tracking-wider transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer ${
                  isSymbioteActive
                    ? 'bg-[#171717] border border-[#00D9FF]/60 text-[#00D9FF] hover:bg-[#00D9FF]/15'
                    : 'bg-gradient-to-r from-[#8B0000] to-[#E32636] border border-[#E32636] text-[#F5F5F5] shadow-[0_0_30px_rgba(139,0,0,0.65)] hover:shadow-[0_0_45px_rgba(227,38,54,0.8)] hover:scale-105'
                }`}
              >
                {isSymbioteActive ? (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>RETURN TO NORMAL MODE</span>
                  </>
                ) : (
                  <>
                    <Flame className="w-5 h-5" />
                    <span>UNLEASH THE SYMBIOTE</span>
                  </>
                )}
              </button>

              <span className="text-xs font-mono text-[#A6A6B0]">
                {isSymbioteActive ? 'STATUS: SYMBIOTE OVERRIDE' : 'STATUS: CONTAINED'}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
