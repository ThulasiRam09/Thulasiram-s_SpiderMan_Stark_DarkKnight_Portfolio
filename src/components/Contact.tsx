import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Code2, CheckCircle2, Copy, Check, Radio } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { BatmanEmblem, BatSignalBeam } from './BatmanLogo';
import { soundManager } from '../utils/SoundManager';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);
  const [isSignaling, setIsSignaling] = useState(false);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    soundManager.playClick();
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const triggerBatSignal = () => {
    soundManager.playBatSignal();
    setIsSignaling(true);
    setTimeout(() => setIsSignaling(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanSubject = formData.subject.trim() || `Inquiry from ${cleanName}`;
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) return;

    triggerBatSignal();

    const sub = encodeURIComponent(cleanSubject);
    const body = encodeURIComponent(`Sender Name: ${cleanName}\nSender Email: ${cleanEmail}\n\nMessage:\n${cleanMessage}`);
    window.location.href = `mailto:${profileData.email}?subject=${sub}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Bat-Signal animation beam overlay when signaling */}
      <AnimatePresence>
        {isSignaling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-64 h-64 rounded-full bg-batman-gold/20 border-4 border-batman-gold/60 flex items-center justify-center shadow-[0_0_100px_rgba(245,197,24,0.8)]"
            >
              <BatmanEmblem className="w-36 h-36" color="#080808" />
              <div className="absolute inset-0 rounded-full animate-ping border-2 border-batman-gold/40" />
            </motion.div>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mt-6 text-batman-gold font-mono font-bold text-sm tracking-widest uppercase bg-black/80 px-6 py-2 rounded-full border border-batman-gold/40 shadow-batman"
            >
              BAT-SIGNAL DISPATCHED TO THULASIRAM
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-batman-gold/10 border border-batman-gold/30 text-batman-gold text-xs font-mono font-bold tracking-widest uppercase mb-4 shadow-batman">
            <Radio className="w-3.5 h-3.5 text-batman-gold animate-pulse" />
            <span>Emergency Tactical Transmission</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            NEED A DEVELOPER? <span className="text-batman-gold">SIGNAL THE BAT.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            Available for Java Backend Developer roles, Spring Boot microservices engineering, and software engineering opportunities.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
            <BatmanEmblem className="w-4 h-4" color="#F5C518" />
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card with Copy button */}
            <div className="p-6 rounded-2xl bg-gotham-surface border border-gotham-border hover:border-batman-gold/50 transition-all flex items-center justify-between group shadow-xl">
              <a 
                href={`mailto:${profileData.email}`} 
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
                  className="flex flex-col items-center p-3 rounded-2xl bg-gotham-card hover:bg-batman-gold/15 border border-gotham-border hover:border-batman-gold/40 text-theme-muted hover:text-batman-gold transition-all"
                >
                  <Github className="w-5 h-5 mb-1" />
                  <span className="text-xs font-mono font-medium">GitHub</span>
                </a>
                <a
                  href={profileData.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="flex flex-col items-center p-3 rounded-2xl bg-gotham-card hover:bg-batman-gold/15 border border-gotham-border hover:border-batman-gold/40 text-theme-muted hover:text-batman-gold transition-all"
                >
                  <Code2 className="w-5 h-5 mb-1" />
                  <span className="text-xs font-mono font-medium">LeetCode</span>
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="flex flex-col items-center p-3 rounded-2xl bg-gotham-card hover:bg-batman-gold/15 border border-gotham-border hover:border-batman-gold/40 text-theme-muted hover:text-batman-gold transition-all"
                >
                  <Linkedin className="w-5 h-5 mb-1" />
                  <span className="text-xs font-mono font-medium">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Manual Bat-Signal Button */}
            <button
              onClick={triggerBatSignal}
              className="w-full py-3.5 px-4 rounded-2xl bg-gotham-surface hover:bg-batman-gold/10 border-2 border-dashed border-batman-gold/40 hover:border-batman-gold text-batman-gold font-mono text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group shadow-batman"
            >
              <BatmanEmblem className="w-4 h-4 group-hover:scale-125 transition-transform" color="#F5C518" />
              <span>TEST BAT-SIGNAL BROADCAST</span>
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
                  PROTOCOL: SECURE MAILTO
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
                      placeholder="e.g. Wayne Enterprises / Hiring Team"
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
                  className="w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider text-gotham-bg bg-batman-gold hover:bg-batman-yellow transition-all flex items-center justify-center gap-2 shadow-batman hover:scale-[1.01]"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT DISPATCH &amp; SIGNAL THE BAT</span>
                </button>

                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2.5 font-mono"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                    <span>Signal delivered! Email client opened. You can also copy {profileData.email} directly using the copy button on the left.</span>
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