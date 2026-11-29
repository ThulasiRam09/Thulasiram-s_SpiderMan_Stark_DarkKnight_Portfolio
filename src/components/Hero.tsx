import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/portfolioData';
import { BatmanLogo, WayneEnterprisesLogo } from './BatmanLogo';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { ArcReactor } from './ArcReactor';
import { 
  ArrowRight, 
  FileDown, 
  Github, 
  Linkedin, 
  Code2, 
  Mail, 
  ShieldCheck, 
  Terminal, 
  MapPin, 
  ChevronDown,
  Zap
} from 'lucide-react';

export const Hero: React.FC = () => {
  const { theme } = useTheme();
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const isIronMan = theme === 'iron-man';

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      
      {/* Background Volumetric Spotlight / Arc Reactor Glow */}
      <div className="absolute top-1/4 right-[5%] sm:right-[15%] w-[450px] h-[450px] pointer-events-none opacity-40">
        <div className={`w-full h-full rounded-full blur-[100px] ${
          isIronMan
            ? 'bg-gradient-radial from-[#00D9FF]/30 via-[#E62429]/15 to-transparent animate-pulse'
            : isMatrix
            ? 'bg-gradient-radial from-[#00FF66]/20 via-[#00FF66]/5 to-transparent animate-bat-pulse'
            : 'bg-gradient-radial from-[#F5C518]/25 via-[#D4A900]/5 to-transparent animate-bat-pulse'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Status Pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2 mb-6"
            >
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase border ${
                isIronMan
                  ? 'bg-[#00D9FF]/10 border-[#00D9FF]/40 text-[#00D9FF] shadow-[0_0_15px_rgba(0,217,255,0.25)]'
                  : isMatrix
                  ? 'bg-[#00FF66]/10 border-[#00FF66]/30 text-[#00FF66]'
                  : isLight
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-700'
                  : 'bg-[#F5C518]/10 border-[#F5C518]/30 text-[#F5C518]'
              }`}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>
                  {isIronMan ? 'STARK INDUSTRIES READY' : 'AVAILABLE FOR OPPORTUNITIES'}
                </span>
              </div>

              {isIronMan ? (
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest text-[#D6A84F]">
                  <Zap className="w-3.5 h-3.5 text-[#00D9FF]" />
                  <span>MARK 85 // ONLINE</span>
                </div>
              ) : (
                <WayneEnterprisesLogo />
              )}
            </motion.div>

            {/* Large Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`text-5xl sm:text-7xl lg:text-8xl font-heading font-black tracking-tight leading-[0.95] mb-4 uppercase ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}
            >
              I AM{' '}
              <span className={
                isIronMan
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#E62429] via-[#D6A84F] to-[#00D9FF]'
                  : isMatrix
                  ? 'text-[#00FF66]'
                  : 'text-[#F5C518]'
              }>
                THULASIRAM.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-lg sm:text-xl font-medium tracking-wide mb-3 ${
                isIronMan ? 'text-[#00D9FF]/90 font-mono' : isMatrix ? 'text-[#00FF66]/90 font-mono' : isLight ? 'text-slate-700' : 'text-slate-200'
              }`}
            >
              "{profileData.tagline}"
            </motion.p>

            {/* Professional Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider mb-6 px-3 py-1.5 rounded-lg border ${
                isIronMan
                  ? 'bg-[#00D9FF]/10 border-[#00D9FF]/30 text-[#00D9FF]'
                  : isMatrix
                  ? 'bg-[#00FF66]/5 border-[#00FF66]/20 text-[#00FF66]'
                  : isLight
                  ? 'bg-slate-100 border-slate-200 text-slate-800'
                  : 'bg-white/5 border-white/10 text-slate-300'
              }`}
            >
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>{profileData.title}</span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed mb-8"
            >
              {profileData.objective}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto"
            >
              <a
                href="#projects"
                onClick={() => soundManager.playClick()}
                className={`w-full sm:w-auto px-8 py-4 rounded-xl font-heading font-black text-base uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-2xl hover:scale-105 active:scale-95 ${
                  isIronMan
                    ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white shadow-[0_0_25px_rgba(230,36,41,0.5)] border border-[#E62429]'
                    : isMatrix
                    ? 'bg-[#00FF66] text-black shadow-[0_0_25px_rgba(0,255,102,0.4)]'
                    : 'bg-[#F5C518] hover:bg-[#D4A900] text-black shadow-[0_0_25px_rgba(245,197,24,0.45)]'
                }`}
              >
                <span>{isIronMan ? 'EXPLORE STARK PROJECTS' : 'EXPLORE CASE FILES'}</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href={profileData.resumeDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className={`w-full sm:w-auto px-8 py-4 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 flex items-center justify-center gap-2 border ${
                  isIronMan
                    ? 'bg-[#050D18]/90 text-[#00D9FF] border-[#00D9FF]/40 hover:bg-[#00D9FF]/15'
                    : isLight
                    ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                    : isMatrix
                    ? 'bg-[#030704] text-[#00FF66] border-[#00FF66]/40 hover:bg-[#00FF66]/10'
                    : 'bg-[#171717] text-white border-white/10 hover:border-[#F5C518]/50 hover:bg-[#202020]'
                }`}
              >
                <FileDown className="w-4 h-4" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </motion.div>

            {/* Social channels */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-3 pt-4 border-t border-white/10 w-full"
            >
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mr-1">
                {isIronMan ? 'SECURE_CHANNELS:' : 'WAYNE_SECURE_CHANNELS:'}
              </span>
              {[
                { href: profileData.github, icon: <Github className="w-4 h-4" />, label: 'GitHub' },
                { href: profileData.leetcode, icon: <Code2 className="w-4 h-4" />, label: 'LeetCode' },
                { href: profileData.linkedin, icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
                { href: `mailto:${profileData.email}`, icon: <Mail className="w-4 h-4" />, label: 'Email' },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  aria-label={label}
                  className={`p-2.5 rounded-xl border transition-all hover:scale-110 active:scale-95 ${
                    isIronMan
                      ? 'bg-[#0B1524] border-[#00D9FF]/30 text-[#00D9FF] hover:bg-[#00D9FF]/20'
                      : isLight
                      ? 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-400'
                      : isMatrix
                      ? 'bg-[#030704] border-[#00FF66]/30 text-[#00FF66] hover:bg-[#00FF66]/10'
                      : 'bg-[#171717] border-[#292929] text-slate-300 hover:text-[#F5C518] hover:border-[#F5C518]/40'
                  }`}
                >
                  {icon}
                </a>
              ))}
            </motion.div>

          </div>

          {/* Right Column: High-Tech Portrait Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-full max-w-md">
              
              {/* Outer Glow Halo */}
              <div className={`absolute -inset-2 rounded-3xl opacity-30 blur-2xl ${
                isIronMan ? 'bg-[#00D9FF] animate-pulse' : isMatrix ? 'bg-[#00FF66] animate-bat-glow' : 'bg-[#F5C518] animate-bat-glow'
              }`} />

              {/* Tactical Chassis */}
              <div className={`relative rounded-3xl p-5 border shadow-2xl backdrop-blur-2xl overflow-hidden ${
                isIronMan
                  ? 'bg-[#050B14]/95 border-[#00D9FF]/40 shadow-[0_0_50px_rgba(0,217,255,0.25)]'
                  : isLight
                  ? 'bg-white/95 border-slate-300 shadow-slate-200/50'
                  : isMatrix
                  ? 'bg-[#030704]/95 border-[#00FF66]/40 shadow-[0_0_50px_rgba(0,255,102,0.2)]'
                  : 'bg-[#111111]/95 border-[#292929] shadow-[0_0_50px_rgba(0,0,0,0.9)]'
              }`}>
                
                {/* HUD Top Bar */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10 font-mono text-[11px]">
                  <div className="flex items-center gap-2">
                    {isIronMan ? (
                      <Zap className="w-4 h-4 text-[#00D9FF]" />
                    ) : (
                      <BatmanLogo size={18} className={isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'} />
                    )}
                    <span className="font-bold tracking-widest text-slate-300">
                      {isIronMan ? 'STARK_OS // MARK_85' : 'BATCOMPUTER_ID'}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    isIronMan
                      ? 'bg-[#00D9FF]/20 text-[#00D9FF]'
                      : isMatrix 
                      ? 'bg-[#00FF66]/20 text-[#00FF66]' 
                      : 'bg-[#F5C518]/20 text-[#F5C518]'
                  }`}>
                    {isIronMan ? 'ARC 100%' : 'ENCRYPTED'}
                  </span>
                </div>

                {/* Actual User Profile Image */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-black border border-white/10 group">
                  <img
                    src="/images/profile.jpg"
                    alt="Nainaru Thulasiram"
                    className="w-full h-full object-cover object-top filter contrast-[1.05] brightness-95 group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Corner HUD Brackets */}
                  <div className={`absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 pointer-events-none ${
                    isIronMan ? 'border-[#00D9FF]' : isMatrix ? 'border-[#00FF66]' : 'border-[#F5C518]'
                  }`} />
                  <div className={`absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 pointer-events-none ${
                    isIronMan ? 'border-[#00D9FF]' : isMatrix ? 'border-[#00FF66]' : 'border-[#F5C518]'
                  }`} />
                  <div className={`absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 pointer-events-none ${
                    isIronMan ? 'border-[#00D9FF]' : isMatrix ? 'border-[#00FF66]' : 'border-[#F5C518]'
                  }`} />
                  <div className={`absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 pointer-events-none ${
                    isIronMan ? 'border-[#00D9FF]' : isMatrix ? 'border-[#00FF66]' : 'border-[#F5C518]'
                  }`} />

                  {/* Floating Holographic Arc Reactor for Iron Man mode */}
                  {isIronMan && (
                    <div className="absolute bottom-4 right-4 z-20">
                      <ArcReactor size={85} />
                    </div>
                  )}

                  {/* Identification Pill */}
                  <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-white font-mono text-[10px] space-y-0.5">
                    <p className="font-bold text-white leading-tight">THULASIRAM</p>
                    <p className="text-slate-400 text-[9px] leading-tight flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-red-400" />
                      Tirupati, India
                    </p>
                  </div>
                </div>

                {/* HUD Footer Telemetry */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>VERIFIED PROFILE</span>
                  </div>
                  <span className={isIronMan ? 'text-[#00D9FF]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'}>
                    CGPA: {profileData.cgpa}
                  </span>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
