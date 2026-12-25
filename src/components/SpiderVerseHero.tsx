import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/portfolioData';
import { SpiderEmblem, WebCorner } from './SpiderEmblem';
import { soundManager } from '../utils/SoundManager';
import {
  ArrowRight,
  FileDown,
  Github,
  Linkedin,
  Code2,
  Mail,
  Terminal,
  ShieldCheck,
  MapPin,
} from 'lucide-react';

export const SpiderVerseHero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Pure Classic Spider-Man Royal Blue & Crimson Glows */}
      <div className="absolute top-1/4 left-[-6%] w-[520px] h-[520px] rounded-full bg-gradient-radial from-[#2563EB]/28 via-[#1E3A8A]/15 to-transparent blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-radial from-[#E11D48]/24 via-[#1E3A8A]/12 to-transparent blur-[130px] pointer-events-none" />

      <WebCorner position="top-left" className="absolute top-20 left-0 w-44 sm:w-64 opacity-25" color="#E2E8F0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Authentic Developer Identity */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2.5 mb-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase border bg-[#1E3A8A]/35 border-[#3B82F6]/60 text-[#F8FAFC] shadow-[0_0_18px_rgba(37,99,235,0.35)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E11D48] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D48]" />
                </span>
                <span>EARTH-616 // SPIDER-MAN</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase border border-[#E11D48]/45 bg-[#E11D48]/15 text-[#F8FAFC]">
                <SpiderEmblem size={12} color="#E11D48" />
                <span>FRIENDLY NEIGHBOURHOOD DEV</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-[5.25rem] font-heading font-black tracking-tight leading-[0.94] mb-4 uppercase text-[#F8FAFC]"
            >
              NAINARU{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E11D48] via-[#F8FAFC] to-[#3B82F6] drop-shadow-[0_0_28px_rgba(37,99,235,0.4)]">
                THULASIRAM
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-widest mb-4 px-3.5 py-1.5 rounded-lg border bg-[#0D1B3D]/90 border-[#3B82F6]/45 text-[#93C5FD]"
            >
              <Terminal className="w-4 h-4 text-[#E11D48]" />
              <span>JAVA BACKEND DEVELOPER</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="text-lg sm:text-xl font-medium text-[#F8FAFC] mb-2"
            >
              "With great code comes great responsibility."
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="text-xs sm:text-sm font-mono text-[#60A5FA] tracking-wide mb-5"
            >
              Building reliable, high-impact digital experiences across the web.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl leading-relaxed mb-8"
            >
              {profileData.objective}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="flex flex-wrap items-center gap-4 mb-9 w-full sm:w-auto"
            >
              <a
                href="#projects"
                onClick={() => soundManager.playClick()}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-heading font-black text-base uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 bg-gradient-to-r from-[#E11D48] to-[#2563EB] text-white border border-[#F8FAFC]/25 shadow-[0_0_28px_rgba(37,99,235,0.45)] hover:shadow-[0_0_38px_rgba(225,29,72,0.65)] hover:scale-105 active:scale-95"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href={profileData.resumeDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 flex items-center justify-center gap-2 border bg-[#0D1B3D]/90 text-[#E2E8F0] border-[#3B82F6]/55 hover:bg-[#2563EB]/25"
              >
                <FileDown className="w-4 h-4 text-[#60A5FA]" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.56 }}
              className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10 w-full"
            >
              <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-widest mr-1">
                CONNECT:
              </span>
              {[
                { href: profileData.github, icon: <Github className="w-4 h-4" />, label: 'GitHub' },
                { href: profileData.linkedin, icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
                { href: profileData.leetcode, icon: <Code2 className="w-4 h-4" />, label: 'LeetCode' },
                { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profileData.email)}`, icon: <Mail className="w-4 h-4" />, label: 'Email' },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  aria-label={label}
                  className="p-2.5 rounded-xl border bg-[#0D1B3D]/90 border-[#3B82F6]/40 text-[#E2E8F0] hover:text-white hover:border-[#E11D48] hover:bg-[#E11D48]/20 transition-all hover:scale-110 active:scale-95"
                >
                  {icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Pure Spider-Man Tower Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#2563EB]/40 via-[#1E3A8A]/20 to-[#E11D48]/30 blur-2xl opacity-75 pointer-events-none" />

              <div className="relative rounded-3xl p-3.5 sm:p-4 border border-[#3B82F6]/50 bg-[#071026]/92 backdrop-blur-xl shadow-[0_0_45px_rgba(37,99,235,0.32)] overflow-hidden">
                <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#3B82F6]/25 font-mono text-[10px]">
                  <div className="flex items-center gap-2">
                    <SpiderEmblem size={16} color="#E11D48" glow />
                    <span className="font-bold tracking-widest text-[#F8FAFC]">
                      SPIDEY_ID // EARTH-616
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#2563EB]/25 text-[#93C5FD] border border-[#3B82F6]/40 font-bold">
                    ACTIVE
                  </span>
                </div>

                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#050A18] border border-[#3B82F6]/45 shadow-inner group">
                  {/* Professional Recruiter-Ready Portrait (consistent across all themes) */}
                  <img
                    src="/images/profile.jpg"
                    alt="Nainaru Thulasiram — Java Backend Developer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />

                  {/* Subtle corner brackets (never covering the face) */}
                  <div className="absolute top-2.5 left-2.5 z-20 w-4 h-4 border-t-2 border-l-2 border-[#E11D48]/90 pointer-events-none" />
                  <div className="absolute top-2.5 right-2.5 z-20 w-4 h-4 border-t-2 border-r-2 border-[#3B82F6]/90 pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 z-20 w-4 h-4 border-b-2 border-l-2 border-[#3B82F6]/90 pointer-events-none" />
                  <div className="absolute bottom-2.5 right-2.5 z-20 w-4 h-4 border-b-2 border-r-2 border-[#E11D48]/90 pointer-events-none" />
                </div>

                {/* Clean Info Strip Below Photo (zero obstruction) */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="font-mono text-[10px]">
                    <p className="font-bold text-[#F8FAFC] leading-tight">NAINARU THULASIRAM</p>
                    <p className="text-[#CBD5E1] text-[9px] flex items-center gap-1 mt-0.5 leading-tight">
                      <MapPin className="w-2.5 h-2.5 text-[#E11D48]" />
                      Tirupati, India
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#94A3B8]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span className="text-[#E11D48] font-bold">CGPA {profileData.cgpa}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
