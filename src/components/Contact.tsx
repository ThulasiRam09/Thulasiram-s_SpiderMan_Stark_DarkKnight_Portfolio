import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Code2, CheckCircle2, Copy, Check, Radio, Zap } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { BatmanEmblem } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';

export const Contact: React.FC = () => {
  const { theme } = useTheme();
  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [lastDispatch, setLastDispatch] = useState<{ gmailUrl: string; mailtoUrl: string } | null>(null);
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);
  const [isSignaling, setIsSignaling] = useState(false);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    soundManager.playClick();
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const buildMailUrls = (subject: string, body: string) => ({
    gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profileData.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    mailtoUrl: `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`,
  });

  const openGmailCompose = (subject: string, body: string) => {
    const urls = buildMailUrls(subject, body);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = urls.mailtoUrl;
    } else {
      const popup = window.open(urls.gmailUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = urls.mailtoUrl;
      }
    }

    return urls;
  };

  const triggerBatSignal = (sendPing = false) => {
    soundManager.playBatSignal();
    setIsSignaling(true);
    setTimeout(() => setIsSignaling(false), 3000);
    if (sendPing) {
      const signalName = isSpider
        ? 'Web-Signal'
        : isIronMan
        ? 'Arc-Reactor Signal'
        : isMatrix
        ? 'Matrix Uplink Signal'
        : isLight
        ? 'Portfolio Signal'
        : 'Bat-Signal';
      openGmailCompose(
        `${signalName} Broadcast — Portfolio Visit`,
        `Hi Thulasiram,\n\nI clicked "${signalName}" on your portfolio (https://ramportfolio-679.vercel.app/) and wanted to connect with you!\n\nRegards,`
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanSubject = formData.subject.trim() || `Portfolio Inquiry from ${cleanName}`;
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) return;

    triggerBatSignal(false);

    const body = `Hi Thulasiram,\n\nName / Organization: ${cleanName}\nReply-To Email: ${cleanEmail}\n\nMessage:\n${cleanMessage}`;
    const urls = openGmailCompose(cleanSubject, body);
    setLastDispatch(urls);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Signal beam overlay when signaling (Arc Reactor for Iron Man / Bat-Signal otherwise) */}
      <AnimatePresence>
        {isSignaling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            {isSpider ? (
              <>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: [0.8, 1.15, 1], opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative w-64 h-64 rounded-full bg-[#2563EB]/20 border-4 border-[#E11D48]/80 flex items-center justify-center shadow-[0_0_110px_rgba(225,29,72,0.65)]"
                >
                  <div className="w-40 h-40 rounded-full border-2 border-dashed border-[#3B82F6]/85 animate-spin-slow flex items-center justify-center">
                    <SpiderEmblem size={84} color="#E11D48" glow />
                  </div>
                  <div className="absolute inset-0 rounded-full animate-ping border-2 border-[#3B82F6]/50" />
                </motion.div>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mt-6 text-[#F8FAFC] font-mono font-bold text-sm tracking-widest uppercase bg-[#071026]/95 px-6 py-2 rounded-full border border-[#3B82F6]/60 shadow-[0_0_25px_rgba(37,99,235,0.45)]"
                >
                  WEB-SIGNAL DISPATCHED TO THULASIRAM
                </motion.p>
              </>
            ) : isIronMan ? (
              <>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative w-64 h-64 rounded-full bg-[#00D9FF]/15 border-4 border-[#00D9FF]/70 flex items-center justify-center shadow-[0_0_110px_rgba(0,217,255,0.85)]"
                >
                  <div className="w-40 h-40 rounded-full border-2 border-dashed border-[#E62429]/80 animate-spin-slow flex items-center justify-center">
                    <Zap className="w-20 h-20 text-[#00D9FF] fill-[#00D9FF] drop-shadow-[0_0_20px_#00D9FF]" />
                  </div>
                  <div className="absolute inset-0 rounded-full animate-ping border-2 border-[#00D9FF]/50" />
                </motion.div>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mt-6 text-[#00D9FF] font-mono font-bold text-sm tracking-widest uppercase bg-[#08090D]/90 px-6 py-2 rounded-full border border-[#00D9FF]/50 shadow-[0_0_25px_rgba(0,217,255,0.4)]"
                >
                  STARK SIGNAL DISPATCHED TO THULASIRAM
                </motion.p>
              </>
            ) : (
              <>
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative w-64 h-64 rounded-full bg-batman-gold/20 border-4 border-batman-gold/60 flex items-center justify-center shadow-[0_0_100px_rgba(245,197,24,0.8)]"
                >
                  <BatmanEmblem className="w-36 h-36" color={isMatrix ? "#00FF66" : "#080808"} />
                  <div className="absolute inset-0 rounded-full animate-ping border-2 border-batman-gold/40" />
                </motion.div>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mt-6 text-batman-gold font-mono font-bold text-sm tracking-widest uppercase bg-black/80 px-6 py-2 rounded-full border border-batman-gold/40 shadow-batman"
                >
                  {isMatrix ? 'MATRIX UPLINK DISPATCHED TO THULASIRAM' : 'BAT-SIGNAL DISPATCHED TO THULASIRAM'}
                </motion.p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isSpider
              ? 'bg-[#E32636]/12 border-[#E32636]/50 text-[#F5F5F5] shadow-[0_0_20px_rgba(227,38,54,0.28)]'
              : isIronMan
              ? 'bg-[#E62429]/10 border-[#B5121B]/50 text-[#D6A84F] shadow-[0_0_20px_rgba(230,36,41,0.2)]'
              : 'bg-batman-gold/10 border-batman-gold/30 text-batman-gold shadow-batman'
          }`}>
            <Radio className={`w-3.5 h-3.5 animate-pulse ${isSpider ? 'text-[#00D9FF]' : isIronMan ? 'text-[#00D9FF]' : 'text-batman-gold'}`} />
            <span>{isSpider ? 'Multiverse Signal // Web Comms' : isIronMan ? 'Stark Industries // Encrypted Comms' : isMatrix ? 'Matrix Encrypted Uplink' : 'Emergency Tactical Transmission'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            {isSpider ? (
              <>
                YOUR FRIENDLY NEIGHBOURHOOD{' '}
                <span className="text-[#E32636]">DEVELOPER IS HERE.</span>
              </>
            ) : (
              <>
                NEED A DEVELOPER?{' '}
                <span className={isIronMan ? 'text-[#E62429]' : 'text-batman-gold'}>
                  {isIronMan ? 'PING STARK COMMS.' : isMatrix ? 'PING THE TERMINAL.' : 'SIGNAL THE BAT.'}
                </span>
              </>
            )}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            Available for Java Backend Developer roles, Spring Boot microservices engineering, and software engineering opportunities.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className={`h-0.5 w-12 rounded-full ${isSpider ? 'bg-[#E32636]/70' : isIronMan ? 'bg-[#E62429]/60' : 'bg-batman-gold/50'}`} />
            {isSpider ? (
              <SpiderEmblem size={16} color="#E32636" glow />
            ) : isIronMan ? (
              <Zap className="w-4 h-4 text-[#00D9FF] fill-[#00D9FF]" />
            ) : (
              <BatmanEmblem className="w-4 h-4" color={isMatrix ? "#00FF66" : isLight ? "#D4A900" : "#F5C518"} />
            )}
            <span className={`h-0.5 w-12 rounded-full ${isSpider ? 'bg-[#E32636]/70' : isIronMan ? 'bg-[#E62429]/60' : 'bg-batman-gold/50'}`} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card with Copy button */}
            <div className="p-6 rounded-2xl bg-gotham-surface border border-gotham-border hover:border-batman-gold/50 transition-all flex items-center justify-between group shadow-xl">
              <a 
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profileData.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="flex items-center gap-4 flex-1 min-w-0"
              >
                <div className="w-12 h-12 rounded-2xl bg-batman-gold/15 border border-batman-gold/30 flex items-center justify-center text-batman-gold shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0 pr-2">
                  <span className="text-[11px] font-mono text-theme-muted block">Direct Email Signal</span>
                  <h3 className="text-xs sm:text-sm font-bold text-theme-heading group-hover:text-batman-gold transition-colors truncate">
                    {profileData.email}
                  </h3>
                </div>
              </a>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleCopy(profileData.email, 'email');
                }}
                className="p-2.5 rounded-xl bg-gotham-card hover:bg-batman-gold/20 text-theme-muted hover:text-batman-gold transition-all shrink-0 border border-gotham-border"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedType === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone Card with Copy button */}
            <div className="p-6 rounded-2xl bg-gotham-surface border border-gotham-border hover:border-batman-gold/50 transition-all flex items-center justify-between group shadow-xl">
              <a 
                href={`tel:${profileData.phone}`} 
                onClick={() => soundManager.playClick()}
                className="flex items-center gap-4 flex-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-batman-gold/15 border border-batman-gold/30 flex items-center justify-center text-batman-gold shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-theme-muted block">Secure Voice Line</span>
                  <h3 className="text-sm sm:text-base font-bold text-theme-heading group-hover:text-batman-gold transition-colors">
                    {profileData.phone}
                  </h3>
                </div>
              </a>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleCopy(profileData.phone, 'phone');
                }}
                className="p-2.5 rounded-xl bg-gotham-card hover:bg-batman-gold/20 text-theme-muted hover:text-batman-gold transition-all shrink-0 border border-gotham-border"
                title="Copy phone to clipboard"
                aria-label="Copy phone number"
              >
                {copiedType === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Location */}
            <div className="p-6 rounded-2xl bg-gotham-surface border border-gotham-border flex items-center gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-batman-gold/15 border border-batman-gold/30 flex items-center justify-center text-batman-gold shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-theme-muted block">Operational Headquarters</span>
                <h3 className="text-sm sm:text-base font-bold text-theme-heading">
                  {profileData.location}
                </h3>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="p-6 rounded-2xl bg-gotham-surface border border-gotham-border shadow-xl">
              <h4 className="text-xs font-mono text-theme-muted uppercase tracking-wider mb-4">
                Verified Cryptographic Channels
              </h4>
              <div className="grid grid-cols-3 gap-3">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${
                    isIronMan
                      ? 'bg-[#120608] hover:bg-[#00D9FF]/15 border-[#B5121B]/50 hover:border-[#00D9FF] text-[#E2E8F0] hover:text-[#00D9FF] hover:shadow-[0_0_18px_rgba(0,217,255,0.28)]'
                      : isSpider
                      ? 'bg-[#071026] hover:bg-[#2563EB]/25 border-[#3B82F6]/40 hover:border-[#E11D48] text-[#E2E8F0] hover:text-white'
                      : 'bg-gotham-card hover:bg-batman-gold/15 border-gotham-border hover:border-batman-gold/40 text-theme-muted hover:text-batman-gold'
                  }`}
                >
                  <Github className="w-5 h-5 mb-1" />
                  <span className="text-xs font-mono font-medium">GitHub</span>
                </a>
                <a
                  href={profileData.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${
                    isIronMan
                      ? 'bg-[#120608] hover:bg-[#00D9FF]/15 border-[#B5121B]/50 hover:border-[#00D9FF] text-[#E2E8F0] hover:text-[#00D9FF] hover:shadow-[0_0_18px_rgba(0,217,255,0.28)]'
                      : isSpider
                      ? 'bg-[#071026] hover:bg-[#2563EB]/25 border-[#3B82F6]/40 hover:border-[#E11D48] text-[#E2E8F0] hover:text-white'
                      : 'bg-gotham-card hover:bg-batman-gold/15 border-gotham-border hover:border-batman-gold/40 text-theme-muted hover:text-batman-gold'
                  }`}
                >
                  <Code2 className="w-5 h-5 mb-1" />
                  <span className="text-xs font-mono font-medium">LeetCode</span>
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${
                    isIronMan
                      ? 'bg-[#120608] hover:bg-[#00D9FF]/15 border-[#B5121B]/50 hover:border-[#00D9FF] text-[#E2E8F0] hover:text-[#00D9FF] hover:shadow-[0_0_18px_rgba(0,217,255,0.28)]'
                      : isSpider
                      ? 'bg-[#071026] hover:bg-[#2563EB]/25 border-[#3B82F6]/40 hover:border-[#E11D48] text-[#E2E8F0] hover:text-white'
                      : 'bg-gotham-card hover:bg-batman-gold/15 border-gotham-border hover:border-batman-gold/40 text-theme-muted hover:text-batman-gold'
                  }`}
                >
                  <Linkedin className="w-5 h-5 mb-1" />
                  <span className="text-xs font-mono font-medium">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Manual Signal Broadcast Button */}
            <button
              type="button"
              onClick={() => triggerBatSignal(true)}
              className={`w-full py-3.5 px-4 rounded-2xl border-2 border-dashed font-mono text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group ${
                isSpider
                  ? 'bg-[#0D1B3D]/85 hover:bg-[#E11D48]/15 border-[#3B82F6]/60 hover:border-[#E11D48] text-[#F8FAFC] shadow-[0_0_20px_rgba(37,99,235,0.22)]'
                  : isIronMan
                  ? 'bg-[#1A080B]/80 hover:bg-[#E62429]/15 border-[#B5121B]/60 hover:border-[#E62429] text-[#D6A84F] shadow-[0_0_20px_rgba(230,36,41,0.2)]'
                  : isMatrix
                  ? 'bg-[#030704] hover:bg-[#00FF66]/10 border-[#00FF66]/45 hover:border-[#00FF66] text-[#00FF66]'
                  : isLight
                  ? 'bg-white hover:bg-orange-50 border-orange-400/70 hover:border-orange-500 text-orange-600'
                  : 'bg-gotham-surface hover:bg-batman-gold/10 border-batman-gold/40 hover:border-batman-gold text-batman-gold shadow-batman'
              }`}
            >
              {isSpider ? (
                <SpiderEmblem size={16} color="#E11D48" className="group-hover:scale-125 transition-transform" />
              ) : isIronMan ? (
                <Zap className="w-4 h-4 text-[#00D9FF] fill-[#00D9FF] group-hover:scale-125 transition-transform" />
              ) : (
                <BatmanEmblem className="w-4 h-4 group-hover:scale-125 transition-transform" color={isMatrix ? "#00FF66" : isLight ? "#F97316" : "#F5C518"} />
              )}
              <span>
                {isSpider
                  ? 'TEST WEB-SIGNAL BROADCAST'
                  : isIronMan
                  ? 'TEST ARC-REACTOR SIGNAL BROADCAST'
                  : isMatrix
                  ? 'TEST MATRIX SIGNAL BROADCAST'
                  : isLight
                  ? 'TEST SIGNAL BROADCAST'
                  : 'TEST BAT-SIGNAL BROADCAST'}
              </span>
            </button>

          </div>

          {/* Right Column: Interactive Dispatch Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-gotham-surface/90 backdrop-blur-xl border border-batman-gold/30 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4 border-b border-gotham-border pb-3">
                <h3 className="text-xl font-bold font-display tracking-wide text-theme-heading">
                  Encrypted Dispatch Terminal
                </h3>
                <span className="text-[10px] font-mono text-batman-gold uppercase px-2 py-0.5 rounded bg-batman-gold/10 border border-batman-gold/20">
                  PROTOCOL: GMAIL DISPATCH
                </span>
              </div>
              
              <p className="text-xs text-theme-muted mb-6 font-sans">
                Enter your details to generate an immediate direct communication dispatch with Thulasiram.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-theme-muted mb-1.5">
                      Name / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={isSpider ? 'e.g. Hiring Team / Company' : isIronMan ? 'e.g. Stark Industries / Hiring Team' : 'e.g. Wayne Enterprises / Hiring Team'}
                      className="w-full px-4 py-3 rounded-2xl bg-gotham-card border border-gotham-border text-sm text-theme-heading placeholder-theme-muted/50 focus:outline-none focus:border-batman-gold transition-colors font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-theme-muted mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={100}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. recruiter@company.com"
                      className="w-full px-4 py-3 rounded-2xl bg-gotham-card border border-gotham-border text-sm text-theme-heading placeholder-theme-muted/50 focus:outline-none focus:border-batman-gold transition-colors font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-theme-muted mb-1.5">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    maxLength={150}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Java Backend Developer / Spring Boot Role"
                    className="w-full px-4 py-3 rounded-2xl bg-gotham-card border border-gotham-border text-sm text-theme-heading placeholder-theme-muted/50 focus:outline-none focus:border-batman-gold transition-colors font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-theme-muted mb-1.5">
                    Operational Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    maxLength={1000}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Specify project requirements, interview schedules, or role technical details..."
                    className="w-full px-4 py-3 rounded-2xl bg-gotham-card border border-gotham-border text-sm text-theme-heading placeholder-theme-muted/50 focus:outline-none focus:border-batman-gold transition-colors resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer ${
                    isSpider
                      ? 'text-white bg-gradient-to-r from-[#E11D48] via-[#BE123C] to-[#2563EB] border border-[#3B82F6]/50 shadow-[0_0_25px_rgba(225,29,72,0.45)] hover:shadow-[0_0_35px_rgba(37,99,235,0.65)]'
                      : isIronMan
                      ? 'text-white bg-gradient-to-r from-[#E62429] via-[#B5121B] to-[#E62429] border border-[#D6A84F]/40 shadow-[0_0_25px_rgba(230,36,41,0.45)] hover:shadow-[0_0_35px_rgba(230,36,41,0.7)]'
                      : isMatrix
                      ? 'text-black bg-[#00FF66] hover:bg-[#33ff85] shadow-[0_0_25px_rgba(0,255,102,0.4)]'
                      : isLight
                      ? 'text-white bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/30'
                      : 'text-gotham-bg bg-batman-gold hover:bg-batman-yellow shadow-batman'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSpider
                      ? 'TRANSMIT DISPATCH & SEND WEB SIGNAL'
                      : isIronMan
                      ? 'TRANSMIT DISPATCH & PING J.A.R.V.I.S.'
                      : isMatrix
                      ? 'TRANSMIT DISPATCH & PING MATRIX'
                      : isLight
                      ? 'TRANSMIT DISPATCH'
                      : 'TRANSMIT DISPATCH & SIGNAL THE BAT'}
                  </span>
                </button>

                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs space-y-3 font-mono"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span>
                        Signal ready! Email opened with your message pre-filled to {profileData.email}. Click Send to deliver it.
                      </span>
                    </div>
                    {lastDispatch && (
                      <div className="flex flex-wrap items-center gap-2 pl-6">
                        <a
                          href={lastDispatch.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-bold transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open in Gmail</span>
                        </a>
                        <a
                          href={lastDispatch.mailtoUrl}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Open Mail App</span>
                        </a>
                      </div>
                    )}
                  </motion.div>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};