import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, Mail, ArrowUp } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { BatmanEmblem, WayneEnterprisesLogo } from './BatmanLogo';
import { soundManager } from '../utils/SoundManager';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    soundManager.playBatSignal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gotham-bg border-t border-gotham-border py-14 text-theme-muted text-xs relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Identity & Batman Brand */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-gotham-surface border border-batman-gold/40 flex items-center justify-center shadow-batman">
              <BatmanEmblem className="w-7 h-7" color="#F5C518" />
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="font-bold text-theme-heading text-base font-display tracking-wider">
                  {profileData.name}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-batman-gold/15 text-batman-gold border border-batman-gold/30">
                  DARK KNIGHT DEV
                </span>
              </div>
              <p className="text-[11px] font-mono text-theme-muted mt-0.5">
                Java Backend Developer • Spring Boot • Tirupati, India
              </p>
            </div>
          </div>

          {/* Center: Wayne Enterprises & Easter Egg Clue */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <WayneEnterprisesLogo className="h-5 text-theme-heading" />
            </div>
            <p className="font-mono text-[10px] text-theme-muted tracking-widest uppercase">
              CLASSIFIED CLEARANCE LEVEL 5 • GOTHAM CITY
            </p>
            <p className="font-mono text-[9px] text-batman-gold/60 mt-1">
              [TIP: Type &ldquo;BATMAN&rdquo; on keyboard for tactical alert]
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
                className="p-2.5 rounded-xl bg-gotham-surface hover:bg-batman-gold hover:text-black border border-gotham-border text-theme-muted transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="p-2.5 rounded-xl bg-gotham-surface hover:bg-batman-gold hover:text-black border border-gotham-border text-theme-muted transition-colors"
                aria-label="LeetCode"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="p-2.5 rounded-xl bg-gotham-surface hover:bg-batman-gold hover:text-black border border-gotham-border text-theme-muted transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                onClick={() => soundManager.playClick()}
                className="p-2.5 rounded-xl bg-gotham-surface hover:bg-batman-gold hover:text-black border border-gotham-border text-theme-muted transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-2xl bg-batman-gold hover:bg-batman-yellow text-gotham-bg font-bold shadow-batman transition-all flex items-center justify-center hover:scale-105"
              title="Return to Watchtower Summit"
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