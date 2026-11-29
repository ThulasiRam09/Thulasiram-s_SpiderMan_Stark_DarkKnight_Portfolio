import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  X
} from 'lucide-react';
import { experienceData, certificationsData, profileData } from '../data/portfolioData';
import { CertificationItem } from '../types';
import { BatmanEmblem } from './BatmanLogo';
import { soundManager } from '../utils/SoundManager';

export const Experience: React.FC = () => {
  const [activeCertIdx, setActiveCertIdx] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);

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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-batman-gold/10 border border-batman-gold/30 text-batman-gold text-xs font-mono font-bold tracking-widest uppercase mb-4 shadow-batman">
            <BatmanEmblem className="w-3.5 h-3.5" color="#F5C518" />
            <span>Wayne Enterprises Operational Archives</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            MISSION <span className="text-batman-gold">LOGS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            Investigative operational log detailing enterprise internships, machine learning deployments, hackathon architectures, and engineering milestones.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
            <BatmanEmblem className="w-4 h-4" color="#F5C518" />
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
          </div>
        </div>

        {/* Vertical Investigation Timeline */}
        <div className="relative max-w-5xl mx-auto mb-28">
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-batman-gold via-batman-gold/40 to-transparent pointer-events-none shadow-[0_0_12px_rgba(245,197,24,0.4)]" />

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
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-gotham-surface border-2 border-batman-gold/50 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(245,197,24,0.3)] hover:scale-110 transition-transform cursor-pointer group">
                    <span className="font-mono text-[10px] font-black text-batman-gold">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Mission Log Card */}
                  <div className="w-full sm:w-1/2 pl-14 sm:pl-0 sm:px-10">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3 }}
                      className="p-6 sm:p-7 rounded-2xl bg-gotham-surface/90 backdrop-blur-xl border border-gotham-border hover:border-batman-gold/50 transition-all shadow-xl group relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-3 border-b border-gotham-border/60 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-batman-gold/15 text-batman-gold border border-batman-gold/30">
                            {item.badge}
                          </span>
                          <span className="text-[10px] font-mono text-theme-muted uppercase">
                            LOG #{idx + 101}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-semibold text-batman-gold">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold font-display tracking-wide text-theme-heading group-hover:text-batman-gold transition-colors">
                        {item.role}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-batman-gold/90 font-mono mt-0.5 mb-4">
                        {item.organization}
                      </p>

                      <ul className="space-y-2 mb-5">
                        {item.description.map((point, pIdx) => (
                          <li key={pIdx} className="text-xs sm:text-sm text-theme-muted leading-relaxed flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-batman-gold mt-2 shrink-0 shadow-[0_0_6px_rgba(245,197,24,0.6)]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gotham-border/40">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-gotham-card text-[11px] font-mono text-theme-muted border border-gotham-border group-hover:border-batman-gold/30 group-hover:text-theme-heading transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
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
                            VERIFIED GOTHAM CREDENTIAL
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

      {/* Lightbox Modal for Certificate High-Resolution Document Inspection */}
      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
          >
            <button
              onClick={() => setLightboxCert(null)}
              className="absolute top-6 right-6 p-3 rounded-2xl bg-white/10 hover:bg-batman-gold hover:text-black text-white transition-all z-20"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[92vh] flex flex-col bg-gotham-surface border border-batman-gold/40 rounded-3xl overflow-hidden shadow-2xl relative"
            >
              <div className="max-h-[72vh] overflow-auto bg-black/80 p-2 flex items-center justify-center">
                <img
                  src={lightboxCert.imageUrl}
                  alt={lightboxCert.title}
                  className="max-h-[70vh] w-auto object-contain rounded-xl"
                />
              </div>

              <div className="p-6 bg-gotham-surface border-t border-gotham-border">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-batman-gold/15 text-batman-gold border border-batman-gold/30">
                    {lightboxCert.category}
                  </span>
                  <a
                    href={lightboxCert.driveLink || profileData.certificatesDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-batman-gold text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-batman-yellow transition-all flex items-center gap-1.5"
                  >
                    <span>Open in Google Drive</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h3 className="text-xl font-bold font-sans text-white mb-1">
                  {lightboxCert.title}
                </h3>
                
                <p className="text-xs font-mono text-slate-400">
                  Issued by: {lightboxCert.issuer} {lightboxCert.duration && `• ${lightboxCert.duration}`}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
