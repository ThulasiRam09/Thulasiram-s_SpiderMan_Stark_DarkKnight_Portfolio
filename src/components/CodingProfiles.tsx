import React from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Code2, 
  ExternalLink, 
  Flame, 
  ArrowUpRight,
  Terminal,
  Trophy,
  GitBranch,
  Languages,
  Layers,
  Cpu,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { profileData, leetcodeTopics } from '../data/portfolioData';
import { BatmanEmblem } from './BatmanLogo';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';

export const CodingProfiles: React.FC = () => {
  const { theme } = useTheme();
  const isIronMan = theme === 'iron-man';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

  return (
    <section id="coding" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isIronMan
              ? 'bg-[#E62429]/10 border-[#B5121B]/50 text-[#D6A84F] shadow-[0_0_20px_rgba(230,36,41,0.2)]'
              : 'bg-batman-gold/10 border-batman-gold/30 text-batman-gold shadow-batman'
          }`}>
            <Trophy className={`w-3.5 h-3.5 ${isIronMan ? 'text-[#00D9FF]' : 'text-batman-gold'}`} />
            <span>{isIronMan ? 'J.A.R.V.I.S. Telemetry Dashboard' : 'Batcomputer Telemetry Dashboard'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            CODING &amp; <span className="text-batman-gold">ALGORITHMS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            Continuous algorithmic problem solving on LeetCode with 300+ solved challenges, competitive programming, and GitHub version control.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
            {isIronMan ? (
              <Zap className="w-4 h-4 text-[#00D9FF] fill-[#00D9FF]" />
            ) : (
              <BatmanEmblem className="w-4 h-4" color={isMatrix ? "#00FF66" : isLight ? "#D4A900" : "#F5C518"} />
            )}
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
          </div>
        </div>

        {/* 2-Column Grid: LeetCode & GitHub */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-8">
          
          {/* 1. LEETCODE CARD */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl p-6 sm:p-8 bg-gotham-surface/90 backdrop-blur-xl border border-batman-gold/30 hover:border-batman-gold shadow-2xl flex flex-col justify-between h-full relative overflow-hidden group"
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-batman-gold/5 rounded-full blur-[70px] pointer-events-none" />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gotham-border">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-batman-gold/15 text-batman-gold border border-batman-gold/30 shadow-batman">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display tracking-wide text-theme-heading">LeetCode Dossier</h3>
                    <p className="text-xs font-mono text-batman-gold">Handle: @ThulasiRam1285</p>
                  </div>
                </div>

                <a
                  href={profileData.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="p-2.5 rounded-xl bg-gotham-card text-batman-gold hover:bg-batman-gold hover:text-black border border-batman-gold/30 transition-all flex items-center gap-1.5 text-xs font-mono font-bold"
                >
                  <span>Verify Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Tagline */}
              <div className="mb-6">
                <h4 className="text-lg font-bold font-sans text-theme-heading mb-2">
                  "300+ Problems Solved on LeetCode"
                </h4>
                <p className="text-theme-muted text-xs sm:text-sm leading-relaxed">
                  Regular algorithmic practice across core topics: Arrays, Strings, Linked Lists, Deque, Monotonic Stack, Queue, Trees, Graphs, and Dynamic Programming with time-and-space optimization in Java.
                </p>
              </div>

              {/* Big Metric Box */}
              <div className="p-4 rounded-2xl bg-gotham-card border border-batman-gold/25 flex items-center justify-between mb-6 shadow-inner">
                <div>
                  <span className="text-3xl sm:text-4xl font-black text-batman-gold font-mono">
                    {profileData.leetcodeSolvedCount}
                  </span>
                  <p className="text-xs text-theme-muted font-medium mt-0.5">Verified Solved Algorithmic Problems</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-batman-gold/15 text-batman-gold text-xs font-mono border border-batman-gold/30">
                  <Flame className="w-4 h-4 fill-batman-gold animate-pulse" />
                  <span>DSA Active</span>
                </div>
              </div>

              {/* Topic Breakdown */}
              <h5 className="text-xs font-mono text-theme-muted uppercase tracking-wider mb-3">
                Key Algorithmic Strengths:
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {leetcodeTopics.map((item) => (
                  <div
                    key={item.topic}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-gotham-surface border border-gotham-border text-xs hover:border-batman-gold/30 transition-colors"
                  >
                    <span className="text-theme-heading font-medium">{item.topic}</span>
                    <span className="font-mono font-bold text-batman-gold">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Link */}
            <div className="pt-4 border-t border-gotham-border flex items-center justify-between text-xs">
              <span className="text-theme-muted font-mono">Focus: Time &amp; Space Optimization</span>
              <a
                href={profileData.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="text-batman-gold hover:underline font-semibold font-mono"
              >
                View LeetCode Profile &rarr;
              </a>
            </div>
          </motion.div>

          {/* 2. GITHUB CARD */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl p-6 sm:p-8 bg-gotham-surface/90 backdrop-blur-xl border border-batman-gold/30 hover:border-batman-gold shadow-2xl flex flex-col justify-between h-full relative overflow-hidden group"
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-batman-gold/5 rounded-full blur-[70px] pointer-events-none" />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gotham-border">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-batman-gold/15 text-batman-gold border border-batman-gold/30 shadow-batman">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display tracking-wide text-theme-heading">GitHub Repositories</h3>
                    <p className="text-xs font-mono text-batman-gold">Profile: @ThulasiRam09</p>
                  </div>
                </div>

                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="p-2.5 rounded-xl bg-gotham-card text-batman-gold hover:bg-batman-gold hover:text-black border border-batman-gold/30 transition-all flex items-center gap-1.5 text-xs font-mono font-bold"
                >
                  <span>Visit GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Tagline */}
              <div className="mb-6">
                <h4 className="text-lg font-bold font-sans text-theme-heading mb-2">
                  Open Source &amp; Modular Codebases
                </h4>
                <p className="text-theme-muted text-xs sm:text-sm leading-relaxed">
                  Repository portfolio featuring Java backend systems, Spring Boot microservices, JDBC transactions, and deployed AI web applications.
                </p>
              </div>

              {/* Highlighted Repos */}
              <h5 className="text-xs font-mono text-theme-muted uppercase tracking-wider mb-3">
                Highlighted Repositories:
              </h5>
              <div className="space-y-3 mb-6">
                <a
                  href="https://github.com/ThulasiRam09/Smart-Procurement-and-Vendor-Management-System-.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="block p-3.5 rounded-xl bg-gotham-card border border-gotham-border hover:border-batman-gold/50 transition-colors group/repo"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-bold text-theme-heading group-hover/repo:text-batman-gold transition-colors">
                      Smart-Procurement-and-Vendor-Management-System
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-batman-gold/20 text-batman-gold">
                      Spring Boot / JPA
                    </span>
                  </div>
                  <p className="text-xs text-theme-muted">
                    Enterprise procurement governance platform with vendor scorecards &amp; RFQ bidding.
                  </p>
                </a>

                <a
                  href="https://github.com/ThulasiRam09/Thulasi-Savings-Trust-Bank-Application.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="block p-3.5 rounded-xl bg-gotham-card border border-gotham-border hover:border-batman-gold/50 transition-colors group/repo"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-bold text-theme-heading group-hover/repo:text-batman-gold transition-colors">
                      Thulasi-Savings-Trust-Bank-Application
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-batman-gold/20 text-batman-gold">
                      Core Java / JDBC
                    </span>
                  </div>
                  <p className="text-xs text-theme-muted">
                    ACID-compliant banking transaction engine with PreparedStatements &amp; custom exceptions.
                  </p>
                </a>

                <a
                  href="https://github.com/ThulasiRam09/HandCricket-Arena-.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="block p-3.5 rounded-xl bg-gotham-card border border-gotham-border hover:border-batman-gold/50 transition-colors group/repo"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-bold text-theme-heading group-hover/repo:text-batman-gold transition-colors">
                      HandCricket-Arena-
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-batman-gold/20 text-batman-gold">
                      Full-Stack Game
                    </span>
                  </div>
                  <p className="text-xs text-theme-muted">
                    Interactive real-time hand cricket sports engine with bot AI &amp; live scoreboards.
                  </p>
                </a>
              </div>
            </div>

            {/* Bottom Link */}
            <div className="pt-4 border-t border-gotham-border flex items-center justify-between text-xs">
              <span className="text-theme-muted font-mono">Git · Branching · Clean Commits</span>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="text-batman-gold hover:underline font-semibold font-mono"
              >
                View All Repositories &rarr;
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};