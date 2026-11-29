import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { BatmanLogo } from './BatmanLogo';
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

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isIronMan
              ? 'bg-[#E62429]/10 border-[#E62429]/40 text-[#E62429]'
              : isMatrix
              ? 'bg-[#00FF66]/10 border-[#00FF66]/30 text-[#00FF66]'
              : 'bg-white/5 border-white/10 text-[#F5C518]'
          }`}>
            {isIronMan ? <Zap className="w-3.5 h-3.5 text-[#00D9FF]" /> : <BatmanLogo size={14} glow={false} />}
            <span>{isIronMan ? 'STARK ADVANCED REPOSITORY' : 'WAYNE ENTERPRISES REPOSITORY'}</span>
          </div>

          <h2 className={`text-4xl sm:text-6xl font-heading font-black tracking-tight uppercase mb-4 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            CLASSIFIED{' '}
            <span className={
              isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
            }>
              {isIronMan ? 'STARK ENGINEERING PANELS' : 'GOTHAM CASE FILES'}
            </span>
          </h2>

          <p className="text-theme-muted text-sm sm:text-base leading-relaxed">
            Declassified software applications, enterprise backend architectures, and full-stack interactive systems engineered with production-ready standards.
          </p>
        </div>

        {/* 1. TOP HIGHLIGHT CASE FILES: Smart Procurement, Thulasi Bank, HandCricket */}
        <div className="mb-6 flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full animate-ping ${
            isIronMan ? 'bg-[#E62429]' : isMatrix ? 'bg-[#00FF66]' : 'bg-[#F5C518]'
          }`} />
          <h3 className={`font-heading text-xl sm:text-2xl font-black uppercase tracking-wider ${
            isIronMan ? 'text-[#D6A84F]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
          }`}>
            PRIMARY HIGHLIGHT DOSSIERS
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {projectsData.filter(p => p.isHighlight).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                isLight
                  ? 'bg-white border-amber-400/40 shadow-xl'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/50 hover:border-[#E62429] shadow-[0_0_35px_rgba(230,36,41,0.25)] hover:shadow-[0_0_45px_rgba(230,36,41,0.45)]'
                  : isMatrix
                  ? 'bg-[#030704]/90 border-[#00FF66]/50 shadow-[0_0_40px_rgba(0,255,102,0.15)] hover:border-[#00FF66]'
                  : 'bg-[#111111]/95 border-[#F5C518]/40 shadow-2xl hover:border-[#F5C518] hover:shadow-[0_0_40px_rgba(245,197,24,0.2)]'
              }`}
            >
              {/* Corner Glow */}
              <div className={`absolute top-0 right-0 w-44 h-44 rounded-full blur-[60px] pointer-events-none ${
                isIronMan ? 'bg-[#E62429]/15' : isMatrix ? 'bg-[#00FF66]/10' : 'bg-[#F5C518]/10'
              }`} />

              <div>
                {/* Header Case Tag */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-bold border ${
                    isIronMan
                      ? 'bg-[#E62429]/15 border-[#E62429]/40 text-[#E62429]'
                      : isMatrix
                      ? 'bg-[#00FF66]/15 border-[#00FF66]/30 text-[#00FF66]'
                      : 'bg-[#F5C518]/15 border-[#F5C518]/30 text-[#F5C518]'
                  }`}>
                    {isIronMan ? <Zap className="w-3 h-3" /> : <BatmanLogo size={12} glow={false} />}
                    {project.caseFileNumber}
                  </span>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                    {project.badgeText}
                  </span>
                </div>

                <h4 className={`text-2xl font-heading font-black tracking-wide uppercase mb-1 leading-tight transition-colors ${
                  isLight ? 'text-slate-900 group-hover:text-amber-600' : isIronMan ? 'text-white group-hover:text-[#E62429]' : isMatrix ? 'text-white group-hover:text-[#00FF66]' : 'text-white group-hover:text-[#F5C518]'
                }`}>
                  {project.title}
                </h4>

                <p className="text-xs font-mono text-slate-400 mb-4 line-clamp-1">
                  {project.subtitle}
                </p>

                <p className="text-sm text-theme-muted mb-5 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* 3 Key Highlights */}
                <div className="space-y-2 mb-6">
                  {project.features.slice(0, 3).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                        isIronMan ? 'bg-[#E62429]' : isMatrix ? 'bg-[#00FF66]' : 'bg-[#F5C518]'
                      }`} />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
                        isIronMan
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
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveModalProject(project);
                  }}
                  className={`flex-1 py-2.5 px-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border ${
                    isIronMan
                      ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white hover:brightness-110 border-[#E62429] shadow-stark-red'
                      : isMatrix
                      ? 'bg-[#00FF66]/20 text-[#00FF66] border-[#00FF66]/40 hover:bg-[#00FF66] hover:text-black'
                      : 'bg-[#F5C518] hover:bg-[#D4A900] text-black shadow-batman'
                  }`}
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playClick()}
                    className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playClick()}
                    className="p-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all"
                    title="View Live Deployment"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2. ALL OTHER CASE FILES GRID */}
        <div className="mb-6 flex items-center gap-2">
          <FolderGit2 className={`w-5 h-5 ${
            isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-amber-600' : 'text-[#F5C518]'
          }`} />
          <h3 className={`font-heading text-xl sm:text-2xl font-black uppercase tracking-wider ${
            isIronMan ? 'text-[#D6A84F]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-slate-900 font-extrabold' : 'text-[#F5C518]'
          }`}>
            {isIronMan ? 'ADDITIONAL STARK PROTOCOLS & REPOSITORIES' : 'ADDITIONAL CLASSIFIED REPOSITORIES'}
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
                isLight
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
                    isIronMan ? 'text-[#00D9FF]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-amber-700' : 'text-[#F5C518]'
                  }`}>
                    {project.category}
                  </span>
                  <span className={`text-[10px] font-mono ${
                    isLight ? 'text-slate-500' : 'text-slate-500'
                  }`}>
                    {project.caseFileNumber}
                  </span>
                </div>

                <h4 className={`text-base font-bold font-sans transition-colors mb-1 line-clamp-1 ${
                  isLight ? 'text-slate-900 group-hover:text-amber-600 font-extrabold' : 'text-white group-hover:text-batman-gold'
                }`}>
                  {project.title}
                </h4>

                <p className={`text-xs mb-3 line-clamp-2 ${
                  isLight ? 'text-slate-600' : 'text-slate-400'
                }`}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        isLight 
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
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveModalProject(project);
                  }}
                  className={`hover:underline font-bold flex items-center gap-1 ${
                    isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-amber-700 font-extrabold' : 'text-[#F5C518]'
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
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
};
