import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BatmanLogo } from './BatmanLogo';

interface LoadingScreenProps {
  onComplete: () => void;
}

const bootLogs = [
  "INITIALIZING BATCOMPUTER SYSTEM KERNEL...",
  "CONNECTING TO WAYNE ENTERPRISES SECURE SATELLITE...",
  "LOADING JAVA CORE RUNTIME & SPRING BOOT CLUSTERS...",
  "MOUNTING ACID-COMPLIANT MYSQL REPOSITORIES...",
  "DECRYPTING 7 CLASSIFIED GOTHAM CASE FILES...",
  "SYSTEM ARMED. ACCESS GRANTED TO THULASIRAM."
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 45);

    const logTimer = setInterval(() => {
      setLogIndex((prev) => (prev < bootLogs.length - 1 ? prev + 1 : prev));
    }, 280);

    return () => {
      clearInterval(timer);
      clearInterval(logTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[99999] bg-[#050505] flex flex-col items-center justify-center p-6 text-center select-none"
    >
      {/* Bat-Signal Glow in Center */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-radial from-[#F5C518]/20 via-[#D4A900]/5 to-transparent blur-[80px] pointer-events-none animate-bat-glow" />

      {/* Main Animated Emblem */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mb-8"
      >
        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-[#F5C518]/40 bg-[#0A0A0A] flex items-center justify-center shadow-[0_0_60px_rgba(245,197,24,0.35)]">
          <BatmanLogo size={80} className="text-[#F5C518]" glow />
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 max-w-md w-full"
      >
        <h1 className="text-2xl sm:text-3xl font-heading font-black tracking-widest text-white mb-2 uppercase">
          BATCOMPUTER <span className="text-[#F5C518]">OS v4.9</span>
        </h1>

        <p className="font-mono text-xs text-[#F5C518] tracking-widest mb-6 h-5">
          {bootLogs[logIndex]}
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-[#171717] rounded-full h-2 overflow-hidden border border-[#292929] mb-3">
          <motion.div
            className="h-full bg-gradient-to-r from-[#D4A900] via-[#F5C518] to-white rounded-full shadow-[0_0_15px_#F5C518]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span>THULASIRAM_SYSTEMS</span>
          <span className="text-[#F5C518] font-bold">{progress}%</span>
        </div>
      </motion.div>

      {/* Skip button at bottom */}
      <button
        onClick={onComplete}
        className="absolute bottom-8 text-[11px] font-mono text-slate-500 hover:text-[#F5C518] transition-colors tracking-widest uppercase cursor-pointer"
      >
        [ CLICK OR PRESS ANY KEY TO SKIP ]
      </button>
    </motion.div>
  );
};
