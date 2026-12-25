import React from 'react';
import { Github, Linkedin, Code2, Mail, ArrowUp, Zap, Terminal } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { BatmanEmblem, WayneEnterprisesLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    soundManager.playBatSignal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`bg-gotham-bg border-t border-gotham-border py-14 text-theme-muted text-xs relative z-10 transition-colors duration-300 ${
      isIronMan ? 'border-[#B5121B]/40 bg-[#08090D]' : ''
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Identity & Theme Brand */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${
              isIronMan
                ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#E62429]/50 shadow-[0_0_20px_rgba(230,36,41,0.35)]'
                : isMatrix
                ? 'bg-[#030704] border-[#00FF66]/40 shadow-matrix'
                : 'bg-gotham-surface border-batman-gold/40 shadow-batman'
            }`}>
              {isSpider ? (
                <SpiderEmblem size={28} color="#E32636" glow />
              ) : isIronMan ? (
                <Zap className="w-6 h-6 text-[#00D9FF] fill-[#00D9FF] drop-shadow-[0_0_8px_#00D9FF]" />
              ) : isMatrix ? (
                <Terminal className="w-6 h-6 text-[#00FF66]" />
              ) : (
                <BatmanEmblem className="w-7 h-7" color={isLight ? "#D4A900" : "#F5C518"} />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="font-bold text-theme-heading text-base font-display tracking-wider">
                  {profileData.name}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  isIronMan
                    ? 'bg-[#E62429]/15 text-[#D6A84F] border-[#B5121B]/50'
                    : isMatrix
                    ? 'bg-[#00FF66]/15 text-[#00FF66] border-[#00FF66]/40'
                    : 'bg-batman-gold/15 text-batman-gold border-batman-gold/30'
                }`}>
                  {isSpider ? 'SPIDER-MAN DEV' : isIronMan ? 'MARK 85 ARCHITECT' : isMatrix ? 'BATCOMPUTER ADMIN' : 'DARK KNIGHT DEV'}
                </span>
              </div>
              <p className="text-[11px] font-mono text-theme-muted mt-0.5">
                Java Backend Developer • Spring Boot • Tirupati, India
              </p>
            </div>
          </div>

          {/* Center: Organization Branding & Easter Egg Clue */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1.5 opacity-90 hover:opacity-100 transition-opacity">
              {isSpider ? (
                <SpiderEmblem size={28} color="#E32636" glow />
              ) : isIronMan ? (
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest uppercase">
                  <span className="w-4 h-4 rounded-sm bg-gradient-to-br from-[#E62429] to-[#B5121B] text-[#FFD700] flex items-center justify-center font-black text-[10px] border border-[#D6A84F]/40">
                    S
                  </span>
                  <span className="text-[#B8B8C2]">STARK <span className="text-[#E62429]">INDUSTRIES</span></span>
                </div>
              ) : isMatrix ? (
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest uppercase">
                  <span className="w-4 h-4 rounded-sm bg-[#00FF66] text-black flex items-center justify-center font-black text-[10px]">
                    M
                  </span>
                  <span className="text-slate-400">MATRIX <span className="text-[#00FF66]">MAINFRAME</span></span>
                </div>
              ) : (
                <WayneEnterprisesLogo className="h-5 text-theme-heading" />
              )}
            </div>
            <p className="font-mono text-[10px] text-theme-muted tracking-widest uppercase">
              {isSpider
                ? 'EARTH-616 CLEARANCE • QUEENS, NEW YORK'
                : isIronMan
                ? 'STARK CLEARANCE LEVEL 10 • STARK TOWER'
                : isMatrix
                ? 'SYSTEM NODE 0x09 • ENCRYPTED TERMINAL'
                : 'CLASSIFIED CLEARANCE LEVEL 5 • GOTHAM CITY'}
            </p>
            <p className={`font-mono text-[9px] mt-1 ${
              isSpider ? 'text-[#60A5FA]/85' : isIronMan ? 'text-[#00D9FF]/80' : 'text-batman-gold/60'
            }`}>
              {isSpider
                ? '[TIP: Type "SPIDERMAN" on keyboard for Spidey-Sense alert]'
                : isIronMan
                ? '[TIP: Type "ULTRON" on keyboard for security alert]'
                : '[TIP: Type "BATMAN" on keyboard for tactical alert]'}
            </p>
          </div>

          {/* Social Channels & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className={`p-2.5 rounded-xl bg-gotham-surface border border-gotham-border text-theme-muted transition-colors ${
                  isIronMan ? 'hover:bg-[#E62429] hover:text-white hover:border-[#E62429]' : 'hover:bg-batman-gold hover:text-black'
                }`}
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className={`p-2.5 rounded-xl bg-gotham-surface border border-gotham-border text-theme-muted transition-colors ${
                  isIronMan ? 'hover:bg-[#E62429] hover:text-white hover:border-[#E62429]' : 'hover:bg-batman-gold hover:text-black'
                }`}
                aria-label="LeetCode"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className={`p-2.5 rounded-xl bg-gotham-surface border border-gotham-border text-theme-muted transition-colors ${
                  isIronMan ? 'hover:bg-[#E62429] hover:text-white hover:border-[#E62429]' : 'hover:bg-batman-gold hover:text-black'
                }`}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profileData.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className={`p-2.5 rounded-xl bg-gotham-surface border border-gotham-border text-theme-muted transition-colors ${
                  isIronMan ? 'hover:bg-[#E62429] hover:text-white hover:border-[#E62429]' : 'hover:bg-batman-gold hover:text-black'
                }`}
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className={`p-3 rounded-2xl font-bold transition-all flex items-center justify-center hover:scale-105 ${
                isIronMan
                  ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white border border-[#D6A84F]/40 shadow-[0_0_15px_rgba(230,36,41,0.5)]'
                  : 'bg-batman-gold hover:bg-batman-yellow text-gotham-bg shadow-batman'
              }`}
              title={isIronMan ? 'Return to Stark Tower Summit' : 'Return to Watchtower Summit'}
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-gotham-border/60 text-center font-mono text-[11px] text-theme-muted">
          &copy; {currentYear} Nainaru Thulasiram. All Rights Reserved. Engineered with precision, discipline, and Core Java.
        </div>
      </div>
    </footer>
  );
};
