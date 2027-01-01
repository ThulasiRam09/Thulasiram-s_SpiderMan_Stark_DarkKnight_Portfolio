import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem, WebCorner } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2, 
  Landmark, 
  Trophy, 
  Cpu, 
  ShieldCheck, 
  Info,
  Zap
} from 'lucide-react';

export const Projects: React.FC = () => {
  const { theme } = useTheme();
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';

  return (
    <section
      id="projects"
      className={`py-24 relative overflow-hidden transition-colors duration-700 ${
        isSpider
          ? 'bg-gradient-to-b from-[#10070B] via-[#19090F] to-[#10070B] border-y border-[#E32636]/25'
          : ''
      }`}
    >
      {/* Dedicated Spider-Man crimson & web backdrop (Spider-Verse mode) */}
      {isSpider && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute top-16 left-[-10%] w-[520px] h-[520px] rounded-full bg-gradient-radial from-[#E32636]/18 via-[#B5121B]/10 to-transparent blur-[130px]" />
          <div className="absolute bottom-12 right-[-8%] w-[460px] h-[460px] rounded-full bg-gradient-radial from-[#174A80]/22 via-[#10070B]/20 to-transparent blur-[120px]" />
          <WebCorner position="top-left" className="absolute top-0 left-0 w-52 sm:w-72" color="#BFC7D5" opacity={0.22} />
          <WebCorner position="bottom-right" className="absolute bottom-0 right-0 w-52 sm:w-72" color="#E32636" opacity={0.24} />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isSpider
              ? 'bg-[#210B12]/90 border-[#E32636]/55 text-[#FFFFFF] shadow-[0_0_20px_rgba(227,38,54,0.28)]'
              : isIronMan
              ? 'bg-[#E62429]/10 border-[#E62429]/40 text-[#E62429]'
              : isMatrix
              ? 'bg-[#00FF66]/10 border-[#00FF66]/30 text-[#00FF66]'
              : 'bg-white/5 border-white/10 text-[#F5C518]'
          }`}>
            {isSpider ? <SpiderEmblem size={14} color="#E32636" /> : isIronMan ? <Zap className="w-3.5 h-3.5 text-[#00D9FF]" /> : <BatmanLogo size={14} glow={false} />}
            <span>{isSpider ? 'SPIDER-MAN // CLASSIFIED MISSION FILES' : isIronMan ? 'STARK ADVANCED REPOSITORY' : 'WAYNE ENTERPRISES REPOSITORY'}</span>
          </div>

          <h2 className={`text-4xl sm:text-6xl font-heading font-black tracking-tight uppercase mb-4 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            CLASSIFIED{' '}
            <span className={
              isSpider ? 'text-[#E32636] drop-shadow-[0_0_22px_rgba(227,38,54,0.45)]' : isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
            }>
              {isSpider ? 'MULTIVERSE CASE FILES' : isIronMan ? 'STARK ENGINEERING PANELS' : 'GOTHAM CASE FILES'}
            </span>
          </h2>

          <p className={`text-sm sm:text-base leading-relaxed ${isSpider ? 'text-[#C5B9BD]' : 'text-theme-muted'}`}>
            Declassified software applications, enterprise backend architectures, and full-stack interactive systems engineered with production-ready standards.
          </p>
        </div>

        {/* 1. TOP HIGHLIGHT CASE FILES: Smart Procurement, Thulasi Bank, HandCricket */}
        <div className="mb-6 flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full animate-ping ${
            isSpider ? 'bg-[#E32636]' : isIronMan ? 'bg-[#E62429]' : isMatrix ? 'bg-[#00FF66]' : 'bg-[#F5C518]'
          }`} />
          <h3 className={`font-heading text-xl sm:text-2xl font-black uppercase tracking-wider ${
            isSpider ? 'text-[#E32636]' : isIronMan ? 'text-[#D6A84F]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
          }`}>
            PRIMARY HIGHLIGHT DOSSIERS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {projectsData.filter(p => p.isHighlight).map((project, idx) => {
            const hasAppPreview = project.screenshotUrl?.startsWith('/images/projects/');
            const isChess = project.id === 'chess-arena';
            const isShowcase = isChess || project.id === 'code-arena';
            const isLiveDemoInProgress = !project.liveUrl && Boolean(project.badgeText?.toLowerCase().includes('in progress'));

            return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                isSpider
                  ? 'bg-gradient-to-br from-[#210B12] via-[#19090F] to-[#10070B] border-[#E32636]/45 hover:border-[#E32636] shadow-[0_0_32px_rgba(181,18,27,0.22)] hover:shadow-[0_0_46px_rgba(227,38,54,0.42)]'
                  : isLight
                  ? 'bg-white border-amber-400/40 shadow-xl'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/50 hover:border-[#E62429] shadow-[0_0_35px_rgba(230,36,41,0.25)] hover:shadow-[0_0_45px_rgba(230,36,41,0.45)]'
                  : isMatrix
                  ? 'bg-[#030704]/90 border-[#00FF66]/50 shadow-[0_0_40px_rgba(0,255,102,0.15)] hover:border-[#00FF66]'
                  : isChess
                  ? 'bg-[#111111]/95 backdrop-blur-xl border-[#F5C518]/45 shadow-2xl hover:border-cyan-400/70 hover:shadow-[0_0_35px_rgba(0,217,255,0.22),0_0_45px_rgba(168,85,247,0.22)]'
                  : hasAppPreview
                  ? 'bg-[#111111]/95 backdrop-blur-xl border-[#F5C518]/45 shadow-2xl hover:border-orange-400/70 hover:shadow-[0_0_35px_rgba(59,130,246,0.22),0_0_45px_rgba(249,115,22,0.22)]'
                  : 'bg-[#111111]/95 backdrop-blur-xl border-[#F5C518]/40 shadow-2xl hover:border-[#F5C518] hover:shadow-[0_0_40px_rgba(245,197,24,0.2)]'
              }`}
            >
              {/* Subtle Spider-Web corner emerging on hover */}
              {isSpider && (
                <WebCorner
                  position="top-right"
                  className="absolute top-0 right-0 w-36 transition-opacity duration-500 opacity-15 group-hover:opacity-55"
                  color="#BFC7D5"
                />
              )}

              {/* Corner Glow */}
              <div className={`absolute top-0 right-0 w-44 h-44 rounded-full blur-[60px] pointer-events-none ${
                isSpider ? 'bg-[#E32636]/18' : isIronMan ? 'bg-[#E62429]/15' : isMatrix ? 'bg-[#00FF66]/10' : isChess ? 'bg-cyan-500/10' : 'bg-[#F5C518]/10'
              }`} />

              <div>
                {/* Header Case Tag */}
                <div className={`flex items-center justify-between pb-3 mb-4 border-b ${isSpider ? 'border-[#E32636]/25' : 'border-white/10'}`}>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-bold border ${
                    isSpider
                      ? 'bg-[#E32636]/18 border-[#E32636]/55 text-[#FFFFFF]'
                      : isIronMan
                      ? 'bg-[#E62429]/15 border-[#E62429]/40 text-[#E62429]'
                      : isMatrix
                      ? 'bg-[#00FF66]/15 border-[#00FF66]/30 text-[#00FF66]'
                      : 'bg-[#F5C518]/15 border-[#F5C518]/30 text-[#F5C518]'
                  }`}>
                    {isSpider ? <SpiderEmblem size={13} color="#E32636" /> : isIronMan ? <Zap className="w-3 h-3" /> : <BatmanLogo size={12} glow={false} />}
                    {project.caseFileNumber}
                  </span>

                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
                    isSpider
                      ? 'bg-[#174A80]/30 text-[#BFC7D5] border-[#174A80]/70 font-semibold'
                      : isChess && !isIronMan && !isMatrix && !isLight
                      ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-cyan-300 border-cyan-400/30 font-bold'
                      : 'bg-white/5 text-slate-400 border-white/10'
                  }`}>
                    {project.badgeText}
                  </span>
                </div>

                {/* Live Deployed Application Preview Screenshot (for real app screenshots like Chess Arena) */}
                {hasAppPreview && (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      soundManager.playClick();
                      setActiveModalProject(project);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        soundManager.playClick();
                        setActiveModalProject(project);
                      }
                    }}
                    className={`relative aspect-[16/9] rounded-2xl overflow-hidden mb-5 border cursor-pointer group/preview ${
                      isSpider
                        ? 'border-[#E32636]/45 group-hover:border-[#E32636]'
                        : isIronMan
                        ? 'border-[#B5121B]/50 group-hover:border-[#E62429]'
                        : isMatrix
                        ? 'border-[#00FF66]/40 group-hover:border-[#00FF66]'
                        : isLight
                        ? 'border-slate-200'
                        : 'border-white/15 group-hover:border-cyan-400/60'
                    } bg-[#060913] shadow-lg`}
                    title={`Click to inspect ${project.title} details`}
                  >
                    <img
                      src={project.screenshotUrl}
                      alt={`${project.title} Live Preview`}
                      className="w-full h-full min-h-[160px] object-cover object-top transition-transform duration-500 group-hover:scale-105 block"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-70 group-hover/preview:opacity-40 transition-opacity" />
                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90">
                      Click for Architecture &amp; Specs
                    </div>
                  </div>
                )}

                <h4 className={`text-2xl font-heading font-black tracking-wide uppercase mb-1 leading-tight transition-colors ${
                  isSpider ? 'text-[#FFFFFF] group-hover:text-[#E32636]' : isLight ? 'text-slate-900 group-hover:text-amber-600' : isIronMan ? 'text-white group-hover:text-[#E62429]' : isMatrix ? 'text-white group-hover:text-[#00FF66]' : 'text-white group-hover:text-[#F5C518]'
                }`}>
                  {project.title}
                </h4>

                <p className={`text-xs font-mono mb-4 line-clamp-1 ${isSpider ? 'text-[#BFC7D5]' : 'text-slate-400'}`}>
                  {project.subtitle}
                </p>

                <p className={`text-sm mb-5 leading-relaxed line-clamp-3 ${isSpider ? 'text-[#C5B9BD]' : 'text-theme-muted'}`}>
                  {project.description}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2 mb-6">
                  {project.features.slice(0, isShowcase ? 4 : 3).map((feat, fIdx) => (
                    <div key={fIdx} className={`flex items-start gap-2 text-xs ${isSpider ? 'text-[#FFFFFF]/90' : 'text-slate-300'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                        isSpider ? 'bg-[#E32636]' : isIronMan ? 'bg-[#E62429]' : isMatrix ? 'bg-[#00FF66]' : 'bg-[#F5C518]'
                      }`} />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.slice(0, isShowcase ? 9 : 5).map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
                        isSpider
                          ? 'bg-[#10070B]/90 text-[#BFC7D5] border-[#B5121B]/50'
                          : isIronMan
                          ? 'bg-[#1A080B] text-[#D6A84F] border-[#B5121B]/40'
                          : isMatrix
                          ? 'bg-[#00FF66]/10 text-[#00FF66] border-[#00FF66]/20'
                          : isLight
                          ? 'bg-slate-100 text-slate-800 border-slate-200'
                          : 'bg-white/5 text-slate-300 border-white/10'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveModalProject(project);
                  }}
                  className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border ${
                    project.liveUrl
                      ? isSpider
                        ? 'bg-[#10070B] text-[#BFC7D5] border-[#E32636]/55 hover:border-[#E32636] hover:text-white'
                        : isIronMan
                        ? 'bg-[#1A080B] text-[#D6A84F] border-[#B5121B]/60 hover:border-[#E62429] hover:text-white'
                        : isMatrix
                        ? 'bg-[#00FF66]/10 text-[#00FF66] border-[#00FF66]/40 hover:bg-[#00FF66]/20'
                        : isLight
                        ? 'bg-slate-100 text-slate-900 border-slate-300 hover:bg-slate-200'
                        : 'bg-white/5 text-white border-[#F5C518]/40 hover:border-[#F5C518] hover:bg-white/10'
                      : isSpider
                      ? 'bg-gradient-to-r from-[#E32636] to-[#B5121B] text-white hover:brightness-110 border-[#E32636] shadow-[0_0_20px_rgba(227,38,54,0.4)]'
                      : isIronMan
                      ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white hover:brightness-110 border-[#E62429] shadow-stark-red'
                      : isMatrix
                      ? 'bg-[#00FF66]/20 text-[#00FF66] border-[#00FF66]/40 hover:bg-[#00FF66] hover:text-black'
                      : 'bg-[#F5C518] hover:bg-[#D4A900] text-black shadow-batman border-transparent'
                  }`}
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playClick()}
                    className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 hover:scale-[1.03] active:scale-95 ${
                      isSpider
                        ? 'bg-gradient-to-r from-[#E32636] to-[#B5121B] text-white border border-[#BFC7D5]/30 shadow-[0_0_18px_rgba(227,38,54,0.45)] hover:shadow-[0_0_28px_rgba(227,38,54,0.75)]'
                        : isIronMan
                        ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white border border-[#D6A84F]/50 shadow-[0_0_18px_rgba(230,36,41,0.45)] hover:shadow-[0_0_26px_rgba(230,36,41,0.75)]'
                        : isMatrix
                        ? 'bg-[#00FF66] text-black hover:bg-[#33FF88] shadow-[0_0_18px_rgba(0,255,102,0.45)] hover:shadow-[0_0_26px_rgba(0,255,102,0.75)]'
                        : 'bg-[#F5C518] hover:bg-[#FFD000] text-black shadow-[0_0_15px_rgba(245,197,24,0.35)] hover:shadow-[0_0_25px_rgba(245,197,24,0.65)]'
                    }`}
                    title="Open Live Demo in New Tab"
                  >
                    <span>LIVE DEMO</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : isLiveDemoInProgress ? (
                  <span
                    className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl font-mono text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border select-none ${
                      isSpider
                        ? 'bg-[#174A80]/20 text-[#BFC7D5] border-[#174A80]/60'
                        : isIronMan
                        ? 'bg-[#00D9FF]/10 text-[#00D9FF] border-[#00D9FF]/35'
                        : isMatrix
                        ? 'bg-[#00FF66]/10 text-[#00FF66]/90 border-[#00FF66]/30'
                        : isLight
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : 'bg-white/5 text-[#F5C518]/90 border-[#F5C518]/30'
                    }`}
                  >
                    LIVE DEMO IN PROGRESS
                  </span>
                ) : null}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playClick()}
                    className={`p-2.5 rounded-xl border transition-all ${
                      isLight
                        ? 'border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800'
                        : 'border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white'
                    }`}
                    title="View GitHub Repository"
                    aria-label="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
            );
          })}
        </div>

        {/* 2. ALL OTHER CASE FILES GRID */}
        <div className="mb-6 flex items-center gap-2">
          <FolderGit2 className={`w-5 h-5 ${
            isSpider ? 'text-[#E32636]' : isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-amber-600' : 'text-[#F5C518]'
          }`} />
          <h3 className={`font-heading text-xl sm:text-2xl font-black uppercase tracking-wider ${
            isSpider ? 'text-[#E32636]' : isIronMan ? 'text-[#D6A84F]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-slate-900 font-extrabold' : 'text-[#F5C518]'
          }`}>
            {isSpider ? 'ADDITIONAL MULTIVERSE REPOSITORIES' : isIronMan ? 'ADDITIONAL STARK PROTOCOLS & REPOSITORIES' : 'ADDITIONAL CLASSIFIED REPOSITORIES'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectsData.filter(p => !p.isHighlight).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between group ${
                isSpider
                  ? 'bg-gradient-to-br from-[#210B12] to-[#10070B] border-[#E32636]/35 hover:border-[#E32636] shadow-[0_0_24px_rgba(181,18,27,0.2)]'
                  : isLight
                  ? 'bg-white border-slate-200 shadow-md'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 hover:border-[#E62429] shadow-lg'
                  : isMatrix
                  ? 'bg-[#030704]/90 border-[#00FF66]/20 hover:border-[#00FF66]/60'
                  : 'bg-[#111111]/90 border-[#292929] hover:border-[#F5C518]/50 shadow-xl'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                    isSpider ? 'text-[#BFC7D5]' : isIronMan ? 'text-[#00D9FF]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-amber-700' : 'text-[#F5C518]'
                  }`}>
                    {project.category}
                  </span>
                  <span className={`text-[10px] font-mono ${
                    isSpider ? 'text-[#E32636]/90' : isLight ? 'text-slate-500' : 'text-slate-500'
                  }`}>
                    {project.caseFileNumber}
                  </span>
                </div>

                <h4 className={`text-base font-bold font-sans transition-colors mb-1 line-clamp-1 ${
                  isSpider ? 'text-white group-hover:text-[#E32636]' : isLight ? 'text-slate-900 group-hover:text-amber-600 font-extrabold' : 'text-white group-hover:text-batman-gold'
                }`}>
                  {project.title}
                </h4>

                <p className={`text-xs mb-3 line-clamp-2 ${
                  isSpider ? 'text-[#C5B9BD]' : isLight ? 'text-slate-600' : 'text-slate-400'
                }`}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        isSpider
                          ? 'bg-[#10070B] text-[#BFC7D5] border-[#B5121B]/45'
                          : isLight 
                          ? 'bg-slate-100 text-slate-800 border-slate-200' 
                          : 'bg-white/5 text-slate-300 border-white/5'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`pt-3 border-t flex items-center justify-between text-xs font-mono ${
                isSpider ? 'border-[#E32636]/25' : isLight ? 'border-slate-200' : 'border-white/10'
              }`}>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveModalProject(project);
                  }}
                  className={`hover:underline font-bold flex items-center gap-1 ${
                    isSpider ? 'text-[#E32636]' : isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-amber-700 font-extrabold' : 'text-[#F5C518]'
                  }`}
                >
                  <span>Dossier</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white"
                      title="GitHub"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:text-emerald-300"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Case File Detailed Dossier Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
