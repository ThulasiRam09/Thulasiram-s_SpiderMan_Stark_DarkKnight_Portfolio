import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BatmanLogo } from './BatmanLogo';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { profileData } from '../data/portfolioData';
import { 
  Menu, 
  X, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Terminal, 
  FileDown, 
  Zap
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setThemeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setEnabled(next);
    if (next) soundManager.playClick();
  };

  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const isIronMan = theme === 'iron-man';

  const navItems = isIronMan ? [
    { name: 'Stark HQ', href: '#home' },
    { name: 'Protocol', href: '#about' },
    { name: 'Stark Armory', href: '#skills' },
    { name: 'Mark Specs', href: '#projects' },
    { name: 'Mission Logs', href: '#experience' },
    { name: 'Life & Trips', href: '#gallery' },
    { name: 'Telemetry', href: '#coding' },
    { name: 'Comms Link', href: '#contact' },
  ] : isMatrix ? [
    { name: '// ROOT', href: '#home' },
    { name: '// ORIGIN', href: '#about' },
    { name: '// ARSENAL', href: '#skills' },
    { name: '// CASES', href: '#projects' },
    { name: '// LOGS', href: '#experience' },
    { name: '// TRIPS', href: '#gallery' },
    { name: '// METRICS', href: '#coding' },
    { name: '// TERMINAL', href: '#contact' },
  ] : [
    { name: 'Home', href: '#home' },
    { name: 'Origin', href: '#about' },
    { name: 'Arsenal', href: '#skills' },
    { name: 'Case Files', href: '#projects' },
    { name: 'Mission Logs', href: '#experience' },
    { name: 'Life & Trips', href: '#gallery' },
    { name: 'Telemetry', href: '#coding' },
    { name: 'Signal Bat', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    soundManager.playClick();
    setMobileOpen(false);

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.history.pushState) window.history.pushState(null, '', '#home');
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 85;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementPosition - navOffset),
        behavior: 'smooth'
      });
      if (window.history.pushState) window.history.pushState(null, '', href);
    }
  };

  return (
    <header className="fixed top-7 left-0 right-0 z-50 px-3 sm:px-6 py-2 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? isLight
              ? 'bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl py-2 px-4 sm:px-6'
              : isIronMan
              ? 'bg-[#08090D]/95 backdrop-blur-xl border border-[#B5121B]/40 shadow-[0_0_30px_rgba(230,36,41,0.25)] py-2 px-4 sm:px-6'
              : isMatrix
              ? 'bg-[#030704]/95 backdrop-blur-xl border border-[#00FF66]/30 shadow-[0_0_30px_rgba(0,255,102,0.15)] py-2 px-4 sm:px-6'
              : 'bg-[#0E0E0E]/95 backdrop-blur-xl border border-[#292929] shadow-[0_10px_35px_rgba(0,0,0,0.85)] py-2 px-4 sm:px-6'
            : isLight
            ? 'bg-white/70 backdrop-blur-md border border-slate-200/50 py-2.5 px-3 sm:px-5'
            : isIronMan
            ? 'bg-[#08090D]/75 backdrop-blur-md border border-[#B5121B]/30 py-2.5 px-3 sm:px-5'
            : 'bg-black/40 backdrop-blur-md border border-white/5 py-2.5 px-3 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo / Theme Dependent */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group select-none cursor-pointer"
            aria-label="Home"
          >
            {isIronMan ? (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E62429]/20 to-[#B5121B]/40 border border-[#E62429]/60 text-[#E62429] flex items-center justify-center shadow-[0_0_15px_rgba(230,36,41,0.5)] group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5 fill-[#00D9FF] text-[#00D9FF] animate-pulse" />
              </div>
            ) : (
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                isMatrix
                  ? 'bg-[#00FF66]/10 border border-[#00FF66]/40 text-[#00FF66]'
                  : isLight
                  ? 'bg-amber-100 border border-amber-300 text-amber-700'
                  : 'bg-[#F5C518]/15 border border-[#F5C518]/40 text-[#F5C518]'
              }`}>
                <BatmanLogo size={24} glow={!isLight} />
              </div>
            )}

            <div className="flex flex-col">
              <span className={`text-sm sm:text-base font-heading font-black tracking-wider leading-none uppercase ${
                isLight ? 'text-slate-900' : isIronMan ? 'text-white group-hover:text-[#D6A84F] transition-colors' : 'text-white'
              }`}>
                {isIronMan ? 'STARK INDUSTRIES' : 'THULASIRAM'}
              </span>
              <span className={`text-[10px] font-mono leading-tight tracking-widest ${
                isIronMan 
                  ? 'text-[#00D9FF]' 
                  : isMatrix 
                  ? 'text-[#00FF66]' 
                  : isLight
                  ? 'text-amber-700 font-semibold'
                  : 'text-[#F5C518]'
              }`}>
                {isIronMan ? 'J.A.R.V.I.S. ONLINE' : isMatrix ? 'BATCOMPUTER_DEV' : 'DARK_KNIGHT_DEV'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium tracking-wider uppercase transition-all cursor-pointer ${
                  isLight
                    ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                    : isIronMan
                    ? 'text-[#B8B8C2] hover:text-[#D6A84F] hover:bg-[#E62429]/10'
                    : isMatrix
                    ? 'text-slate-400 hover:text-[#00FF66] hover:bg-[#00FF66]/10'
                    : 'text-slate-400 hover:text-[#F5C518] hover:bg-white/5'
                }`}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Tactical Controls & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className={`p-2 rounded-xl border transition-all ${
                soundEnabled
                  ? isIronMan
                    ? 'bg-[#E62429]/20 border-[#E62429] text-[#00D9FF]'
                    : isMatrix
                    ? 'bg-[#00FF66]/20 border-[#00FF66] text-[#00FF66]'
                    : 'bg-[#F5C518]/20 border-[#F5C518] text-[#F5C518]'
                  : isLight
                  ? 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
              title={soundEnabled ? 'Mute Audio' : 'Enable Batcave SFX'}
              aria-label="Toggle sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Theme Selector Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
                className={`p-2 rounded-xl border flex items-center gap-1.5 transition-all ${
                  isIronMan
                    ? 'bg-[#1A080B] border-[#B5121B] text-[#D6A84F] shadow-[0_0_12px_rgba(230,36,41,0.3)]'
                    : isMatrix
                    ? 'bg-[#00FF66]/10 border-[#00FF66]/40 text-[#00FF66]'
                    : isLight
                    ? 'bg-amber-100 border-amber-300 text-amber-800'
                    : 'bg-[#171717] border-[#292929] text-[#F5C518]'
                }`}
                title="Switch Theme Experience"
                aria-label="Theme switcher"
              >
                {isIronMan ? (
                  <Zap className="w-4 h-4 text-[#00D9FF]" />
                ) : isMatrix ? (
                  <Terminal className="w-4 h-4 text-[#00FF66]" />
                ) : isLight ? (
                  <Sun className="w-4 h-4 text-amber-600" />
                ) : (
                  <Moon className="w-4 h-4 text-[#F5C518]" />
                )}
                <span className="text-[10px] font-mono font-bold uppercase hidden md:inline">
                  {isIronMan ? 'Stark' : isMatrix ? 'Matrix' : isLight ? 'Light' : 'Batman'}
                </span>
              </button>

              <AnimatePresence>
                {themeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute right-0 mt-2 w-48 rounded-2xl p-2 shadow-2xl border z-50 text-xs font-mono ${
                      isLight
                        ? 'bg-white border-slate-200 text-slate-800'
                        : isIronMan
                        ? 'bg-[#08090D] border-[#B5121B] text-white shadow-[0_0_25px_rgba(230,36,41,0.35)]'
                        : 'bg-[#111111] border-[#292929] text-white'
                    }`}
                  >
                    <button
                      onClick={() => {
                        setTheme('gotham-night');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2 transition-colors ${
                        theme === 'gotham-night' ? 'bg-[#F5C518]/20 text-[#F5C518] font-bold' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5 text-[#F5C518]" />
                      <span>Batman Mode</span>
                    </button>

                    <button
                      onClick={() => {
                        setTheme('iron-man');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2 transition-colors ${
                        theme === 'iron-man' ? 'bg-[#00D9FF]/20 text-[#00D9FF] font-bold' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5 text-[#00D9FF]" />
                      <span>Iron Man (Stark)</span>
                    </button>

                    <button
                      onClick={() => {
                        setTheme('batcomputer');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2 transition-colors ${
                        theme === 'batcomputer' ? 'bg-[#00FF66]/20 text-[#00FF66] font-bold' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <Terminal className="w-3.5 h-3.5 text-[#00FF66]" />
                      <span>Matrix Mode</span>
                    </button>

                    <button
                      onClick={() => {
                        setTheme('gotham-day');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2 transition-colors ${
                        theme === 'gotham-day' ? 'bg-amber-500/20 text-amber-700 font-bold' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5 text-amber-500" />
                      <span>Light Mode</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resume Button */}
            <a
              href={profileData.resumeDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider font-sans transition-all cursor-pointer ${
                isIronMan
                  ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white hover:brightness-110 shadow-[0_0_15px_rgba(230,36,41,0.5)] border border-[#E62429]'
                  : isMatrix
                  ? 'bg-[#00FF66] text-black font-mono hover:bg-[#33ff85] shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                  : isLight
                  ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md'
                  : 'bg-batman-gold text-gotham-bg hover:bg-batman-yellow shadow-batman'
              }`}
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-xl border ${
                isLight 
                  ? 'bg-slate-100 text-slate-700 border-slate-300' 
                  : isIronMan 
                  ? 'bg-[#1A080B] text-slate-200 border-[#B5121B]/40' 
                  : 'bg-white/[0.05] text-slate-300 hover:text-white border-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden mt-3 pt-3 border-t flex flex-col gap-1.5 overflow-hidden font-mono ${
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3 py-2 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    isLight 
                      ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-900' 
                      : isIronMan 
                      ? 'text-[#B8B8C2] hover:bg-[#E62429]/15 hover:text-[#D6A84F]' 
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </a>
              ))}

              <div className="pt-2 mt-1 border-t border-white/10 sm:hidden">
                <a
                  href={profileData.resumeDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 ${
                    isIronMan
                      ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white'
                      : isMatrix
                      ? 'bg-[#00FF66] text-black'
                      : isLight
                      ? 'bg-amber-600 text-white'
                      : 'bg-batman-gold text-black'
                  }`}
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
