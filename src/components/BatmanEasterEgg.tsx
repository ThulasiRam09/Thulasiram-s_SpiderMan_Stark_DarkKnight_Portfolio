import React, { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BatmanLogo, BatSignalSpotlight } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { soundManager } from '../utils/SoundManager';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { X, Shield } from 'lucide-react';

export const BatmanEasterEgg: React.FC = () => {
  const [typed, setTyped] = useState<string>('');
  const [mode, setMode] = useState<'batman' | 'spiderman' | null>(null);

  const handleClose = useCallback(() => setMode(null), []);
  useModalBehavior(!!mode, handleClose);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const char = e.key.toLowerCase();
      if (/^[a-z]$/.test(char)) {
        const next = (typed + char).slice(-9);
        setTyped(next);

        if (next.endsWith('batman')) {
          setMode('batman');
          soundManager.playEasterEggSound();
          soundManager.playBatSignalSound();
        } else if (next.endsWith('spiderman')) {
          setMode('spiderman');
          soundManager.playEasterEggSound();
          soundManager.playBatSignalSound();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [typed]);

  if (typeof document === 'undefined') return null;

  const isSpider = mode === 'spiderman';

  return createPortal(
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[10050] flex items-center justify-center bg-[#040406]/95 backdrop-blur-xl p-6 overscroll-none"
          role="dialog"
          aria-modal="true"
        >
          {!isSpider && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <BatSignalSpotlight className="scale-125 opacity-70" />
            </div>
          )}

          <motion.div
            initial={{ scale: 0.85, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative z-10 max-w-lg w-full rounded-3xl p-8 text-center border-2 ${
              isSpider
                ? 'bg-gradient-to-br from-[#0D1B3D] to-[#071026] border-[#E11D48] shadow-[0_0_90px_rgba(37,99,235,0.45)]'
                : 'bg-[#111111] border-[#F5C518] shadow-[0_0_100px_rgba(245,197,24,0.4)]'
            }`}
          >
            <button
              onClick={handleClose}
              className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 border flex items-center justify-center transition-all hover:scale-110 cursor-pointer ${
                isSpider
                  ? 'border-[#3B82F6]/70 hover:bg-[#E11D48] text-[#E2E8F0]'
                  : 'border-[#F5C518]/60 hover:bg-[#F5C518] hover:text-black text-[#F5C518]'
              }`}
              aria-label="Close"
              title="Close (ESC)"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 flex justify-center">
              <div className={`w-20 h-20 rounded-full border flex items-center justify-center ${
                isSpider
                  ? 'bg-[#2563EB]/20 border-[#3B82F6]/60 shadow-[0_0_30px_rgba(225,29,72,0.45)]'
                  : 'bg-[#F5C518]/15 border-[#F5C518]/40 animate-bat-pulse'
              }`}>
                {isSpider ? (
                  <SpiderEmblem size={46} color="#E11D48" glow />
                ) : (
                  <BatmanLogo size={48} className="text-[#F5C518]" glow />
                )}
              </div>
            </div>

            <span className={`inline-block text-[11px] font-mono font-bold tracking-[0.3em] uppercase mb-2 ${
              isSpider ? 'text-[#60A5FA]' : 'text-[#F5C518]'
            }`}>
              {isSpider ? 'SPIDEY-SENSE TINGLING' : 'CLASSIFIED ACCESS UNLOCKED'}
            </span>

            {isSpider ? (
              <h2 className="text-3xl sm:text-4xl font-heading font-black tracking-wider text-white mb-4">
                "WITH GREAT POWER COMES <br />
                <span className="text-[#E11D48]">GREAT RESPONSIBILITY."</span>
              </h2>
            ) : (
              <h2 className="text-3xl sm:text-4xl font-heading font-black tracking-wider text-white mb-4">
                "I AM VENGEANCE. I AM THE NIGHT. <br />
                <span className="text-[#F5C518]">I AM THULASIRAM."</span>
              </h2>
            )}

            <p className="text-sm text-slate-300 leading-relaxed font-sans mb-8">
              {isSpider
                ? 'You triggered the Queens, New York secret protocol! Dedicated to building clean Java backend systems and helping users across the web — one commit at a time.'
                : 'You found the Wayne Enterprises secret protocol! Dedicated to engineering bulletproof Java backend microservices and architecting high-stakes software systems with relentless Dark Knight focus.'}
            </p>

            <button
              onClick={handleClose}
              className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all hover:scale-105 ${
                isSpider
                  ? 'text-white bg-gradient-to-r from-[#E11D48] to-[#2563EB] shadow-lg shadow-[#2563EB]/30'
                  : 'text-black bg-[#F5C518] hover:bg-[#D4A900] shadow-lg shadow-[#F5C518]/30'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>{isSpider ? 'RETURN TO QUEENS' : 'RETURN TO GOTHAM'}</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
