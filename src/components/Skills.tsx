import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { 
  Code2, 
  Server, 
  Database, 
  Globe, 
  Wrench, 
  Zap, 
  ShieldCheck,
  Cpu
} from 'lucide-react';

export const Skills: React.FC = () => {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';

  const getCategoryIcon = (iconName: string) => {
    const iconClass = isSpider || isIronMan
      ? "w-5 h-5 text-[#00D9FF]" 
      : isMatrix 
      ? "w-5 h-5 text-[#00FF66]" 
      : isLight 
      ? "w-5 h-5 text-amber-600" 
      : "w-5 h-5 text-[#F5C518]";

    switch (iconName) {
      case 'Code2': return <Code2 className={iconClass} />;
      case 'Server': return <Server className={iconClass} />;
      case 'Database': return <Database className={iconClass} />;
      case 'Globe': return <Globe className={iconClass} />;
      case 'Wrench': return <Wrench className={iconClass} />;
      default: return isSpider || isIronMan ? <Cpu className={iconClass} /> : <Code2 className={iconClass} />;
    }
  };

  const filteredCategories = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.title.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section
      id="skills"
      className={`py-24 relative overflow-hidden scroll-mt-24 transition-colors duration-700 ${
        isSpider
          ? 'bg-gradient-to-b from-[#071421] via-[#0A1929] to-[#071421] border-y border-[#00D9FF]/20'
          : ''
      }`}
    >
      {/* Stark Technology Lab Dedicated Holographic Backdrop (Spider-Verse mode) */}
      {isSpider && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          {/* Blue radial atmosphere */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[780px] h-[520px] rounded-full bg-gradient-radial from-[#00D9FF]/18 via-[#008CFF]/10 to-transparent blur-[120px]" />
          {/* Circuit-board blueprint grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,217,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,140,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
          {/* Rotating arc-reactor HUD rings */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-[#00D9FF]/20 border-dashed animate-spin-slow" />
          <div className="absolute -bottom-28 -left-24 w-80 h-80 rounded-full border border-[#008CFF]/20 border-dotted animate-spin-reverse-slow" />
          {/* Subtle floating hex telemetry */}
          <div className="absolute top-14 left-6 hidden md:block font-mono text-[10px] tracking-[0.25em] text-[#00D9FF]/30">
            0x7F_ARC // 0x4A_CORE // STARK_OS_V9
          </div>
          <div className="absolute bottom-14 right-6 hidden md:block font-mono text-[10px] tracking-[0.25em] text-[#B8F5FF]/25">
            PWR: 3.0 GJ/S // SYNC: NOMINAL
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isSpider
              ? 'bg-[#0D1B3D]/90 border-[#3B82F6]/55 text-[#E2E8F0] shadow-[0_0_20px_rgba(37,99,235,0.28)]'
              : isIronMan
              ? 'bg-[#1A080B]/80 border-[#B5121B]/40 text-[#D6A84F] shadow-[0_0_15px_rgba(230,36,41,0.25)]'
              : isMatrix
              ? 'bg-[#00FF66]/10 border-[#00FF66]/30 text-[#00FF66]'
              : isLight
              ? 'bg-amber-50 border-amber-200 text-amber-700'
              : 'bg-white/5 border-white/10 text-[#F5C518]'
          }`}>
            {isSpider ? (
              <>
                <SpiderEmblem size={14} color="#E11D48" />
                <span>SPIDER-MAN // WEB LAB</span>
              </>
            ) : isIronMan ? (
              <>
                <Zap className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" />
                <span>STARK INDUSTRIES // MARK 85 TECH STACK</span>
              </>
            ) : (
              <>
                <BatmanLogo size={14} glow={false} />
                <span>WEAPONRY &amp; TACTICAL STACK</span>
              </>
            )}
          </div>

          <h2 className={`text-4xl sm:text-6xl font-heading font-black tracking-tight uppercase mb-4 ${
            isSpider ? 'text-[#F8FAFC]' : isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {isSpider ? (
              <>
                SPIDER-MAN{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#E2E8F0] to-[#E11D48]">
                  WEB LAB
                </span>
              </>
            ) : isIronMan ? (
              <>
                THE <span className="text-[#E62429] drop-shadow-[0_0_25px_rgba(230,36,41,0.8)]">STARK ARMORY</span>
              </>
            ) : isMatrix ? (
              <>
                THE <span className="text-[#00FF66]">BATCOMPUTER ARSENAL</span>
              </>
            ) : (
              <>
                THE <span className="text-[#F5C518]">BATCAVE ARSENAL</span>
              </>
            )}
          </h2>

          <p className={`text-sm sm:text-base leading-relaxed ${
            isSpider ? 'text-[#9BB8C9]' : isLight ? 'text-slate-600' : isIronMan ? 'text-[#B8B8C2]' : 'text-slate-400'
          }`}>
            {isSpider
              ? "Tony Stark's holographic engineering interface — mapping the real programming languages, Spring Boot backend frameworks, databases, and developer tools powering my systems."
              : isIronMan 
              ? "Every micro-thruster, propulsion circuit, and nanotech subsystem in the Stark armory is engineered for maximum performance. Here are the core languages, Spring Boot frameworks, and database architectures powering my systems."
              : "Every weapon in the Dark Knight's armory is engineered for maximum performance. Here are the core languages, Spring Boot frameworks, and database architectures powering my systems."
            }
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {['all', 'programming', 'backend', 'database', 'frontend', 'tools'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                soundManager.playClick();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? isSpider
                    ? 'bg-gradient-to-r from-[#008CFF] to-[#00D9FF] text-[#071421] shadow-[0_0_22px_rgba(0,217,255,0.45)] border border-[#B8F5FF]'
                    : isIronMan
                    ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white shadow-[0_0_20px_rgba(230,36,41,0.5)] border border-[#E62429]'
                    : isMatrix
                    ? 'bg-[#00FF66] text-black shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                    : isLight
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-[#F5C518] text-black shadow-[0_0_15px_rgba(245,197,24,0.35)]'
                  : isSpider
                  ? 'bg-[#0D2235]/80 text-[#9BB8C9] hover:text-[#F5FAFF] border border-[#00D9FF]/30 hover:border-[#00D9FF]'
                  : isIronMan
                  ? 'bg-[#1A080B]/60 text-slate-400 hover:text-[#D6A84F] border border-[#B5121B]/30 hover:border-[#E62429]'
                  : isLight
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  : 'bg-[#171717] text-slate-400 hover:text-white border border-[#292929]'
              }`}
            >
              {cat === 'all' 
                ? (isSpider ? 'All Systems' : isIronMan ? 'All Armory' : 'All Arsenal') 
                : cat}
            </button>
          ))}
        </div>

        {/* Arsenal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                isSpider
                  ? 'bg-gradient-to-br from-[#0D2235]/95 via-[#0A1929]/95 to-[#071421]/95 border-[#00D9FF]/35 hover:border-[#00D9FF] shadow-[0_0_30px_rgba(0,140,255,0.16)] hover:shadow-[0_0_40px_rgba(0,217,255,0.32)]'
                  : isLight
                  ? 'bg-white border-slate-200 shadow-md hover:shadow-xl'
                  : isIronMan
                  ? 'bg-gradient-to-br from-[#1A080B] via-[#120608] to-[#08090D] border-[#B5121B]/40 hover:border-[#E62429] shadow-[0_0_30px_rgba(230,36,41,0.12)] hover:shadow-[0_0_35px_rgba(230,36,41,0.25)]'
                  : isMatrix
                  ? 'bg-[#030704]/90 border-[#00FF66]/30 hover:border-[#00FF66] shadow-[0_0_30px_rgba(0,255,102,0.08)]'
                  : 'bg-[#111111]/90 border-[#292929] hover:bg-[#151515] hover:border-[#F5C518]/50 shadow-xl'
              }`}
            >
              {/* Top Holographic Line for Stark Lab */}
              {isSpider && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent opacity-70" />
              )}

              <div>
                {/* Category Header */}
                <div className={`flex items-center justify-between pb-4 mb-5 border-b ${
                  isSpider ? 'border-[#00D9FF]/25' : isIronMan ? 'border-[#B5121B]/30' : 'border-white/10'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSpider
                        ? 'bg-[#00D9FF]/12 border border-[#00D9FF]/45 shadow-[0_0_16px_rgba(0,217,255,0.28)]'
                        : isIronMan
                        ? 'bg-[#00D9FF]/10 border border-[#00D9FF]/30 shadow-[0_0_12px_rgba(0,217,255,0.25)]'
                        : isMatrix
                        ? 'bg-[#00FF66]/10 border border-[#00FF66]/30'
                        : isLight
                        ? 'bg-amber-100 border border-amber-300 text-amber-700'
                        : 'bg-[#F5C518]/10 border border-[#F5C518]/30'
                    }`}>
                      {getCategoryIcon(category.icon)}
                    </div>
                    <div>
                      <h3 className={`text-lg font-heading font-black tracking-wider uppercase ${
                        isSpider ? 'text-[#F5FAFF] group-hover:text-[#00D9FF] transition-colors' : isLight ? 'text-slate-900' : isIronMan ? 'text-white group-hover:text-[#D6A84F] transition-colors' : 'text-white'
                      }`}>
                        {category.title}
                      </h3>
                      <p className={`text-[11px] font-mono ${
                        isSpider ? 'text-[#9BB8C9]' : isIronMan ? 'text-[#D6A84F]' : 'text-slate-500'
                      }`}>
                        {category.tagline}
                      </p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
                    isSpider
                      ? 'bg-[#008CFF]/20 text-[#B8F5FF] border border-[#00D9FF]/35'
                      : isIronMan 
                      ? 'bg-[#E62429]/15 text-[#00D9FF] border border-[#B5121B]/30' 
                      : 'bg-white/5 text-slate-400'
                  }`}>
                    {category.skills.length} Nodes
                  </span>
                </div>

                {/* Skills List in Category */}
                <div className="space-y-3.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`p-3 rounded-2xl border transition-all ${
                        skill.highlight
                          ? isSpider
                            ? 'bg-[#008CFF]/15 border-[#00D9FF]/50 shadow-[0_0_16px_rgba(0,217,255,0.18)]'
                            : isIronMan
                            ? 'bg-[#E62429]/10 border-[#E62429]/40 shadow-[0_0_15px_rgba(230,36,41,0.15)]'
                            : isMatrix
                            ? 'bg-[#00FF66]/10 border-[#00FF66]/40'
                            : isLight
                            ? 'bg-amber-50 border-amber-300'
                            : 'bg-[#F5C518]/5 border-[#F5C518]/25'
                          : isSpider
                          ? 'bg-[#0A1929]/80 border-[#008CFF]/25 hover:border-[#00D9FF]/55'
                          : isIronMan
                          ? 'bg-[#150709]/70 border-[#B5121B]/20 hover:border-[#B5121B]/40'
                          : isLight
                          ? 'bg-slate-50 border-slate-200'
                          : 'bg-[#171717]/60 border-[#252525]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-mono font-bold tracking-wide flex items-center gap-1.5 ${
                          skill.highlight
                            ? isSpider
                              ? 'text-[#D6A84F]'
                              : isIronMan
                              ? 'text-[#D6A84F]'
                              : isMatrix 
                              ? 'text-[#00FF66]' 
                              : isLight 
                              ? 'text-amber-800' 
                              : 'text-[#F5C518]'
                            : isSpider
                            ? 'text-[#F5FAFF]'
                            : isLight 
                            ? 'text-slate-900' 
                            : 'text-white'
                        }`}>
                          {isSpider || isIronMan ? (
                            <span className="w-2 h-2 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF] inline-block flex-shrink-0" />
                          ) : (
                            <BatmanLogo size={12} glow={false} className="opacity-80 flex-shrink-0" />
                          )}
                          {skill.name}
                        </span>

                        {skill.level && (
                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                            isSpider
                              ? 'text-[#B8F5FF] bg-[#00D9FF]/15 border border-[#00D9FF]/25'
                              : isIronMan 
                              ? 'text-[#00D9FF] bg-[#00D9FF]/10' 
                              : 'text-slate-400 bg-white/5'
                          }`}>
                            {skill.level}
                          </span>
                        )}
                      </div>

                      {skill.description && (
                        <p className={`text-[11px] leading-relaxed pl-4 ${
                          isSpider
                            ? 'text-[#9BB8C9]'
                            : isLight 
                            ? 'text-slate-600' 
                            : isIronMan 
                            ? 'text-[#B8B8C2]' 
                            : 'text-slate-400'
                        }`}>
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tag */}
              <div className={`mt-6 pt-4 border-t flex items-center justify-between text-[10px] font-mono ${
                isSpider
                  ? 'border-[#00D9FF]/20 text-[#9BB8C9]'
                  : isIronMan 
                  ? 'border-[#B5121B]/20 text-[#B8B8C2]' 
                  : 'border-white/5 text-slate-500'
              }`}>
                <span>{isSpider ? 'SPIDER-MAN // VERIFIED STACK' : isIronMan ? 'STARK INDUSTRIES // LAB CERTIFIED' : 'AUTHENTICATED BY WAYNE TECH'}</span>
                <span className={isSpider ? 'text-[#60A5FA] font-bold' : isIronMan ? 'text-[#00D9FF]' : isMatrix ? 'text-[#00FF66]' : isLight ? 'text-amber-700' : 'text-[#F5C518]'}>
                  {isSpider ? 'WEB-SYNC READY' : isIronMan ? 'J.A.R.V.I.S. VERIFIED' : '100% VERIFIED'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
