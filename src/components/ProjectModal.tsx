import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { BatmanLogo } from './BatmanLogo';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  UserCheck, 
  FileText 
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { theme } = useTheme();
  if (!project) return null;

  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className={`relative w-full max-w-3xl my-8 rounded-3xl border shadow-2xl overflow-hidden ${
            isLight
              ? 'bg-white border-slate-300 text-slate-900'
              : isMatrix
              ? 'bg-[#030704] border-[#00FF66]/50 text-[#00FF66] shadow-[0_0_60px_rgba(0,255,102,0.2)]'
              : 'bg-[#111111] border-[#F5C518]/40 text-white shadow-[0_0_70px_rgba(0,0,0,0.9)]'
          }`}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5C518]/15 border border-[#F5C518]/40 flex items-center justify-center text-[#F5C518]">
                <BatmanLogo size={20} glow={false} />
              </div>
              <div>
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#F5C518]">
                  {project.caseFileNumber} // DOSSIER DECRYPTED
                </span>
                <h3 className="text-xl sm:text-2xl font-heading font-black tracking-wider uppercase leading-none mt-0.5">
                  {project.title}
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playClickSound();
                onClose();
              }}
              className="p-2.5 rounded-full bg-white/5 hover:bg-[#F5C518] hover:text-black text-slate-400 transition-colors cursor-pointer"
              aria-label="Close Case File"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            
            {/* Subtitle & Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-mono text-[#F5C518] font-bold">
                {project.subtitle}
              </p>
              {project.badgeText && (
                <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#F5C518]/15 border border-[#F5C518]/30 text-[#F5C518]">
                  {project.badgeText}
                </span>
              )}
            </div>

            {/* Full Narrative */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-[#F5C518]" />
                EXECUTIVE SUMMARY:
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
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5C518] mt-1.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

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
            <div className="flex items-center gap-3">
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-[#F5C518] text-black hover:bg-[#D4A900] shadow-lg shadow-[#F5C518]/25 transition-all hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Demo</span>
                </a>
              ) : (
                <span className="text-[11px] font-mono text-slate-500 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                  Live Demo Link In Progress
                </span>
              )}
            </div>

            <button
              onClick={() => {
                soundManager.playClickSound();
                onClose();
              }}
              className="text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              [ Close Case File ]
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
