import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/portfolioData';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { 
  GraduationCap, 
  Code2, 
  FolderGit2, 
  Trophy, 
  Target, 
  Terminal, 
  Award, 
  ArrowUpRight,
  Zap
} from 'lucide-react';

export const About: React.FC = () => {
  const { theme } = useTheme();
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';

  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cursorActive, setCursorActive] = useState(false);
  const [cardCursorActive, setCardCursorActive] = useState(false);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--card-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--card-my', `${e.clientY - rect.top}px`);
    if (!cardCursorActive) setCardCursorActive(true);
  };

  const handleCardMouseLeave = () => setCardCursorActive(false);

  const cardSpotlight = isSpider
    ? 'radial-gradient(130px circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(225, 29, 72, 0.28), rgba(37, 99, 235, 0.16) 50%, transparent 80%)'
    : isIronMan
    ? 'radial-gradient(130px circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(0, 217, 255, 0.26), rgba(214, 168, 79, 0.12) 50%, transparent 80%)'
    : isMatrix
    ? 'radial-gradient(130px circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(0, 255, 65, 0.24), rgba(0, 59, 22, 0.12) 50%, transparent 80%)'
    : isLight
    ? 'radial-gradient(130px circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(249, 115, 22, 0.20), rgba(254, 215, 170, 0.22) 50%, transparent 80%)'
    : 'radial-gradient(130px circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(245, 197, 24, 0.24), rgba(212, 169, 0, 0.10) 50%, transparent 80%)';

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--origin-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--origin-my', `${e.clientY - rect.top}px`);
    if (!cursorActive) setCursorActive(true);
  };

  const handleMouseLeave = () => setCursorActive(false);

  // Theme-specific radial spotlight gradient
  const spotlightGradient = isSpider
    ? 'radial-gradient(320px circle at var(--origin-mx, 50%) var(--origin-my, 50%), rgba(225, 29, 72, 0.18), rgba(37, 99, 235, 0.10) 45%, transparent 74%)'
    : isIronMan
    ? 'radial-gradient(320px circle at var(--origin-mx, 50%) var(--origin-my, 50%), rgba(0, 217, 255, 0.16), rgba(214, 168, 79, 0.06) 45%, transparent 74%)'
    : isMatrix
    ? 'radial-gradient(320px circle at var(--origin-mx, 50%) var(--origin-my, 50%), rgba(0, 255, 65, 0.15), rgba(0, 59, 22, 0.08) 45%, transparent 74%)'
    : isLight
    ? 'radial-gradient(300px circle at var(--origin-mx, 50%) var(--origin-my, 50%), rgba(249, 115, 22, 0.14), rgba(243, 244, 246, 0.16) 45%, transparent 74%)'
    : 'radial-gradient(320px circle at var(--origin-mx, 50%) var(--origin-my, 50%), rgba(245, 197, 24, 0.16), rgba(212, 169, 0, 0.05) 45%, transparent 74%)';

  const patternColor = isSpider
    ? 'rgba(59, 130, 246, 0.16)'
    : isIronMan
    ? 'rgba(0, 217, 255, 0.16)'
    : isMatrix
    ? 'rgba(0, 255, 65, 0.18)'
    : isLight
    ? 'rgba(249, 115, 22, 0.14)'
    : 'rgba(245, 197, 24, 0.12)';

  const navigateToSection = (sectionId: string) => {
    soundManager.playClick();
    window.dispatchEvent(new CustomEvent('portfolio-navigate', { detail: sectionId }));
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 92;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementPosition - navOffset),
        behavior: 'smooth'
      });
      if (window.history.pushState) window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-24 relative overflow-hidden"
    >
      {/* Interactive Cursor-Reactive Radial Spotlight (constrained to Origin Story) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ease-out hidden md:block"
        style={{
          opacity: cursorActive ? 1 : 0,
          background: spotlightGradient,
        }}
      />

      {/* Faint Cursor-Revealed Pattern Grid / Web Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ease-out hidden md:block"
        style={{
          opacity: cursorActive ? 0.75 : 0,
          backgroundImage: `linear-gradient(${patternColor} 1px, transparent 1px), linear-gradient(90deg, ${patternColor} 1px, transparent 1px)`,
          backgroundSize: isSpider ? '44px 44px' : isIronMan ? '38px 38px' : '46px 46px',
          maskImage: 'radial-gradient(300px circle at var(--origin-mx, 50%) var(--origin-my, 50%), #000 0%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(300px circle at var(--origin-mx, 50%) var(--origin-my, 50%), #000 0%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isSpider
              ? 'bg-[#0D1B3D]/90 border-[#3B82F6]/55 text-[#F8FAFC] shadow-[0_0_18px_rgba(37,99,235,0.28)]'
              : isIronMan
              ? 'bg-[#E62429]/10 border-[#E62429]/40 text-[#E62429]'
              : isMatrix
              ? 'bg-[#00FF66]/10 border-[#00FF66]/30 text-[#00FF66]'
              : 'bg-white/5 border-white/10 text-[#F5C518]'
          }`}>
            {isSpider ? <SpiderEmblem size={14} color="#E32636" /> : isIronMan ? <Zap className="w-3.5 h-3.5 text-[#00D9FF]" /> : <BatmanLogo size={14} glow={false} />}
            <span>{isSpider ? 'ORIGIN STORY // EARTH-616' : isIronMan ? 'STARK INTELLIGENCE // DOSSIER' : 'ORIGIN PROTOCOL'}</span>
          </div>

          <h2 className={`text-4xl sm:text-6xl font-heading font-black tracking-tight uppercase mb-4 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {isSpider ? 'EVERY HERO HAS AN ' : 'THE '}
            <span className={
              isSpider ? 'text-[#E32636]' : isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
            }>
              ORIGIN STORY{isSpider ? '.' : ''}
            </span>
          </h2>

          <p className="text-theme-muted text-sm sm:text-base leading-relaxed">
            {isIronMan
              ? "Every Mark suit begins with a prototype. Here is how a relentless curiosity for Java internals, relational databases, and algorithmic discipline forged my engineering path."
              : "Every guardian has a beginning. Here is how a relentless curiosity for Java internals, relational databases, and algorithmic discipline forged my path into software engineering."}
          </p>
        </div>

        {/* 12-Column Tactical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Narrative Card */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`group relative overflow-hidden lg:col-span-7 rounded-3xl p-6 sm:p-8 border shadow-xl flex flex-col justify-between transition-all duration-300 ${
              isSpider
                ? 'bg-gradient-to-br from-[#0D1B3D]/95 via-[#0F1F47]/95 to-[#071026]/95 border-[#3B82F6]/45 hover:border-[#E11D48]/80 shadow-[0_0_35px_rgba(37,99,235,0.22)] hover:shadow-[0_0_50px_rgba(225,29,72,0.28)]'
                : isLight
                ? 'bg-white border-slate-200 hover:border-orange-400 hover:shadow-[0_12px_40px_rgba(249,115,22,0.16)]'
                : isIronMan
                ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 hover:border-[#00D9FF]/80 shadow-[0_0_35px_rgba(230,36,41,0.2)] hover:shadow-[0_0_48px_rgba(0,217,255,0.26)]'
                : isMatrix
                ? 'bg-[#030704]/90 border-[#00FF66]/30 hover:border-[#00FF66]/80 shadow-[0_0_40px_rgba(0,255,102,0.1)] hover:shadow-[0_0_48px_rgba(0,255,102,0.24)]'
                : 'bg-[#111111]/90 border-[#292929] hover:border-[#F5C518]/75 shadow-2xl hover:shadow-[0_0_48px_rgba(245,197,24,0.22)]'
            }`}
          >
            {/* Cursor-Following Background Color Highlight Inside Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out"
              style={{
                opacity: cardCursorActive ? 1 : 0,
                background: cardSpotlight,
              }}
            />

            <div className="relative z-10">
              <div className={`flex items-center gap-2 text-xs font-mono mb-4 ${
                isSpider ? 'text-[#60A5FA]' : isIronMan ? 'text-[#00D9FF]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
              }`}>
                <Terminal className="w-4 h-4" />
                <span className="tracking-widest uppercase font-bold">
                  {isSpider ? 'SPIDER_ORIGIN // THULASIRAM_FOUNDATION' : isIronMan ? 'STARK_BIO // THULASIRAM_FOUNDATION' : 'CASE_DOSSIER: THULASIRAM_FOUNDATION'}
                </span>
              </div>

              <h3 className={`text-2xl font-heading font-black tracking-wider uppercase mb-4 transition-colors duration-300 ${
                isLight
                  ? 'text-slate-900 group-hover:text-orange-600'
                  : isSpider
                  ? 'text-white group-hover:text-[#93C5FD]'
                  : isIronMan
                  ? 'text-white group-hover:text-[#00D9FF]'
                  : isMatrix
                  ? 'text-white group-hover:text-[#00FF66]'
                  : 'text-white group-hover:text-[#F5C518]'
              }`}>
                Building Reliable Software Systems With Zero Compromise
              </h3>

              <p className={`text-sm sm:text-base leading-relaxed mb-4 ${
                isSpider ? 'text-[#E2E8F0]' : isLight ? 'text-slate-600' : isIronMan ? 'text-[#B8B8C2]' : 'text-slate-300'
              }`}>
                {isSpider
                  ? profileData.aboutText.replace('the relentless discipline of The Dark Knight', 'the unwavering responsibility of Spider-Man')
                  : isIronMan
                  ? profileData.aboutText.replace('the relentless discipline of The Dark Knight', 'the relentless innovation of Stark Industries')
                  : profileData.aboutText}
              </p>

              <p className={`text-sm leading-relaxed mb-6 ${
                isSpider ? 'text-[#CBD5E1]' : isLight ? 'text-slate-500' : isIronMan ? 'text-slate-400' : 'text-slate-400'
              }`}>
                Whether engineering atomic JDBC banking transactions, architecting Spring Boot microservices, or solving graph algorithms under strict constraints, I build solutions with high architectural cohesion and zero boilerplate fluff.
              </p>
            </div>

            {/* Target Engineering Roles */}
            <div className={`pt-6 border-t ${isSpider ? 'border-[#3B82F6]/30' : 'border-white/10'}`}>
              <span className={`text-[11px] font-mono uppercase tracking-wider block mb-3 font-semibold ${
                isSpider ? 'text-[#60A5FA]' : isIronMan ? 'text-[#D6A84F]' : isMatrix ? 'text-[#00FF66]' : 'text-slate-400'
              }`}>
                Target Engineering Roles:
              </span>
              <div className="flex flex-wrap gap-2">
                {profileData.targetRoles.map((role) => (
                  <span
                    key={role}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors border ${
                      isSpider
                        ? 'bg-[#071026] text-[#E2E8F0] border-[#3B82F6]/45 hover:border-[#E11D48] hover:text-white'
                        : isIronMan
                        ? 'bg-[#1A080B] text-[#D6A84F] border-[#B5121B]/40 hover:border-[#E62429]'
                        : isMatrix
                        ? 'bg-[#00FF66]/10 text-[#00FF66] border-[#00FF66]/30'
                        : isLight
                        ? 'bg-slate-100 text-slate-800 border-slate-200'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:border-[#F5C518]/40 hover:text-white'
                    }`}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Telemetry Stats */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            {/* LeetCode Stat (Clickable -> #coding) */}
            <motion.div
              role="button"
              tabIndex={0}
              onClick={() => navigateToSection('coding')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateToSection('coding');
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 cursor-pointer group transition-all ${
                isSpider
                  ? 'bg-gradient-to-br from-[#0D1B3D] to-[#071026] border-[#3B82F6]/45 hover:border-[#E11D48] shadow-[0_0_24px_rgba(37,99,235,0.2)] hover:shadow-[0_0_32px_rgba(225,29,72,0.3)]'
                  : isLight
                  ? 'bg-white border-slate-200 hover:border-amber-500 hover:shadow-lg'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 hover:border-[#E62429] shadow-[0_0_20px_rgba(230,36,41,0.15)] hover:shadow-[0_0_28px_rgba(230,36,41,0.35)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30 hover:border-[#00FF66] hover:shadow-[0_0_25px_rgba(0,255,102,0.2)]'
                  : 'bg-[#111111] border-[#292929] hover:border-[#F5C518]/70 hover:shadow-[0_0_25px_rgba(245,197,24,0.2)]'
              }`}
              aria-label="Jump to LeetCode & Coding Telemetry section"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border transition-transform group-hover:scale-105 ${
                isSpider
                  ? 'bg-[#E11D48]/18 border-[#E11D48]/45 text-[#E11D48]'
                  : isIronMan
                  ? 'bg-[#E62429]/20 border-[#E62429]/40 text-[#E62429]'
                  : 'bg-amber-500/15 border-amber-500/30 text-amber-400'
              }`}>
                <Code2 className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-3xl font-heading font-black tracking-wider block ${
                    isSpider ? 'text-[#E11D48]' : isIronMan ? 'text-[#FFD700]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
                  }`}>
                    300+
                  </span>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border opacity-80 group-hover:opacity-100 transition-all ${
                    isSpider
                      ? 'text-[#60A5FA] border-[#3B82F6]/45 bg-[#2563EB]/15'
                      : isIronMan
                      ? 'text-[#00D9FF] border-[#00D9FF]/30 bg-[#00D9FF]/10'
                      : isMatrix
                      ? 'text-[#00FF66] border-[#00FF66]/30 bg-[#00FF66]/10'
                      : isLight
                      ? 'text-amber-700 border-amber-300 bg-amber-50'
                      : 'text-[#F5C518] border-[#F5C518]/30 bg-[#F5C518]/10'
                  }`}>
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
                <span className="text-xs font-mono uppercase text-theme-muted font-bold group-hover:text-theme-heading transition-colors">
                  LeetCode Problems Solved
                </span>
                <p className={`text-[11px] mt-0.5 ${isSpider ? 'text-[#94A3B8]' : 'text-slate-500'}`}>Arrays, Strings, Trees, Graphs, DP</p>
              </div>
            </motion.div>

            {/* Academic CGPA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 ${
                isSpider
                  ? 'bg-gradient-to-br from-[#0D1B3D] to-[#071026] border-[#3B82F6]/45 shadow-[0_0_24px_rgba(37,99,235,0.18)]'
                  : isLight
                  ? 'bg-white border-slate-200'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 shadow-[0_0_20px_rgba(230,36,41,0.15)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30'
                  : 'bg-[#111111] border-[#292929]'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                isSpider
                  ? 'bg-[#2563EB]/20 border-[#3B82F6]/50 text-[#60A5FA]'
                  : isIronMan
                  ? 'bg-[#00D9FF]/20 border-[#00D9FF]/40 text-[#00D9FF]'
                  : 'bg-[#F5C518]/15 border-[#F5C518]/30 text-[#F5C518]'
              }`}>
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-3xl font-heading font-black text-white tracking-wider block">
                  9.2 / 10
                </span>
                <span className="text-xs font-mono uppercase text-theme-muted font-bold">
                  Cumulative Academic CGPA
                </span>
                <p className={`text-[11px] mt-0.5 ${isSpider ? 'text-[#94A3B8]' : 'text-slate-500'}`}>SVCE Tirupati (B.Tech CSE)</p>
              </div>
            </motion.div>

            {/* Case Files Completed (Clickable -> #projects) */}
            <motion.div
              role="button"
              tabIndex={0}
              onClick={() => navigateToSection('projects')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateToSection('projects');
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 cursor-pointer group transition-all ${
                isSpider
                  ? 'bg-gradient-to-br from-[#0D1B3D] to-[#071026] border-[#3B82F6]/45 hover:border-[#E11D48] shadow-[0_0_24px_rgba(37,99,235,0.2)] hover:shadow-[0_0_32px_rgba(225,29,72,0.3)]'
                  : isLight
                  ? 'bg-white border-slate-200 hover:border-amber-500 hover:shadow-lg'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 hover:border-[#E62429] shadow-[0_0_20px_rgba(230,36,41,0.15)] hover:shadow-[0_0_28px_rgba(230,36,41,0.35)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30 hover:border-[#00FF66] hover:shadow-[0_0_25px_rgba(0,255,102,0.2)]'
                  : 'bg-[#111111] border-[#292929] hover:border-[#F5C518]/70 hover:shadow-[0_0_25px_rgba(245,197,24,0.2)]'
              }`}
              aria-label="Jump to Classified Case Files / Projects section"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border transition-transform group-hover:scale-105 ${
                isSpider
                  ? 'bg-[#E11D48]/18 border-[#E11D48]/45 text-[#E11D48]'
                  : isIronMan
                  ? 'bg-[#E62429]/20 border-[#E62429]/40 text-[#E62429]'
                  : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
              }`}>
                <FolderGit2 className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-3xl font-heading font-black tracking-wider block ${
                    isSpider ? 'text-[#60A5FA]' : isIronMan ? 'text-[#FFD700]' : isMatrix ? 'text-[#00FF66]' : 'text-emerald-400'
                  }`}>
                    8+
                  </span>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border opacity-80 group-hover:opacity-100 transition-all ${
                    isSpider
                      ? 'text-[#F8FAFC] border-[#E11D48]/50 bg-[#E11D48]/20'
                      : isIronMan
                      ? 'text-[#D6A84F] border-[#E62429]/40 bg-[#E62429]/10'
                      : isMatrix
                      ? 'text-[#00FF66] border-[#00FF66]/30 bg-[#00FF66]/10'
                      : isLight
                      ? 'text-amber-700 border-amber-300 bg-amber-50'
                      : 'text-[#F5C518] border-[#F5C518]/30 bg-[#F5C518]/10'
                  }`}>
                    <span>Open Files</span>
                    <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
                <span className="text-xs font-mono uppercase text-theme-muted font-bold group-hover:text-theme-heading transition-colors">
                  Classified Case Files
                </span>
                <p className={`text-[11px] mt-0.5 ${isSpider ? 'text-[#94A3B8]' : 'text-slate-500'}`}>Spring Boot, Core Java, AI & Web</p>
              </div>
            </motion.div>

            {/* Intermediate Percentage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 ${
                isSpider
                  ? 'bg-gradient-to-br from-[#0D1B3D] to-[#071026] border-[#3B82F6]/45 shadow-[0_0_24px_rgba(37,99,235,0.18)]'
                  : isLight
                  ? 'bg-white border-slate-200'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 shadow-[0_0_20px_rgba(230,36,41,0.15)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30'
                  : 'bg-[#111111] border-[#292929]'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                isSpider
                  ? 'bg-[#2563EB]/20 border-[#3B82F6]/50 text-[#60A5FA]'
                  : isIronMan
                  ? 'bg-[#D6A84F]/20 border-[#D6A84F]/40 text-[#D6A84F]'
                  : 'bg-purple-500/15 border-purple-500/30 text-purple-400'
              }`}>
                <Award className="w-7 h-7" />
              </div>
              <div>
                <span className="text-3xl font-heading font-black text-white tracking-wider block">
                  93.6%
                </span>
                <span className="text-xs font-mono uppercase text-theme-muted font-bold">
                  Intermediate MPC Board
                </span>
                <p className={`text-[11px] mt-0.5 ${isSpider ? 'text-[#94A3B8]' : 'text-slate-500'}`}>Sri Chaitanya Junior College</p>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
