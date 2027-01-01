import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Briefcase, 
  Calendar, 
  Award, 
  ExternalLink, 
  ShieldCheck, 
  FolderOpen, 
  ChevronLeft, 
  ChevronRight, 
  Pause, 
  Play,
  Terminal,
  CheckCircle2,
  FileBadge,
  Maximize2,
  X,
  Zap
} from 'lucide-react';
import { experienceData, certificationsData, profileData } from '../data/portfolioData';
import { CertificationItem } from '../types';
import { BatmanEmblem } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { useModalBehavior } from '../hooks/useModalBehavior';

export const Experience: React.FC = () => {
  const { theme } = useTheme();
  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

  const [activeCertIdx, setActiveCertIdx] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);

  // Scroll-synchronized superhero logo riding along the Mission Logs vertical timeline
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 30%'],
  });
  const smoothTimeline = useSpring(timelineProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const logoTop = useTransform(smoothTimeline, [0, 1], ['2%', '96%']);
  const progressHeight = useTransform(smoothTimeline, [0, 1], ['0%', '100%']);

  const closeLightbox = useCallback(() => {
    soundManager.playClick();
    setLightboxCert(null);
  }, []);

  useModalBehavior(!!lightboxCert, closeLightbox);

  // Slow glide timer for certificates showcase
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setActiveCertIdx((prev) => (prev + 1) % certificationsData.length);
    }, 4500); // Slow, deliberate showcase pace
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const handleNext = () => {
    soundManager.playClick();
    setActiveCertIdx((prev) => (prev + 1) % certificationsData.length);
  };

  const handlePrev = () => {
    soundManager.playClick();
    setActiveCertIdx((prev) => (prev - 1 + certificationsData.length) % certificationsData.length);
  };

  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      {/* Background ambient gold & fog */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isIronMan
              ? 'bg-[#E62429]/10 border-[#B5121B]/50 text-[#D6A84F] shadow-[0_0_20px_rgba(230,36,41,0.2)]'
              : 'bg-batman-gold/10 border-batman-gold/30 text-batman-gold shadow-batman'
          }`}>
            {isSpider ? (
              <SpiderEmblem size={14} color="#E32636" />
            ) : isIronMan ? (
              <Zap className="w-3.5 h-3.5 text-[#00D9FF] fill-[#00D9FF]" />
            ) : (
              <BatmanEmblem className="w-3.5 h-3.5" color={isMatrix ? "#00FF66" : isLight ? "#D4A900" : "#F5C518"} />
            )}
            <span>
              {isSpider
                ? 'SPIDER-MAN // MISSION ARCHIVES'
                : isIronMan
                ? 'Stark Industries Operational Archives'
                : isMatrix
                ? 'Matrix Execution Logs'
                : 'Wayne Enterprises Operational Archives'}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            MISSION <span className={isSpider ? 'text-[#3B82F6]' : 'text-batman-gold'}>LOGS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            {isSpider
              ? 'Hover over any mission module to rotate it and reveal full responsibilities, architecture notes, and tech stack.'
              : isIronMan
              ? 'Stark R&D engineering log detailing enterprise internships, machine learning deployments, hackathon architectures, and flight-ready milestones.'
              : 'Investigative operational log detailing enterprise internships, machine learning deployments, hackathon architectures, and engineering milestones.'}
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className={`h-0.5 w-12 rounded-full ${isSpider ? 'bg-[#3B82F6]/60' : 'bg-batman-gold/50'}`} />
            {isSpider ? (
              <SpiderEmblem size={16} color="#E11D48" glow />
            ) : isIronMan ? (
              <Zap className="w-4 h-4 text-[#00D9FF] fill-[#00D9FF]" />
            ) : (
              <BatmanEmblem className="w-4 h-4" color={isMatrix ? "#00FF66" : isLight ? "#D4A900" : "#F5C518"} />
            )}
            <span className={`h-0.5 w-12 rounded-full ${isSpider ? 'bg-[#E11D48]/60' : 'bg-batman-gold/50'}`} />
          </div>
        </div>

        {/* Vertical Investigation Timeline with Scroll-Synced Theme Superhero Logo */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto mb-28">
          {/* Base timeline line */}
          <div className={`absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] pointer-events-none ${
            isSpider
              ? 'bg-[#3B82F6]/25'
              : isIronMan
              ? 'bg-[#00D9FF]/20'
              : isMatrix
              ? 'bg-[#00FF66]/20'
              : isLight
              ? 'bg-slate-300'
              : 'bg-[#F5C518]/20'
          }`} />

          {/* Live animated progress fill line tied to actual scroll */}
          <motion.div
            style={{ height: progressHeight }}
            className={`absolute top-0 left-4 sm:left-1/2 -translate-x-1/2 w-[3px] rounded-full pointer-events-none ${
              isSpider
                ? 'bg-gradient-to-b from-[#3B82F6] via-[#E11D48] to-[#E11D48] shadow-[0_0_12px_rgba(225,29,72,0.7)]'
                : isIronMan
                ? 'bg-gradient-to-b from-[#00D9FF] via-[#D6A84F] to-[#E62429] shadow-[0_0_12px_rgba(0,217,255,0.75)]'
                : isMatrix
                ? 'bg-gradient-to-b from-[#00FF66] to-[#00FF41] shadow-[0_0_12px_rgba(0,255,102,0.7)]'
                : isLight
                ? 'bg-gradient-to-b from-orange-400 to-orange-600'
                : 'bg-gradient-to-b from-[#F5C518] to-[#D4A900] shadow-[0_0_12px_rgba(245,197,24,0.65)]'
            }`}
          />

          {/* Single Moving Superhero Logo centered strictly on the timeline line */}
          <motion.div
            style={{ top: logoTop }}
            className="absolute left-4 sm:left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
          >
            {isSpider ? (
              <div className="w-11 h-11 rounded-full bg-[#071026] border-2 border-[#E11D48] flex items-center justify-center shadow-[0_0_24px_rgba(225,29,72,0.75)]">
                <SpiderEmblem size={24} color="#E11D48" glow />
              </div>
            ) : isIronMan ? (
              <div className="relative w-12 h-12 rounded-full bg-[#08090D] border-2 border-[#00D9FF] flex items-center justify-center shadow-[0_0_26px_rgba(0,217,255,0.85)]">
                <div className="absolute inset-1 rounded-full border border-dashed border-[#D6A84F] animate-spin-slow" />
                <Zap className="w-5 h-5 text-[#00D9FF] fill-[#00D9FF]" />
              </div>
            ) : isMatrix ? (
              <div className="w-11 h-11 rounded-full bg-[#020703] border-2 border-[#00FF66] flex items-center justify-center shadow-[0_0_22px_rgba(0,255,102,0.75)]">
                <Terminal className="w-5 h-5 text-[#00FF66]" />
              </div>
            ) : isLight ? (
              <div className="w-10 h-10 rounded-full bg-white border-2 border-orange-500 flex items-center justify-center shadow-lg">
                <Briefcase className="w-4 h-4 text-orange-500" />
              </div>
            ) : (
              <div className="w-11 h-11 rounded-full bg-[#111111] border-2 border-[#F5C518] flex items-center justify-center shadow-[0_0_24px_rgba(245,197,24,0.75)]">
                <BatmanEmblem className="w-6 h-6" color="#F5C518" />
              </div>
            )}
          </motion.div>

          <div className="space-y-12">
            {experienceData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.role + idx}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className={`absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl border-2 flex items-center justify-center z-10 hover:scale-110 transition-transform cursor-pointer group ${
                    isSpider
                      ? 'bg-[#0D1B3D] border-[#3B82F6] shadow-[0_0_16px_rgba(59,130,246,0.45)]'
                      : 'bg-gotham-surface border-batman-gold/50 shadow-[0_0_15px_rgba(245,197,24,0.3)]'
                  }`}>
                    <span className={`font-mono text-[10px] font-black ${isSpider ? 'text-[#E11D48]' : 'text-batman-gold'}`}>
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Mission Log Card: 3D Rotating Flip Card across ALL themes */}
                  <div className="w-full sm:w-1/2 pl-12 pr-1 sm:pl-0 sm:px-8 lg:px-10">
                    <div className="mission-flip-scene w-full min-h-[290px] sm:min-h-[300px]" tabIndex={0}>
                      <div className="mission-flip-inner min-h-[290px] sm:min-h-[300px]">
                        {/* Front Face */}
                        <div className={`mission-flip-face absolute inset-0 p-6 sm:p-7 rounded-2xl border flex flex-col justify-between overflow-hidden ${
                          isSpider
                            ? 'bg-gradient-to-br from-[#0D1B3D] via-[#132652] to-[#071026] border-[#3B82F6]/50 shadow-[0_0_28px_rgba(37,99,235,0.28)]'
                            : isIronMan
                            ? 'bg-gradient-to-br from-[#1A080B] via-[#120608] to-[#08090D] border-[#B5121B]/55 shadow-[0_0_28px_rgba(230,36,41,0.22)]'
                            : isMatrix
                            ? 'bg-[#030704]/95 border-[#00FF66]/45 shadow-[0_0_25px_rgba(0,255,102,0.16)]'
                            : isLight
                            ? 'bg-white border-amber-400/50 shadow-xl'
                            : 'bg-gotham-surface/95 backdrop-blur-xl border-[#F5C518]/35 shadow-xl'
                        }`}>
                          <div>
                            <div className={`flex items-center justify-between mb-4 border-b pb-3 ${
                              isSpider ? 'border-[#3B82F6]/25' : isIronMan ? 'border-[#B5121B]/30' : isLight ? 'border-slate-200' : 'border-gotham-border/60'
                            }`}>
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase border ${
                                isSpider
                                  ? 'bg-[#E11D48]/20 text-[#F8FAFC] border-[#E11D48]/50'
                                  : isIronMan
                                  ? 'bg-[#E62429]/20 text-[#D6A84F] border-[#E62429]/45'
                                  : isMatrix
                                  ? 'bg-[#00FF66]/15 text-[#00FF66] border-[#00FF66]/40'
                                  : 'bg-batman-gold/15 text-batman-gold border-batman-gold/30'
                              }`}>
                                {item.badge}
                              </span>
                              <span className={`text-[11px] font-mono font-semibold ${
                                isSpider ? 'text-[#60A5FA]' : isIronMan ? 'text-[#00D9FF]' : 'text-batman-gold'
                              }`}>
                                {item.period}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              {isSpider ? (
                                <SpiderEmblem size={16} color="#E11D48" />
                              ) : isIronMan ? (
                                <Zap className="w-4 h-4 text-[#00D9FF]" />
                              ) : (
                                <BatmanEmblem className="w-4 h-4" color={isMatrix ? '#00FF66' : isLight ? '#D4A900' : '#F5C518'} />
                              )}
                              <span className="text-[10px] font-mono text-theme-muted uppercase tracking-widest">
                                LOG #{idx + 101}
                              </span>
                            </div>
                            <h3 className={`text-xl sm:text-2xl font-black font-display tracking-wide mb-1.5 leading-snug ${
                              isLight ? 'text-slate-900' : 'text-theme-heading'
                            }`}>
                              {item.role}
                            </h3>
                            <p className={`text-sm font-semibold font-mono ${
                              isSpider ? 'text-[#60A5FA]' : isIronMan ? 'text-[#D6A84F]' : 'text-batman-gold/90'
                            }`}>
                              {item.organization}
                            </p>
                          </div>
                          <div className={`pt-4 border-t flex items-center justify-between text-[11px] font-mono text-theme-muted ${
                            isSpider ? 'border-[#3B82F6]/25' : isLight ? 'border-slate-200' : 'border-gotham-border/50'
                          }`}>
                            <span className="truncate">{item.technologies.slice(0, 3).join(' • ')}</span>
                            <span className={`font-bold tracking-wider uppercase whitespace-nowrap ml-2 ${
                              isSpider ? 'text-[#E11D48]' : isIronMan ? 'text-[#00D9FF]' : 'text-batman-gold'
                            }`}>
                              Hover to Flip ↻
                            </span>
                          </div>
                        </div>

                        {/* Back Face (revealed on hover rotation) */}
                        <div className={`mission-flip-face mission-flip-back absolute inset-0 p-6 sm:p-7 rounded-2xl border flex flex-col justify-between overflow-y-auto ${
                          isSpider
                            ? 'bg-gradient-to-br from-[#1E1038] via-[#0D1B3D] to-[#1A0B24] border-[#E11D48]/65 shadow-[0_0_36px_rgba(225,29,72,0.35)]'
                            : isIronMan
                            ? 'bg-gradient-to-br from-[#0B1628] via-[#1A080B] to-[#08090D] border-[#00D9FF]/60 shadow-[0_0_32px_rgba(0,217,255,0.25)]'
                            : isMatrix
                            ? 'bg-[#041208] border-[#00FF66]/70 shadow-[0_0_30px_rgba(0,255,102,0.25)]'
                            : isLight
                            ? 'bg-slate-50 border-amber-500 shadow-2xl'
                            : 'bg-[#14120B] border-[#F5C518]/65 shadow-[0_0_30px_rgba(245,197,24,0.22)]'
                        }`}>
                          <div>
                            <div className={`flex items-center justify-between mb-3 pb-2 border-b ${
                              isSpider ? 'border-[#E11D48]/30' : isIronMan ? 'border-[#00D9FF]/30' : isLight ? 'border-amber-200' : 'border-batman-gold/30'
                            }`}>
                              <span className={`text-[10px] font-mono font-bold tracking-widest uppercase ${
                                isSpider ? 'text-[#E11D48]' : isIronMan ? 'text-[#00D9FF]' : 'text-batman-gold'
                              }`}>
                                DECLASSIFIED // LOG #{idx + 101}
                              </span>
                              <span className={`text-[10px] font-mono ${isSpider ? 'text-[#93C5FD]' : 'text-theme-muted'}`}>
                                {item.period}
                              </span>
                            </div>
                            <ul className="space-y-2 mb-4">
                              {item.description.map((point, pIdx) => (
                                <li key={pIdx} className={`text-xs leading-relaxed flex items-start gap-2 ${
                                  isLight ? 'text-slate-700' : 'text-theme-heading/90'
                                }`}>
                                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                                    isSpider ? 'bg-[#3B82F6]' : isIronMan ? 'bg-[#00D9FF]' : 'bg-batman-gold'
                                  }`} />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className={`flex flex-wrap gap-1.5 pt-2.5 border-t ${
                            isSpider ? 'border-[#3B82F6]/25' : isLight ? 'border-slate-200' : 'border-gotham-border/50'
                          }`}>
                            {item.technologies.map((tech) => (
                              <span
                                key={tech}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-mono border ${
                                  isSpider
                                    ? 'bg-[#071026] text-[#93C5FD] border-[#3B82F6]/40'
                                    : isIronMan
                                    ? 'bg-[#08090D] text-[#D6A84F] border-[#B5121B]/45'
                                    : isMatrix
                                    ? 'bg-[#020703] text-[#00FF66] border-[#00FF66]/40'
                                    : isLight
                                    ? 'bg-white text-slate-800 border-slate-300'
                                    : 'bg-gotham-card text-theme-muted border-gotham-border'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BATMAN-THEMED CLASSIFIED CERTIFICATES SECTION */}
        <div className="mt-16 pt-12 border-t border-gotham-border/80">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-batman-gold/10 border border-batman-gold/25 text-batman-gold text-[11px] font-mono font-bold tracking-widest uppercase mb-2">
                <FileBadge className="w-3.5 h-3.5" />
                <span>Verified Credentials & Licenses</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black font-display tracking-wider text-theme-heading uppercase">
                CLASSIFIED <span className="text-batman-gold">CREDENTIALS</span>
              </h3>
              <p className="text-xs sm:text-sm text-theme-muted max-w-xl mt-1">
                Official verified certificates awarded by Infosys Springboard, SmartBridge AICTE, byteXL Algorithms, Cisco Networking Academy, CodSoft, and Wadhwani Foundation.
              </p>
            </div>

            {/* Google Drive Folder Link & Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className="p-2.5 rounded-xl bg-gotham-surface border border-gotham-border hover:border-batman-gold/40 text-theme-muted hover:text-batman-gold transition-colors flex items-center gap-1.5 text-xs font-mono"
                title={isAutoPlay ? "Pause slow showcase" : "Resume slow showcase"}
              >
                {isAutoPlay ? <Pause className="w-4 h-4 text-batman-gold" /> : <Play className="w-4 h-4 text-batman-gold" />}
                <span className="hidden sm:inline">{isAutoPlay ? 'Slow Glide' : 'Paused'}</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-xl bg-gotham-surface border border-gotham-border hover:border-batman-gold/50 text-theme-muted hover:text-batman-gold transition-colors"
                  aria-label="Previous credential"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-xl bg-gotham-surface border border-gotham-border hover:border-batman-gold/50 text-theme-muted hover:text-batman-gold transition-colors"
                  aria-label="Next credential"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <a
                href={profileData.certificatesDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playBatSignal()}
                className="px-4 py-2.5 rounded-xl bg-batman-gold text-gotham-bg font-bold text-xs uppercase tracking-wider font-sans hover:bg-batman-yellow transition-all flex items-center gap-2 shadow-batman"
              >
                <FolderOpen className="w-4 h-4" />
                <span>Open All in Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Featured Dynamic Slow Showcase Banner with Certificate Image */}
          <div className="relative mb-12">
            <AnimatePresence mode="wait">
              {(() => {
                const cert = certificationsData[activeCertIdx];
                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="p-6 sm:p-8 rounded-3xl bg-gotham-surface/95 backdrop-blur-2xl border-2 border-batman-gold/40 shadow-2xl relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-80 h-80 bg-batman-gold/5 rounded-full blur-[90px] pointer-events-none" />
                    
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                      
                      {/* Left: Certificate Image Preview */}
                      <div className="lg:col-span-5 relative group cursor-pointer" onClick={() => setLightboxCert(cert)}>
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 border-2 border-batman-gold/30 group-hover:border-batman-gold transition-all shadow-xl relative">
                          <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="p-3 rounded-full bg-black/70 text-batman-gold border border-batman-gold/50 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Maximize2 className="w-5 h-5" />
                            </div>
                          </div>
                        </div>
                        <span className="block text-center font-mono text-[10px] text-theme-muted mt-2">
                          [Click image to view full high-resolution certificate]
                        </span>
                      </div>

                      {/* Right: Certificate Details */}
                      <div className="lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-batman-gold/20 text-batman-gold border border-batman-gold/40">
                            {cert.category}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            {isSpider ? 'VERIFIED EARTH-616 CREDENTIAL' : isIronMan ? 'VERIFIED STARK CREDENTIAL' : isMatrix ? 'VERIFIED NODE CREDENTIAL' : isLight ? 'VERIFIED CREDENTIAL' : 'VERIFIED GOTHAM CREDENTIAL'}
                          </span>
                          {cert.duration && (
                            <span className="text-xs font-mono text-theme-muted">
                              Duration: {cert.duration}
                            </span>
                          )}
                        </div>

                        <h4 className="text-xl sm:text-2xl font-extrabold font-display tracking-wide text-theme-heading mb-2">
                          {cert.title}
                        </h4>
                        
                        <p className="text-sm font-semibold text-batman-gold font-mono mb-4">
                          Issued by: {cert.issuer} {cert.date && `• ${cert.date}`}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2 mb-6">
                          <span className="text-xs font-mono text-theme-muted self-center mr-1">Skills Verified:</span>
                          {cert.skillsCovered.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-lg bg-gotham-card text-xs font-mono text-theme-heading border border-gotham-border"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gotham-border/60">
                          <button
                            onClick={() => setLightboxCert(cert)}
                            className="px-4 py-2.5 rounded-xl bg-batman-gold text-black font-bold text-xs uppercase tracking-wider font-mono hover:bg-batman-yellow transition-all flex items-center gap-1.5 shadow-batman"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Preview Full Certificate</span>
                          </button>

                          <a
                            href={cert.driveLink || profileData.certificatesDriveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundManager.playClick()}
                            className="px-4 py-2.5 rounded-xl bg-gotham-card hover:bg-batman-gold/15 border border-batman-gold/40 hover:border-batman-gold text-batman-gold font-bold text-xs uppercase tracking-wider font-mono transition-all flex items-center gap-1.5"
                          >
                            <span>Open in Google Drive</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>

            {/* Stepper Dots */}
            <div className="flex items-center justify-center gap-2 mt-5">
              {certificationsData.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveCertIdx(dotIdx);
                  }}
                  className={`h-2 transition-all rounded-full ${
                    dotIdx === activeCertIdx
                      ? 'w-8 bg-batman-gold shadow-[0_0_8px_rgba(245,197,24,0.6)]'
                      : 'w-2 bg-gotham-border hover:bg-theme-muted'
                  }`}
                  aria-label={`Jump to credential ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Grid of All 6 Visible Certificates with Full Preview Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, cIdx) => (
              <motion.div
                key={cert.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  soundManager.playClick();
                  setActiveCertIdx(cIdx);
                }}
                className={`rounded-2xl overflow-hidden bg-gotham-surface/90 backdrop-blur-md border transition-all cursor-pointer relative group flex flex-col justify-between ${
                  cIdx === activeCertIdx 
                    ? 'border-batman-gold bg-batman-gold/[0.04] shadow-batman' 
                    : 'border-gotham-border hover:border-batman-gold/40'
                }`}
              >
                {/* Certificate Image Thumbnail */}
                <div 
                  className="relative aspect-[16/10] overflow-hidden bg-black/60 group/img"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxCert(cert);
                  }}
                >
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-black/70 text-batman-gold border border-batman-gold/40 backdrop-blur-md">
                      {cert.category}
                    </span>
                  </div>

                  <div className="absolute top-2.5 right-2.5 opacity-0 group-hover/img:opacity-100 transition-opacity">
                    <div className="p-2 rounded-xl bg-black/80 text-batman-gold border border-batman-gold/50 hover:bg-batman-gold hover:text-black transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono text-theme-muted">
                        #CERT-0{cIdx + 1}
                      </span>
                      {cert.date && (
                        <span className="text-[10px] font-mono text-batman-gold">
                          {cert.date}
                        </span>
                      )}
                    </div>

                    <h5 className="text-sm font-bold font-sans text-theme-heading group-hover:text-batman-gold transition-colors mb-1 line-clamp-2">
                      {cert.title}
                    </h5>

                    <p className="text-xs text-theme-muted mb-3 font-mono">
                      {cert.issuer}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {cert.skillsCovered.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded bg-gotham-card text-[10px] font-mono text-theme-muted border border-gotham-border"
                        >
                          {skill}
                        </span>
                      ))}
                      {cert.skillsCovered.length > 3 && (
                        <span className="px-1.5 py-0.5 text-[10px] font-mono text-batman-gold">
                          +{cert.skillsCovered.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gotham-border/50 text-[11px] font-mono">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxCert(cert);
                      }}
                      className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>

                    <a
                      href={cert.driveLink || profileData.certificatesDriveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-batman-gold hover:underline flex items-center gap-1 font-bold"
                    >
                      <span>Drive Folder</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>

      {/* Lightbox Modal for Certificate High-Resolution Document Inspection (Portaled above all sections) */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {lightboxCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[10050] flex items-center justify-center p-4 sm:p-8 bg-[#040406]/95 backdrop-blur-md overscroll-none"
              role="dialog"
              aria-modal="true"
              aria-label={lightboxCert.title}
            >
              {/* Fixed Always-Visible Top-Right Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                className={`fixed top-4 right-4 sm:top-6 sm:right-6 z-[10055] w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-200 hover:scale-110 active:scale-95 shadow-2xl cursor-pointer ${
                  isSpider
                    ? 'bg-[#071026]/90 border-[#E11D48]/80 text-white hover:bg-[#E11D48]'
                    : isIronMan
                    ? 'bg-black/80 border-[#00D9FF]/70 text-[#00D9FF] hover:bg-[#E62429] hover:border-[#E62429] hover:text-white'
                    : isMatrix
                    ? 'bg-black/80 border-[#00FF66]/70 text-[#00FF66] hover:bg-[#00FF66] hover:text-black'
                    : isLight
                    ? 'bg-white/95 border-orange-500/70 text-[#111111] hover:bg-orange-500 hover:text-white'
                    : 'bg-black/80 border-[#F5C518]/70 text-[#F5C518] hover:bg-[#F5C518] hover:text-black hover:shadow-[0_0_20px_rgba(245,197,24,0.6)]'
                }`}
                aria-label="Close certificate preview"
                title="Close (ESC)"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
                className={`max-w-4xl w-full max-h-[88vh] flex flex-col rounded-3xl overflow-hidden shadow-2xl relative border ${
                  isSpider
                    ? 'bg-[#071026] border-[#E11D48]/70 shadow-[0_0_65px_rgba(37,99,235,0.45)]'
                    : isIronMan
                    ? 'bg-[#08090D] border-[#E62429]/60 shadow-[0_0_60px_rgba(230,36,41,0.3)]'
                    : isMatrix
                    ? 'bg-[#030704] border-[#00FF66]/60 shadow-[0_0_60px_rgba(0,255,102,0.25)]'
                    : isLight
                    ? 'bg-white border-slate-200 shadow-2xl'
                    : 'bg-[#0E0E0E] border-[#F5C518]/50 shadow-[0_0_60px_rgba(245,197,24,0.25)]'
                }`}
              >
                <div className={`max-h-[66vh] p-2 sm:p-4 flex items-center justify-center overflow-hidden ${
                  isLight ? 'bg-[#F3F4F6]' : 'bg-black'
                }`}>
                  <img
                    src={lightboxCert.imageUrl}
                    alt={lightboxCert.title}
                    className="max-h-[62vh] max-w-full w-auto h-auto object-contain rounded-xl"
                  />
                </div>

                <div className={`p-5 sm:p-6 border-t ${
                  isSpider
                    ? 'bg-[#0D1B3D] border-[#3B82F6]/35'
                    : isIronMan
                    ? 'bg-[#0E131D] border-[#00D9FF]/25'
                    : isMatrix
                    ? 'bg-[#020A04] border-[#00FF66]/25'
                    : isLight
                    ? 'bg-white border-slate-200'
                    : 'bg-[#111111] border-white/10'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border ${
                      isSpider
                        ? 'bg-[#E11D48]/18 text-[#F8FAFC] border-[#E11D48]/50'
                        : isIronMan
                        ? 'bg-[#E62429]/15 text-[#D6A84F] border-[#E62429]/40'
                        : isMatrix
                        ? 'bg-[#00FF66]/15 text-[#00FF66] border-[#00FF66]/40'
                        : isLight
                        ? 'bg-orange-500/12 text-orange-600 border-orange-500/40'
                        : 'bg-[#F5C518]/15 text-[#F5C518] border-[#F5C518]/40'
                    }`}>
                      {lightboxCert.category}
                    </span>
                    <a
                      href={lightboxCert.driveLink || profileData.certificatesDriveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                        isSpider
                          ? 'bg-gradient-to-r from-[#E11D48] to-[#2563EB] text-white shadow-[0_0_20px_rgba(37,99,235,0.45)] hover:brightness-110'
                          : isIronMan
                          ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white'
                          : isMatrix
                          ? 'bg-[#00FF66] text-black'
                          : isLight
                          ? 'bg-orange-500 text-white hover:bg-orange-600'
                          : 'bg-[#F5C518] text-black hover:bg-[#D4A900]'
                      }`}
                    >
                      <span>Open in Google Drive</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <h3 className={`text-lg sm:text-xl font-bold font-sans mb-1 ${isLight ? 'text-[#111111]' : 'text-white'}`}>
                    {lightboxCert.title}
                  </h3>
                  
                  <p className={`text-xs font-mono ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    Issued by: {lightboxCert.issuer} {lightboxCert.duration && `• ${lightboxCert.duration}`}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </section>
  );
};
