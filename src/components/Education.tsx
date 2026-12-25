import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle2, Zap } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { BatmanEmblem } from './BatmanLogo';
import { useTheme } from '../context/ThemeContext';

export const Education: React.FC = () => {
  const { theme } = useTheme();
  const isIronMan = theme === 'iron-man';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isIronMan
              ? 'bg-[#E62429]/10 border-[#B5121B]/50 text-[#D6A84F] shadow-[0_0_20px_rgba(230,36,41,0.2)]'
              : 'bg-batman-gold/10 border-batman-gold/30 text-batman-gold shadow-batman'
          }`}>
            <GraduationCap className={`w-3.5 h-3.5 ${isIronMan ? 'text-[#00D9FF]' : 'text-batman-gold'}`} />
            <span>{isIronMan ? 'Stark Academic Intelligence Dossier' : 'Academic Intelligence Dossier'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            EDUCATION &amp; <span className="text-batman-gold">FOUNDATION</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            Consistent top-tier academic performance in Computer Science &amp; Engineering and intermediate science education.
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

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          
          {/* Vertical Guide Line */}
          <div className="hidden sm:block absolute left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-batman-gold via-batman-gold/40 to-transparent pointer-events-none shadow-[0_0_10px_rgba(245,197,24,0.3)]" />

          {educationData.map((item, idx) => (
            <motion.div
              key={item.degree}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="relative flex flex-col sm:flex-row gap-6 items-start group"
            >
              {/* Timeline Icon Node */}
              <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-gotham-surface border border-batman-gold/40 text-batman-gold items-center justify-center font-extrabold text-lg shrink-0 group-hover:border-batman-gold group-hover:scale-105 transition-all shadow-xl z-10 shadow-black/50">
                <GraduationCap className="w-7 h-7" />
              </div>

              {/* Main Content Card */}
              <div className="flex-1 rounded-3xl p-6 sm:p-8 bg-gotham-surface/90 backdrop-blur-xl border border-gotham-border hover:border-batman-gold/50 shadow-2xl transition-all">
                
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="px-3.5 py-1 rounded-full bg-batman-gold/15 text-batman-gold font-mono text-xs font-bold border border-batman-gold/30 inline-block mb-3 shadow-sm">
                      {item.scoreLabel}: {item.score}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-display tracking-wide text-theme-heading group-hover:text-batman-gold transition-colors">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-semibold text-batman-gold/90 font-mono mt-0.5">
                      {item.institution}
                    </p>
                  </div>

                  <div className="text-right font-mono text-xs text-theme-muted space-y-1">
                    <div className="flex items-center gap-1.5 justify-end">
                      <Calendar className="w-3.5 h-3.5 text-batman-gold" />
                      <span>{item.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-end text-theme-muted">
                      <MapPin className="w-3.5 h-3.5 text-batman-gold/80" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-4 pt-4 border-t border-gotham-border/60 space-y-2.5">
                  {item.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-theme-muted">
                      <CheckCircle2 className="w-4 h-4 text-batman-gold mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{highlight}</span>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};