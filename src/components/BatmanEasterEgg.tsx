import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BatmanLogo, BatSignalSpotlight } from './BatmanLogo';
import { soundManager } from '../utils/SoundManager';
import { X, Shield } from 'lucide-react';

export const BatmanEasterEgg: React.FC = () => {
  const [typed, setTyped] = useState<string>('');
  const [triggered, setTriggered] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when user is typing in form inputs
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const char = e.key.toLowerCase();
      if (/^[a-z]$/.test(char)) {
        const next = (typed + char).slice(-6);
        setTyped(next);

        if (next === 'batman') {
          setTriggered(true);
          soundManager.playEasterEggSound();
          soundManager.playBatSignalSound();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [typed]);

  return (
    <AnimatePresence>
      {triggered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/95 backdrop-blur-xl p-6"
        >
          {/* Bat-Signal Glow in Background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <BatSignalSpotlight className="scale-125 opacity-70" />
          </div>

          <motion.div
            initial={{ scale: 0.8, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="relative z-10 max-w-lg w-full bg-[#111111] border-2 border-[#F5C518] rounded-3xl p-8 text-center shadow-[0_0_100px_rgba(245,197,24,0.4)]"
          >
            <button
              onClick={() => setTriggered(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-[#F5C518] hover:text-black text-slate-400 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-[#F5C518]/15 border border-[#F5C518]/40 flex items-center justify-center animate-bat-pulse">
                <BatmanLogo size={48} className="text-[#F5C518]" glow />
              </div>
            </div>

            <span className="inline-block text-[11px] font-mono font-bold tracking-[0.3em] uppercase text-[#F5C518] mb-2">
              CLASSIFIED ACCESS UNLOCKED
            </span>

            <h2 className="text-3xl sm:text-4xl font-heading font-black tracking-wider text-white mb-4">
              "I AM VENGEANCE. I AM THE NIGHT. <br />
              <span className="text-[#F5C518]">I AM THULASIRAM."</span>
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed font-sans mb-8">
              You found the Wayne Enterprises secret protocol! Dedicated to engineering bulletproof Java backend microservices and architecting high-stakes software systems with relentless Dark Knight focus.
            </p>

            <button
              onClick={() => setTriggered(false)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs tracking-wider uppercase text-black bg-[#F5C518] hover:bg-[#D4A900] shadow-lg shadow-[#F5C518]/30 transition-all hover:scale-105"
            >
              <Shield className="w-4 h-4" />
              <span>RETURN TO GOTHAM</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
