import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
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
  const [activeSection, setActiveSection] = useState<string>('home');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const manualNavLockUntil = useRef<number>(0);

  useEffect(() => {
    const trackedIds = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'coding', 'gallery', 'contact', 'spiderverse'];
    const mapToNavId = (id: string) => (id === 'education' ? 'experience' : id);

    let rafId: number | null = null;

    const detectActiveSection = () => {
      if (Date.now() < manualNavLockUntil.current) return;

      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 25);

      if (scrollTop < 100) {
        setActiveSection('home');
        return;
      }

      // Near bottom of page -> contact
      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
        return;
      }

      // Trigger point below sticky navbar (~35% down viewport, min 140px)
      const triggerLine = Math.max(150, window.innerHeight * 0.35);
      let current = 'home';

      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine && rect.bottom > 100) {
          current = mapToNavId(id);
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        detectActiveSection();
        rafId = null;
      });
    };

    // IntersectionObserver to complement scroll detection on layout/section transitions
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualNavLockUntil.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && window.scrollY >= 100) {
          detectActiveSection();
        }
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    trackedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleCustomNavigate = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) {
        manualNavLockUntil.current = Date.now() + 750;
        setActiveSection(mapToNavId(detail));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('portfolio-navigate', handleCustomNavigate);
    detectActiveSection();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('portfolio-navigate', handleCustomNavigate);
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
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
  const isSpider = theme === 'spider-verse';

  const navItems = isSpider ? [
    { name: 'Home', href: '#home' },
    { name: 'Origin', href: '#about' },
    { name: 'Web Lab', href: '#skills' },
    { name: 'Case Files', href: '#projects' },
    { name: 'Mission Logs', href: '#experience' },
    { name: 'Life & Trips', href: '#gallery' },
    { name: 'Telemetry', href: '#coding' },
    { name: 'Web Signal', href: '#contact' },
    { name: 'Universes', href: '#spiderverse' },
  ] : isIronMan ? [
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

    const targetId = href.replace('#', '');
    manualNavLockUntil.current = Date.now() + 750;
    setActiveSection(targetId);

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.history.pushState) window.history.pushState(null, '', '#home');
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 92;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementPosition - navOffset),
        behavior: 'smooth'
      });
      if (window.history.pushState) window.history.pushState(null, '', href);
    }
  };

  return (
    <header className="fixed top-7 left-0 right-0 z-50 px-3 sm:px-6 xl:pr-16 2xl:pr-20 py-2 transition-all duration-300">
      <div
        className={`max-w-[1380px] mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? isLight
              ? 'bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl py-2 px-3 sm:px-4'
              : isSpider
              ? 'bg-[#071026]/95 backdrop-blur-xl border border-[#3B82F6]/45 shadow-[0_0_28px_rgba(37,99,235,0.28)] py-2 px-3 sm:px-4'
              : isIronMan
              ? 'bg-[#08090D]/95 backdrop-blur-xl border border-[#B5121B]/40 shadow-[0_0_30px_rgba(230,36,41,0.25)] py-2 px-3 sm:px-4'
              : isMatrix
              ? 'bg-[#030704]/95 backdrop-blur-xl border border-[#00FF66]/30 shadow-[0_0_30px_rgba(0,255,102,0.15)] py-2 px-3 sm:px-4'
              : 'bg-[#0E0E0E]/95 backdrop-blur-xl border border-[#292929] shadow-[0_10px_35px_rgba(0,0,0,0.85)] py-2 px-3 sm:px-4'
            : isLight
            ? 'bg-white/70 backdrop-blur-md border border-slate-200/50 py-2.5 px-3 sm:px-4'
            : isIronMan
            ? 'bg-[#08090D]/75 backdrop-blur-md border border-[#B5121B]/30 py-2.5 px-3 sm:px-4'
            : 'bg-black/40 backdrop-blur-md border border-white/5 py-2.5 px-3 sm:px-4'
        }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-3 min-w-0">
          
          {/* Brand Logo / Theme Dependent */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group select-none cursor-pointer shrink-0"
            aria-label="Home"
          >
            {isSpider ? (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB]/30 to-[#E11D48]/35 border border-[#3B82F6]/70 text-[#E11D48] flex items-center justify-center shadow-[0_0_16px_rgba(37,99,235,0.45)] group-hover:scale-110 transition-transform shrink-0">
                <SpiderEmblem size={22} color="#E11D48" glow />
              </div>
            ) : isIronMan ? (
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

            <div className="flex flex-col shrink-0">
              <span className={`text-sm sm:text-base font-heading font-black tracking-wider leading-none uppercase whitespace-nowrap ${
                isLight ? 'text-slate-900' : isIronMan ? 'text-white group-hover:text-[#D6A84F] transition-colors' : isSpider ? 'text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors' : 'text-white'
              }`}>
                {isSpider ? 'SPIDER-MAN' : isIronMan ? 'STARK INDUSTRIES' : 'THULASIRAM'}
              </span>
              <span className={`text-[10px] font-mono leading-tight tracking-widest whitespace-nowrap ${
                isSpider
                  ? 'text-[#60A5FA]'
                  : isIronMan 
                  ? 'text-[#00D9FF]' 
                  : isMatrix 
                  ? 'text-[#00FF66]' 
                  : isLight
                  ? 'text-amber-700 font-semibold'
                  : 'text-[#F5C518]'
              }`}>
                {isSpider ? 'EARTH-616' : isIronMan ? 'J.A.R.V.I.S. ONLINE' : isMatrix ? 'BATCOMPUTER_DEV' : 'DARK_KNIGHT_DEV'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex flex-1 items-center justify-center gap-0.5 2xl:gap-1 min-w-0 overflow-x-auto no-scrollbar px-1">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 px-2 2xl:px-2.5 py-1.5 rounded-xl text-[11px] 2xl:text-xs font-mono font-medium tracking-wide uppercase whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    isActive
                      ? isLight
                        ? 'text-amber-700 font-bold bg-amber-500/15 border border-amber-500/40 shadow-[0_0_12px_rgba(217,119,6,0.2)]'
                        : isSpider
                        ? 'text-[#F8FAFC] font-bold bg-gradient-to-r from-[#2563EB]/30 to-[#E11D48]/30 border border-[#3B82F6]/70 shadow-[0_0_16px_rgba(59,130,246,0.45)]'
                        : isIronMan
                        ? 'text-[#FFD700] font-bold bg-[#E62429]/20 border border-[#E62429]/60 shadow-[0_0_16px_rgba(230,36,41,0.45)]'
                        : isMatrix
                        ? 'text-[#00FF66] font-bold bg-[#00FF66]/15 border border-[#00FF66]/50 shadow-[0_0_16px_rgba(0,255,102,0.4)]'
                        : 'text-[#FFD000] font-bold bg-[#F5C518]/15 border border-[#F5C518]/50 shadow-[0_0_16px_rgba(245,197,24,0.35)] [text-shadow:0_0_10px_rgba(255,208,0,0.65)]'
                      : isLight
                      ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-100 border border-transparent'
                      : isIronMan
                      ? 'text-[#B8B8C2]/80 hover:text-[#D6A84F] hover:bg-[#E62429]/10 border border-transparent'
                      : isMatrix
                      ? 'text-slate-400 hover:text-[#00FF66] hover:bg-[#00FF66]/10 border border-transparent'
                      : 'text-slate-400 hover:text-[#F5C518] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className={`absolute left-2.5 right-2.5 -bottom-[1px] h-[2px] rounded-full ${
                        isSpider
                          ? 'bg-gradient-to-r from-[#3B82F6] to-[#E11D48] shadow-[0_0_8px_#3B82F6]'
                          : isIronMan
                          ? 'bg-[#E62429] shadow-[0_0_8px_#E62429]'
                          : isMatrix
                          ? 'bg-[#00FF66] shadow-[0_0_8px_#00FF66]'
                          : isLight
                          ? 'bg-amber-600'
                          : 'bg-[#FFD000] shadow-[0_0_10px_#FFD000]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Tactical Controls & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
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
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border flex items-center gap-1.5 transition-all ${
                  isSpider
                    ? 'bg-[#0D1B3D] border-[#3B82F6]/70 text-[#F8FAFC] shadow-[0_0_14px_rgba(37,99,235,0.35)] hover:border-[#E11D48]'
                    : isIronMan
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
                {isSpider ? (
                  <SpiderEmblem size={16} color="#E32636" />
                ) : isIronMan ? (
                  <Zap className="w-4 h-4 text-[#00D9FF]" />
                ) : isMatrix ? (
                  <Terminal className="w-4 h-4 text-[#00FF66]" />
                ) : isLight ? (
                  <Sun className="w-4 h-4 text-amber-600" />
                ) : (
                  <Moon className="w-4 h-4 text-[#F5C518]" />
                )}
                <span className="text-[11px] sm:text-xs font-mono font-bold uppercase hidden sm:inline whitespace-nowrap">
                  {isSpider ? 'Spider-Man' : isIronMan ? 'Stark' : isMatrix ? 'Matrix' : isLight ? 'Light' : 'Batman'}
                </span>
              </button>

              <AnimatePresence>
                {themeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute right-0 mt-2 w-52 rounded-2xl p-2 space-y-0.5 shadow-2xl border z-50 text-xs font-mono ${
                      isLight
                        ? 'bg-white border-slate-200 text-slate-800'
                        : isSpider
                        ? 'bg-[#071026] border-[#3B82F6]/60 text-white shadow-[0_0_28px_rgba(37,99,235,0.35)]'
                        : isIronMan
                        ? 'bg-[#08090D] border-[#B5121B] text-white shadow-[0_0_25px_rgba(230,36,41,0.35)]'
                        : 'bg-[#111111] border-[#292929] text-white'
                    }`}
                  >
                    <button
                      onClick={() => {
                        setTheme('spider-verse');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2.5 text-xs sm:text-[13px] transition-colors ${
                        theme === 'spider-verse'
                          ? 'bg-[#2563EB]/25 text-[#F8FAFC] font-bold border border-[#3B82F6]/50'
                          : isLight
                          ? 'text-slate-700 hover:bg-slate-100'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <SpiderEmblem size={16} color="#E11D48" />
                      <span>Spider-Man Mode</span>
                    </button>

                    <button
                      onClick={() => {
                        setTheme('gotham-night');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2.5 text-xs sm:text-[13px] transition-colors ${
                        theme === 'gotham-night'
                          ? 'bg-[#F5C518]/20 text-[#F5C518] font-bold'
                          : isLight
                          ? 'text-slate-700 hover:bg-slate-100'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <Moon className="w-4 h-4 text-[#F5C518]" />
                      <span>Batman Mode</span>
                    </button>

                    <button
                      onClick={() => {
                        setTheme('iron-man');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2.5 text-xs sm:text-[13px] transition-colors ${
                        theme === 'iron-man'
                          ? 'bg-[#00D9FF]/20 text-[#00D9FF] font-bold'
                          : isLight
                          ? 'text-slate-700 hover:bg-slate-100'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <Zap className="w-4 h-4 text-[#00D9FF]" />
                      <span>Iron Man (Stark)</span>
                    </button>

                    <button
                      onClick={() => {
                        setTheme('batcomputer');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2.5 text-xs sm:text-[13px] transition-colors ${
                        theme === 'batcomputer'
                          ? 'bg-[#00FF66]/20 text-[#00FF66] font-bold'
                          : isLight
                          ? 'text-slate-700 hover:bg-slate-100'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <Terminal className="w-4 h-4 text-[#00FF66]" />
                      <span>Matrix Mode</span>
                    </button>

                    <button
                      onClick={() => {
                        setTheme('gotham-day');
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-left flex items-center gap-2.5 text-xs sm:text-[13px] transition-colors ${
                        theme === 'gotham-day'
                          ? 'bg-amber-500/20 text-amber-700 font-bold'
                          : isLight
                          ? 'text-slate-700 hover:bg-slate-100'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <Sun className="w-4 h-4 text-amber-500" />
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
              aria-label="Download Resume"
              title="Download Resume"
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 xl:px-3.5 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider font-sans whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isIronMan
                  ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white hover:brightness-110 shadow-[0_0_15px_rgba(230,36,41,0.5)] border border-[#E62429]'
                  : isMatrix
                  ? 'bg-[#00FF66] text-black font-mono hover:bg-[#33ff85] shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                  : isLight
                  ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md'
                  : 'bg-batman-gold text-gotham-bg hover:bg-batman-yellow shadow-batman'
              }`}
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Resume</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`xl:hidden p-2 rounded-xl border ${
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
              className={`xl:hidden mt-3 pt-3 border-t flex flex-col gap-1.5 overflow-hidden font-mono ${
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              {navItems.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-2 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-between ${
                      isActive
                        ? isLight
                          ? 'bg-amber-500/15 text-amber-800 font-bold border border-amber-500/40'
                          : isIronMan
                          ? 'bg-[#E62429]/20 text-[#FFD700] font-bold border border-[#E62429]/60 shadow-[0_0_12px_rgba(230,36,41,0.35)]'
                          : isMatrix
                          ? 'bg-[#00FF66]/15 text-[#00FF66] font-bold border border-[#00FF66]/50 shadow-[0_0_12px_rgba(0,255,102,0.3)]'
                          : 'bg-[#F5C518]/15 text-[#FFD000] font-bold border border-[#F5C518]/50 shadow-[0_0_12px_rgba(245,197,24,0.35)]'
                        : isLight 
                        ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-900' 
                        : isIronMan 
                        ? 'text-[#B8B8C2] hover:bg-[#E62429]/15 hover:text-[#D6A84F]' 
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span className={`w-2 h-2 rounded-full ${
                        isIronMan ? 'bg-[#E62429] shadow-[0_0_8px_#E62429]' : isMatrix ? 'bg-[#00FF66]' : isLight ? 'bg-amber-600' : 'bg-[#FFD000] shadow-[0_0_8px_#FFD000]'
                      }`} />
                    )}
                  </a>
                );
              })}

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
