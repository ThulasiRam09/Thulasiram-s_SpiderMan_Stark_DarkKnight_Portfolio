import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ShieldAlert, X } from 'lucide-react';
import { soundManager } from '../utils/SoundManager';
import { useModalBehavior } from '../hooks/useModalBehavior';

export const UltronProtocol: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [keyBuffer, setKeyBuffer] = useState('');

  const handleClose = useCallback(() => setIsActive(false), []);
  useModalBehavior(isActive, handleClose);

  // Listen for typing "ULTRON"
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // ignore input/textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      const char = e.key.toUpperCase();
      if (/^[A-Z]$/.test(char)) {
        const next = (keyBuffer + char).slice(-6);
        setKeyBuffer(next);

        if (next === 'ULTRON') {
          soundManager.playBatSignal();
          setIsActive(true);
          setKeyBuffer('');
          setTimeout(() => setIsActive(false), 4000);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyBuffer]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[10050] flex flex-col items-center justify-center bg-[#0B0204]/95 backdrop-blur-2xl text-red-500 font-mono select-none overflow-hidden overscroll-none"
          role="dialog"
          aria-modal="true"
        >
          {/* Scanning red laser line */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(230,36,41,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(230,36,41,0.1)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-1 bg-red-600 shadow-[0_0_20px_#FF0000] animate-scanline" />

          {/* Close button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className="fixed top-6 right-6 z-[10055] w-11 h-11 rounded-full bg-red-950/80 border border-red-500 text-red-300 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
            aria-label="Close Ultron alert"
            title="Close (ESC)"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Center Ultron Emblem */}
          <div className="relative w-40 h-40 rounded-full border-4 border-red-600/70 flex items-center justify-center bg-red-950/40 shadow-[0_0_60px_rgba(230,36,41,0.8)] mb-8">
            <ShieldAlert className="w-20 h-20 text-red-500 animate-pulse" />
            <div className="absolute inset-0 rounded-full border border-dashed border-red-400 animate-spin-slow" />
          </div>

          <div className="text-center space-y-2 z-10 px-4">
            <div className="text-2xl sm:text-4xl font-black tracking-[0.3em] uppercase text-red-500 animate-pulse">
              ULTRON PROTOCOL INITIALIZED
            </div>
            <p className="text-xs sm:text-sm tracking-widest text-red-300">
              SYSTEM SECURITY SCAN IN PROGRESS... PEACE IN OUR TIME.
            </p>
            <div className="text-[10px] text-red-400/80 pt-4">
              [THULASIRAM BACKEND DEFENSE SYSTEMS ACTIVE • RESTORING STARK PROTOCOLS...]
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
