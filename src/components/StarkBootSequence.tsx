import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArcReactor } from './ArcReactor';
import { Zap, Shield, Sparkles, X } from 'lucide-react';
import { soundManager } from '../utils/SoundManager';

interface StarkBootSequenceProps {
  onComplete: () => void;
}

export const StarkBootSequence: React.FC<StarkBootSequenceProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    soundManager.playBatSignal();

    const t1 = setTimeout(() => setStep(1), 600);
    const t2 = setTimeout(() => setStep(2), 1400);
    const t3 = setTimeout(() => setStep(3), 2200);
    const t4 = setTimeout(() => onComplete(), 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05080D]/95 backdrop-blur-2xl text-white select-none overflow-hidden"
    >
      {/* Background Holographic HUD Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,217,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Skip button in top right */}
      <button
        onClick={onComplete}
        className="absolute top-6 right-6 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#00D9FF] hover:text-black text-xs font-mono tracking-widest uppercase transition-all z-20 flex items-center gap-1.5"
      >
        <span>SKIP</span>
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Center Cinematic Arc Reactor Core */}
      <div className="relative mb-10 z-10 flex items-center justify-center">
        <ArcReactor size={220} interactive={false} />
      </div>

      {/* Sequence Narrative Text */}
      <div className="text-center z-10 space-y-3 font-mono">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs tracking-[0.4em] uppercase text-[#E62429] font-black"
        >
          STARK INDUSTRIES
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
          className="text-[11px] tracking-[0.25em] text-[#D6A84F] uppercase font-bold"
        >
          ADVANCED TECHNOLOGY DIVISION // MARK 85
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 2 ? 1 : 0 }}
          className="text-sm sm:text-base font-bold tracking-wider text-[#00D9FF]"
        >
          {step === 2 && "SYSTEM INITIALIZATION... PROTOCOL ACTIVATED"}
          {step >= 3 && "WELCOME BACK, THULASIRAM. J.A.R.V.I.S. ONLINE."}
        </motion.div>

        {/* Progress bar */}
        <div className="w-56 h-1 rounded-full bg-slate-800 mx-auto overflow-hidden mt-4">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.8, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-[#E62429] via-[#D6A84F] to-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
          />
        </div>
      </div>
    </motion.div>
  );
};
