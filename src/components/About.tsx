import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/portfolioData';
import { BatmanLogo } from './BatmanLogo';
import { useTheme } from '../context/ThemeContext';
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

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isIronMan
              ? 'bg-[#E62429]/10 border-[#E62429]/40 text-[#E62429]'
              : isMatrix
              ? 'bg-[#00FF66]/10 border-[#00FF66]/30 text-[#00FF66]'
              : 'bg-white/5 border-white/10 text-[#F5C518]'
          }`}>
            {isIronMan ? <Zap className="w-3.5 h-3.5 text-[#00D9FF]" /> : <BatmanLogo size={14} glow={false} />}
            <span>{isIronMan ? 'STARK INTELLIGENCE // DOSSIER' : 'ORIGIN PROTOCOL'}</span>
          </div>

          <h2 className={`text-4xl sm:text-6xl font-heading font-black tracking-tight uppercase mb-4 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            THE{' '}
            <span className={
              isIronMan ? 'text-[#E62429]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
            }>
              ORIGIN STORY
            </span>
          </h2>

          <p className="text-theme-muted text-sm sm:text-base leading-relaxed">
            Every guardian has a beginning. Here is how a relentless curiosity for Java internals, relational databases, and algorithmic discipline forged my path into software engineering.
          </p>
        </div>

        {/* 12-Column Tactical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 rounded-3xl p-6 sm:p-8 border shadow-xl flex flex-col justify-between ${
              isLight
                ? 'bg-white border-slate-200'
                : isIronMan
                ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 shadow-[0_0_35px_rgba(230,36,41,0.2)]'
                : isMatrix
                ? 'bg-[#030704]/90 border-[#00FF66]/30 shadow-[0_0_40px_rgba(0,255,102,0.1)]'
                : 'bg-[#111111]/90 border-[#292929] shadow-2xl'
            }`}
          >
            <div>
              <div className={`flex items-center gap-2 text-xs font-mono mb-4 ${
                isIronMan ? 'text-[#00D9FF]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
              }`}>
                <Terminal className="w-4 h-4" />
                <span className="tracking-widest uppercase font-bold">
                  {isIronMan ? 'STARK_BIO // THULASIRAM_FOUNDATION' : 'CASE_DOSSIER: THULASIRAM_FOUNDATION'}
                </span>
              </div>

              <h3 className={`text-2xl font-heading font-black tracking-wider uppercase mb-4 ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}>
                Building Reliable Software Systems With Zero Compromise
              </h3>

              <p className={`text-sm sm:text-base leading-relaxed mb-4 ${
                isLight ? 'text-slate-600' : isIronMan ? 'text-[#B8B8C2]' : 'text-slate-300'
              }`}>
                {profileData.aboutText}
              </p>

              <p className={`text-sm leading-relaxed mb-6 ${
                isLight ? 'text-slate-500' : isIronMan ? 'text-slate-400' : 'text-slate-400'
              }`}>
                Whether engineering atomic JDBC banking transactions, architecting Spring Boot microservices, or solving graph algorithms under strict constraints, I build solutions with high architectural cohesion and zero boilerplate fluff.
              </p>
            </div>

            {/* Target Engineering Roles */}
            <div className="pt-6 border-t border-white/10">
              <span className={`text-[11px] font-mono uppercase tracking-wider block mb-3 font-semibold ${
                isIronMan ? 'text-[#D6A84F]' : isMatrix ? 'text-[#00FF66]' : 'text-slate-400'
              }`}>
                Target Engineering Roles:
              </span>
              <div className="flex flex-wrap gap-2">
                {profileData.targetRoles.map((role) => (
                  <span
                    key={role}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors border ${
                      isIronMan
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
            
            {/* LeetCode Stat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 ${
                isLight
                  ? 'bg-white border-slate-200'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 shadow-[0_0_20px_rgba(230,36,41,0.15)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30'
                  : 'bg-[#111111] border-[#292929]'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                isIronMan
                  ? 'bg-[#E62429]/20 border-[#E62429]/40 text-[#E62429]'
                  : 'bg-amber-500/15 border-amber-500/30 text-amber-400'
              }`}>
                <Code2 className="w-7 h-7" />
              </div>
              <div>
                <span className={`text-3xl font-heading font-black tracking-wider block ${
                  isIronMan ? 'text-[#FFD700]' : isMatrix ? 'text-[#00FF66]' : 'text-[#F5C518]'
                }`}>
                  300+
                </span>
                <span className="text-xs font-mono uppercase text-theme-muted font-bold">
                  LeetCode Problems Solved
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">Arrays, Strings, Trees, Graphs, DP</p>
              </div>
            </motion.div>

            {/* Academic CGPA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 ${
                isLight
                  ? 'bg-white border-slate-200'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 shadow-[0_0_20px_rgba(230,36,41,0.15)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30'
                  : 'bg-[#111111] border-[#292929]'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                isIronMan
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
                <p className="text-[11px] text-slate-500 mt-0.5">SVCE Tirupati (B.Tech CSE)</p>
              </div>
            </motion.div>

            {/* Case Files Completed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 ${
                isLight
                  ? 'bg-white border-slate-200'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 shadow-[0_0_20px_rgba(230,36,41,0.15)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30'
                  : 'bg-[#111111] border-[#292929]'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                isIronMan
                  ? 'bg-[#E62429]/20 border-[#E62429]/40 text-[#E62429]'
                  : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
              }`}>
                <FolderGit2 className="w-7 h-7" />
              </div>
              <div>
                <span className={`text-3xl font-heading font-black tracking-wider block ${
                  isIronMan ? 'text-[#FFD700]' : isMatrix ? 'text-[#00FF66]' : 'text-emerald-400'
                }`}>
                  7+
                </span>
                <span className="text-xs font-mono uppercase text-theme-muted font-bold">
                  Classified Case Files
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">Spring Boot, Core Java, AI & Web</p>
              </div>
            </motion.div>

            {/* Intermediate Percentage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className={`p-6 rounded-2xl border flex items-center gap-5 ${
                isLight
                  ? 'bg-white border-slate-200'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] to-[#08090D] border-[#B5121B]/40 shadow-[0_0_20px_rgba(230,36,41,0.15)]'
                  : isMatrix
                  ? 'bg-[#030704] border-[#00FF66]/30'
                  : 'bg-[#111111] border-[#292929]'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                isIronMan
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
                <p className="text-[11px] text-slate-500 mt-0.5">Sri Chaitanya Junior College</p>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
