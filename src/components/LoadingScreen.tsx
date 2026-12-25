import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Terminal, Sun } from 'lucide-react';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';

interface LoadingScreenProps {
  onComplete: () => void;
}

const spiderLogs = [
  'INITIALIZING SPIDER-VERSE...',
  'SPINNING QUANTUM WEB LINKS...',
  'LOADING JAVA & SPRING BOOT SYSTEMS...',
  'MULTIVERSE CONNECTION ESTABLISHED.',
  "WELCOME TO THULASIRAM'S PORTFOLIO.",
];

const gothamLogs = [
  'INITIALIZING BATCOMPUTER SYSTEM KERNEL...',
  'CONNECTING TO WAYNE ENTERPRISES SECURE SATELLITE...',
  'LOADING JAVA CORE RUNTIME & SPRING BOOT CLUSTERS...',
  'MOUNTING ACID-COMPLIANT MYSQL REPOSITORIES...',
  'DECRYPTING 8 CLASSIFIED GOTHAM CASE FILES...',
  'SYSTEM ARMED. ACCESS GRANTED TO THULASIRAM.',
];

const starkLogs = [
  'INITIALIZING J.A.R.V.I.S. NEURAL CORE...',
  'CONNECTING TO STARK INDUSTRIES SATELLITE NETWORK...',
  'CALIBRATING MARK 85 NANOTECH ARMOR & JAVA CLUSTERS...',
  'LOADING STARK ENGINEERING PROTOCOLS...',
  'J.A.R.V.I.S. ONLINE. WELCOME BACK, THULASIRAM.',
];

const matrixLogs = [
  'BOOTING MATRIX TERMINAL NODE 0x09...',
  'DECRYPTING JAVA & MYSQL STREAMS...',
  'ACCESS GRANTED. WELCOME, THULASIRAM.',
];

const lightLogs = [
  'LOADING PORTFOLIO INTERFACE...',
  'PREPARING PROJECTS & CASE FILES...',
  "WELCOME TO THULASIRAM'S PORTFOLIO.",
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const { theme } = useTheme();
  const isSpider = theme === 'spider-verse';
  const isIronMan = theme === 'iron-man';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

  const bootLogs = isSpider
    ? spiderLogs
    : isIronMan
    ? starkLogs
    : isMatrix
    ? matrixLogs
    : isLight
    ? lightLogs
    : gothamLogs;

  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 350);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 5;
        return next > 100 ? 100 : next;
      });
    }, 45);

    const logTimer = setInterval(() => {
      setLogIndex((prev) => (prev < bootLogs.length - 1 ? prev + 1 : prev));
    }, 320);

    const handleKey = () => onComplete();
    window.addEventListener('keydown', handleKey, { once: true });

    return () => {
      clearInterval(timer);
      clearInterval(logTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete, bootLogs.length]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden ${
        isSpider
          ? 'bg-[#071026]'
          : isIronMan
          ? 'bg-[#08090D]'
          : isMatrix
          ? 'bg-[#020703]'
          : isLight
          ? 'bg-[#F8FAFC]'
          : 'bg-[#050505]'
      }`}
    >
      {/* Spreading Spider Web SVG (Spider-Man mode only) */}
      {isSpider && (
        <motion.svg
          viewBox="0 0 800 800"
          className="absolute w-[115vmax] h-[115vmax] max-w-none pointer-events-none opacity-25"
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.25 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          aria-hidden="true"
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
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            );
          })}
          {[90, 170, 260, 350].map((r) => (
            <circle
              key={r}
              cx="400"
              cy="400"
              r={r}
              fill="none"
              stroke="#E11D48"
              strokeWidth="1"
              strokeDasharray="16 12"
            />
          ))}
        </motion.svg>
      )}

      {/* Center Ambient Glow */}
      <div
        className={`absolute w-[420px] h-[420px] rounded-full blur-[90px] pointer-events-none ${
          isSpider
            ? 'bg-gradient-radial from-[#E11D48]/30 via-[#2563EB]/20 to-transparent animate-pulse'
            : isIronMan
            ? 'bg-gradient-radial from-[#00D9FF]/25 via-[#E62429]/15 to-transparent animate-pulse'
            : isMatrix
            ? 'bg-gradient-radial from-[#00FF66]/20 via-[#00FF66]/5 to-transparent animate-bat-glow'
            : isLight
            ? 'bg-gradient-radial from-orange-400/20 to-transparent'
            : 'bg-gradient-radial from-[#F5C518]/20 via-[#D4A900]/5 to-transparent animate-bat-glow'
        }`}
      />

      {/* Main Animated Emblem */}
      <motion.div
        initial={{ scale: 0.55, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 mb-8"
      >
        {isSpider ? (
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border-2 border-[#E11D48]/80 bg-[#0D1B3D]/90 flex items-center justify-center shadow-[0_0_70px_rgba(225,29,72,0.55)]">
            <div className="absolute inset-2 rounded-full border border-dashed border-[#3B82F6]/80 animate-spin-slow" />
            <SpiderEmblem size={76} color="#E11D48" glow />
          </div>
        ) : isIronMan ? (
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-[#00D9FF]/60 bg-[#08090D] flex items-center justify-center shadow-[0_0_60px_rgba(0,217,255,0.45)] relative">
            <div className="absolute inset-2 rounded-full border border-dashed border-[#E62429]/70 animate-spin-slow" />
            <Zap className="w-14 h-14 text-[#00D9FF] fill-[#00D9FF] drop-shadow-[0_0_20px_#00D9FF] animate-pulse" />
          </div>
        ) : isMatrix ? (
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-[#00FF66]/50 bg-[#030704] flex items-center justify-center shadow-[0_0_60px_rgba(0,255,102,0.3)]">
            <Terminal className="w-14 h-14 text-[#00FF66]" />
          </div>
        ) : isLight ? (
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-orange-400 bg-white flex items-center justify-center shadow-xl">
            <Sun className="w-14 h-14 text-orange-500" />
          </div>
        ) : (
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-[#F5C518]/40 bg-[#0A0A0A] flex items-center justify-center shadow-[0_0_60px_rgba(245,197,24,0.35)]">
            <BatmanLogo size={80} className="text-[#F5C518]" glow />
          </div>
        )}
      </motion.div>

      {/* Title & Logs */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="relative z-10 max-w-md w-full"
      >
        <h1
          className={`text-2xl sm:text-3xl font-heading font-black tracking-widest mb-2 uppercase ${
            isLight ? 'text-[#111111]' : 'text-white'
          }`}
        >
          {isSpider ? (
            <>
              SPIDER-MAN <span className="text-[#E11D48]">EARTH-616</span>
            </>
          ) : isIronMan ? (
            <>
              STARK OS <span className="text-[#E62429]">MARK 85</span>
            </>
          ) : isMatrix ? (
            <>
              MATRIX <span className="text-[#00FF66]">MAINFRAME</span>
            </>
          ) : isLight ? (
            <>
              THULASIRAM <span className="text-orange-500">PORTFOLIO</span>
            </>
          ) : (
            <>
              BATCOMPUTER <span className="text-[#F5C518]">OS v4.9</span>
            </>
          )}
        </h1>

        <p
          className={`font-mono text-xs tracking-widest mb-6 h-5 ${
            isSpider
              ? 'text-[#60A5FA]'
              : isIronMan
              ? 'text-[#00D9FF]'
              : isMatrix
              ? 'text-[#00FF66]'
              : isLight
              ? 'text-orange-600'
              : 'text-[#F5C518]'
          }`}
        >
          {bootLogs[logIndex]}
        </p>

        {/* Progress Bar */}
        <div
          className={`w-full rounded-full h-2 overflow-hidden border mb-3 ${
            isLight ? 'bg-slate-200 border-slate-300' : 'bg-[#171717] border-white/10'
          }`}
        >
          <motion.div
            className={`h-full rounded-full ${
              isSpider
                ? 'bg-gradient-to-r from-[#2563EB] via-[#E11D48] to-white shadow-[0_0_16px_#E11D48]'
                : isIronMan
                ? 'bg-gradient-to-r from-[#E62429] via-[#D6A84F] to-[#00D9FF] shadow-[0_0_15px_#00D9FF]'
                : isMatrix
                ? 'bg-gradient-to-r from-[#05A344] via-[#00FF66] to-white shadow-[0_0_15px_#00FF66]'
                : isLight
                ? 'bg-gradient-to-r from-orange-400 to-orange-600'
                : 'bg-gradient-to-r from-[#D4A900] via-[#F5C518] to-white shadow-[0_0_15px_#F5C518]'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span>
            {isSpider
              ? 'SPIDER_VERSE_SYSTEMS'
              : isIronMan
              ? 'STARK_INDUSTRIES'
              : 'THULASIRAM_SYSTEMS'}
          </span>
          <span
            className={`font-bold ${
              isSpider
                ? 'text-[#E11D48]'
                : isIronMan
                ? 'text-[#D6A84F]'
                : isMatrix
                ? 'text-[#00FF66]'
                : isLight
                ? 'text-orange-600'
                : 'text-[#F5C518]'
            }`}
          >
            {progress}%
          </span>
        </div>
      </motion.div>

      <button
        onClick={onComplete}
        className={`absolute bottom-8 text-[11px] font-mono text-slate-500 transition-colors tracking-widest uppercase cursor-pointer ${
          isSpider
            ? 'hover:text-[#60A5FA]'
            : isIronMan
            ? 'hover:text-[#00D9FF]'
            : isMatrix
            ? 'hover:text-[#00FF66]'
            : isLight
            ? 'hover:text-orange-600'
            : 'hover:text-[#F5C518]'
        }`}
      >
        [ CLICK OR PRESS ANY KEY TO SKIP ]
      </button>
    </motion.div>
  );
};
