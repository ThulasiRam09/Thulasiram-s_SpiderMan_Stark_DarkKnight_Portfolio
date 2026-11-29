import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, ExternalLink, Sparkles, BookOpen } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import { ScrollReveal, SectionHeader } from './Effects';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <SectionHeader
          badge="Verified Credentials"
          badgeIcon={<Award className="w-3.5 h-3.5 text-purple-400" />}
          badgeColor="purple"
          title="Certifications &"
          titleHighlight="Training"
          description="Industry and institutional training programs completed across Artificial Intelligence, Java Backend, Computer Networks, and DBMS."
        />

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {certificationsData.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl p-6 bg-dark-900/80 backdrop-blur-xl border border-white/[0.08] hover:border-purple-500/40 shadow-xl flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Category Pill + Verified Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/25 font-mono text-[11px] font-semibold">
                      {cert.category}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h3>
                  
                  <p className="text-xs font-semibold text-slate-300 mb-2">
                    {cert.issuer}
                  </p>

                  {cert.duration && (
                    <p className="text-[11px] font-mono text-slate-400 mb-4 bg-dark-950/70 p-2 rounded-xl border border-white/[0.04]">
                      Duration: {cert.duration}
                    </p>
                  )}

                  {/* Skills Covered */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {cert.skillsCovered.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-dark-950 text-slate-300 border border-white/[0.04] font-mono text-[10px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono text-[10px]">Resume Listed</span>
                  <span className="text-purple-400 font-medium">Certified</span>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Google Drive Certificate Folder Callout */}
        <ScrollReveal delay={0.4}>
          <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/40 via-dark-900 to-indigo-950/40 border border-purple-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 flex-shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">All Certificates Available on Google Drive</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  View and verify original certificate credentials and completion documents.
                </p>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://drive.google.com/file/d/1pJcdlIGgT2d1U9I2EGAwCfWlc8yjLKvf/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/30 transition-all flex-shrink-0"
            >
              <span>Open Certificate Folder</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
