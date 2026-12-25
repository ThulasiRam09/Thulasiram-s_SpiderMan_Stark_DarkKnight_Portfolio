import React, { useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  UserCheck, 
  FileText,
  Zap
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { theme } = useTheme();
  const handleClose = useCallback(() => {
    soundManager.playClickSound();
    onClose();
  }, [onClose]);

  useModalBehavior(!!project, handleClose);

  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';
  const accentText = isSpider ? 'text-[#60A5FA]' : isIronMan ? 'text-[#00D9FF]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-orange-600' : 'text-[#F5C518]';
  const accentBg = isSpider ? 'bg-[#E11D48]' : isIronMan ? 'bg-[#00D9FF]' : isMatrix ? 'bg-[#00FF66]' : isLight ? 'bg-orange-500' : 'bg-[#F5C518]';

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-[10050] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#040406]/95 backdrop-blur-md overscroll-none"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Always-Visible Floating Top-Right Close Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className={`fixed top-4 right-4 sm:top-6 sm:right-6 z-[10055] w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-200 hover:scale-110 active:scale-95 shadow-2xl cursor-pointer ${
              isSpider
                ? 'bg-[#071026]/90 border-[#E11D48]/80 text-white hover:bg-[#E11D48]'
                : isIronMan
                ? 'bg-black/85 border-[#00D9FF]/70 text-[#00D9FF] hover:bg-[#E62429] hover:text-white hover:border-[#E62429]'
                : isMatrix
                ? 'bg-black/85 border-[#00FF66]/70 text-[#00FF66] hover:bg-[#00FF66] hover:text-black'
                : isLight
                ? 'bg-white/95 border-orange-500/70 text-[#111111] hover:bg-orange-500 hover:text-white'
                : 'bg-black/85 border-[#F5C518]/70 text-[#F5C518] hover:bg-[#F5C518] hover:text-black hover:shadow-[0_0_20px_rgba(245,197,24,0.6)]'
            }`}
            aria-label="Close Case File"
            title="Close (ESC)"
          >
            <X className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-3xl my-8 rounded-3xl border shadow-2xl overflow-hidden ${
              isSpider
                ? 'bg-gradient-to-br from-[#0D1B3D] to-[#071026] border-[#E11D48]/65 text-white shadow-[0_0_70px_rgba(37,99,235,0.35)]'
                : isLight
                ? 'bg-white border-slate-300 text-slate-900'
                : isIronMan
                ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#00D9FF]/60 text-white shadow-[0_0_70px_rgba(0,217,255,0.28)]'
                : isMatrix
                ? 'bg-[#030704] border-[#00FF66]/50 text-[#00FF66] shadow-[0_0_60px_rgba(0,255,102,0.2)]'
                : 'bg-[#111111] border-[#F5C518]/50 text-white shadow-[0_0_70px_rgba(0,0,0,0.95)]'
            }`}
          >
            {/* Header Bar */}
            <div className={`flex items-center justify-between p-5 sm:p-6 border-b ${isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-black/50'}`}>
              <div className="flex items-center gap-3 pr-2">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                  isSpider
                    ? 'bg-[#2563EB]/20 border-[#3B82F6]/60 text-[#E11D48]'
                    : isIronMan
                    ? 'bg-[#00D9FF]/15 border-[#00D9FF]/50 text-[#00D9FF]'
                    : isMatrix
                    ? 'bg-[#00FF66]/15 border-[#00FF66]/40 text-[#00FF66]'
                    : isLight
                    ? 'bg-orange-500/12 border-orange-500/40 text-orange-600'
                    : 'bg-[#F5C518]/15 border-[#F5C518]/40 text-[#F5C518]'
                }`}>
                  {isSpider ? <SpiderEmblem size={20} color="#E11D48" /> : isIronMan ? <Zap className="w-5 h-5 fill-[#00D9FF]" /> : <BatmanLogo size={20} glow={false} />}
                </div>
                <div>
                  <span className={`text-xs font-mono font-bold tracking-widest uppercase ${accentText}`}>
                    {project.caseFileNumber} // {isSpider ? 'SPIDER-MAN DOSSIER' : isIronMan ? 'STARK PROTOCOL DECRYPTED' : 'DOSSIER DECRYPTED'}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-heading font-black tracking-wider uppercase leading-tight mt-0.5">
                    {project.title}
                  </h3>
                </div>
              </div>

              <button
                onClick={handleClose}
                className={`p-2.5 rounded-full bg-black/60 border transition-all duration-200 cursor-pointer shrink-0 hover:scale-110 ${
                  isIronMan
                    ? 'border-[#E62429]/50 text-white hover:bg-[#E62429] hover:text-white'
                    : isMatrix
                    ? 'border-[#00FF66]/50 text-[#00FF66] hover:bg-[#00FF66] hover:text-black'
                    : 'border-[#F5C518]/50 text-[#F5C518] hover:bg-[#F5C518] hover:text-black'
                }`}
                aria-label="Close Case File"
                title="Close (ESC)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            
            {/* Subtitle & Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className={`text-xs sm:text-sm font-mono font-bold ${accentText}`}>
                {project.subtitle}
              </p>
              {project.badgeText && (
                <span className={`px-3 py-1 rounded-full text-[11px] font-mono border ${
                  isSpider
                    ? 'bg-[#E11D48]/18 border-[#E11D48]/45 text-white'
                    : isIronMan
                    ? 'bg-[#00D9FF]/12 border-[#00D9FF]/40 text-[#00D9FF]'
                    : isMatrix
                    ? 'bg-[#00FF66]/12 border-[#00FF66]/40 text-[#00FF66]'
                    : isLight
                    ? 'bg-orange-500/12 border-orange-500/40 text-orange-600'
                    : 'bg-[#F5C518]/15 border-[#F5C518]/30 text-[#F5C518]'
                }`}>
                  {project.badgeText}
                </span>
              )}
            </div>

            {/* Project Live App Screenshot Preview (when available) */}
            {project.screenshotUrl?.startsWith('/images/projects/') && (
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#060913] shadow-xl">
                <img
                  src={project.screenshotUrl}
                  alt={`${project.title} Preview`}
                  className="w-full max-h-[280px] object-cover object-top"
                />
              </div>
            )}

            {/* Full Narrative */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-[#F5C518]" />
                OVERVIEW &amp; EXECUTIVE SUMMARY:
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {project.fullDescription}
              </p>
            </div>

            {/* Problem & Solution Grid */}
            {(project.problemStatement || project.proposedSolution) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.problemStatement && (
                  <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20">
                    <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" />
                      PROBLEM STATEMENT:
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {project.problemStatement}
                    </p>
                  </div>
                )}

                {project.proposedSolution && (
                  <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                    <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      PROPOSED ARCHITECTURE:
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {project.proposedSolution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key Features */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#F5C518]" />
                CORE SYSTEM CAPABILITIES:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${accentBg}`} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Breakdown */}
            {project.architectureDetails && (
              <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/25">
                <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-1.5 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  SYSTEM ARCHITECTURE:
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.architectureDetails}
                </p>
              </div>
            )}

            {/* My Contribution */}
            {project.myContribution && (
              <div className="p-4 rounded-2xl bg-[#F5C518]/5 border border-[#F5C518]/25">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#F5C518] font-bold mb-1.5 flex items-center gap-2">
                  <UserCheck className="w-4 h-4" />
                  THULASIRAM'S CORE CONTRIBUTIONS:
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.myContribution}
                </p>
              </div>
            )}

            {/* Technology Stack Tags */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">
                TECHNOLOGY BLUEPRINT:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Footer Actions */}
          <div className="p-6 border-t border-white/10 bg-black/40 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClickSound()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105"
                >
                  <Github className="w-4 h-4" />
                  <span>Inspect Source Code</span>
                </a>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClickSound()}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all hover:scale-105 ${
                    isSpider
                      ? 'bg-gradient-to-r from-[#E11D48] to-[#2563EB] text-white shadow-[0_0_20px_rgba(37,99,235,0.45)]'
                      : isIronMan
                      ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white shadow-[0_0_20px_rgba(230,36,41,0.45)]'
                      : isMatrix
                      ? 'bg-[#00FF66] text-black shadow-[0_0_20px_rgba(0,255,102,0.4)]'
                      : isLight
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'bg-[#F5C518] text-black hover:bg-[#FFD000] shadow-[0_0_20px_rgba(245,197,24,0.4)]'
                  }`}
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-[11px] font-mono text-slate-500 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                  Live Demo Link In Progress
                </span>
              )}
            </div>

            <button
              onClick={handleClose}
              className="text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              [ Close Case File ]
            </button>
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
