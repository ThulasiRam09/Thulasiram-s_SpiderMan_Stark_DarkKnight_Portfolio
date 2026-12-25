import React, { useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SpiderEmblem, WebCorner } from './SpiderEmblem';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { soundManager } from '../utils/SoundManager';
import { X, Sparkles, Shield } from 'lucide-react';

interface SpiderProfile {
  id: string;
  universe: string;
  name: string;
  actor: string;
  title: string;
  accent: string;
  gradient: string;
  border: string;
  glow: string;
  objectPosition: string;
  image: string;
  summary: string;
  traits: string[];
  quote: string;
}

const spiderProfiles: SpiderProfile[] = [
  {
    id: 'tobey',
    universe: 'UNIVERSE 001',
    name: 'Classic Spider-Man',
    actor: 'Tobey Maguire',
    title: 'Earth-96283 • The Original Legacy',
    accent: '#E32636',
    gradient: 'from-[#E32636]/25 via-[#1D4ED8]/15 to-[#050505]',
    border: 'border-[#E32636]/45 hover:border-[#E32636]',
    glow: 'hover:shadow-[0_0_38px_rgba(227,38,54,0.45)]',
    objectPosition: 'center center',
    image: '/assets/marvel/spiderman/tobey-universe.jpg',
    summary:
      'Grounded discipline, organic resilience, and foundational responsibility — representing rock-solid Core Java, clean OOP principles, and reliable engineering.',
    traits: ['Core Java Discipline', 'Organic Web Precision', 'Unwavering Responsibility'],
    quote: 'With great power comes great responsibility.',
  },
  {
    id: 'andrew',
    universe: 'UNIVERSE 002',
    name: 'The Amazing Spider-Man',
    actor: 'Andrew Garfield',
    title: 'Earth-120703 • Velocity & Empathy',
    accent: '#00D9FF',
    gradient: 'from-[#00D9FF]/22 via-[#E32636]/18 to-[#050505]',
    border: 'border-[#00D9FF]/45 hover:border-[#00D9FF]',
    glow: 'hover:shadow-[0_0_38px_rgba(0,217,255,0.4)]',
    objectPosition: 'center center',
    image: '/assets/marvel/spiderman/andrew-universe.jpg',
    summary:
      'Sharp reflexes, electric momentum, and inventive problem-solving — symbolizing fast algorithmic thinking, debugging under pressure, and 300+ LeetCode challenges.',
    traits: ['Electric Reflexes', 'Creative Debugging', 'High-Speed APIs'],
    quote: 'Secrets have a cost. They are not free.',
  },
  {
    id: 'tom',
    universe: 'UNIVERSE 003',
    name: 'Modern Iron Spider',
    actor: 'Tom Holland',
    title: 'Earth-199999 • Stark-Tech Evolution',
    accent: '#D6A84F',
    gradient: 'from-[#D6A84F]/25 via-[#E32636]/20 to-[#050505]',
    border: 'border-[#D6A84F]/45 hover:border-[#D6A84F]',
    glow: 'hover:shadow-[0_0_38px_rgba(214,168,79,0.42)]',
    objectPosition: '50% 22%',
    image: '/assets/marvel/spiderman/tom-universe.jpg',
    summary:
      'Modern full-stack architecture enhanced with Stark-grade tooling — combining Spring Boot, React, REST APIs, and AI-assisted workflows into production-ready apps.',
    traits: ['Stark-Tech Integration', 'Modern Full-Stack', 'Adaptive Architecture'],
    quote: 'It is a team effort. Every great system connects together.',
  },
];

export const SpiderManUniverse: React.FC = () => {
  const [selected, setSelected] = useState<SpiderProfile | null>(null);

  const closeModal = useCallback(() => {
    soundManager.playClick();
    setSelected(null);
  }, []);

  useModalBehavior(!!selected, closeModal);

  return (
    <section id="spiderverse" className="py-24 relative overflow-hidden">
      <WebCorner position="top-right" className="absolute top-0 right-0 w-44 sm:w-64 opacity-25" color="#E32636" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border bg-[#E32636]/12 border-[#E32636]/40 text-[#F5F5F5]">
            <SpiderEmblem size={15} color="#E32636" />
            <span>SPIDER-VERSE // MULTIVERSE ARCHIVE</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black tracking-tight uppercase text-[#F5F5F5] mb-4">
            THREE UNIVERSES.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E32636] via-[#D6A84F] to-[#00D9FF]">
              ONE SPIDER-MAN LEGACY.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#A6A6B0] leading-relaxed">
            A visual storytelling tribute celebrating the three eras of Spider-Man — click any universe panel to inspect its dossier.
          </p>
        </div>

        {/* Highlight Banner: With Great Power Comes Great Responsibility */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto mb-12 rounded-3xl overflow-hidden border border-[#3B82F6]/50 bg-[#071026] shadow-[0_0_48px_rgba(37,99,235,0.32)]"
        >
          <img
            src="/assets/marvel/spiderman/power-responsibility-highlight.jpg"
            alt="With Great Power Comes Great Responsibility — Three Spider-Men Highlight"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* Three Character Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {spiderProfiles.map((profile, idx) => (
            <motion.button
              key={profile.id}
              type="button"
              onClick={() => {
                soundManager.playClick();
                setSelected(profile);
              }}
              initial={{ opacity: 0, x: idx === 0 ? -30 : idx === 2 ? 30 : 0, y: idx === 1 ? 30 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className={`group relative text-left rounded-3xl overflow-hidden border bg-gradient-to-b ${profile.gradient} ${profile.border} ${profile.glow} transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00D9FF]`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#050505]">
                <img
                  src={profile.image}
                  alt={`${profile.actor} — ${profile.name}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  style={{ objectPosition: profile.objectPosition }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/25 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 font-mono text-[10px] font-bold tracking-widest uppercase text-[#F5F5F5]">
                  {profile.universe}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-mono uppercase tracking-widest mb-1" style={{ color: profile.accent }}>
                  {profile.actor}
                </p>
                <h3 className="text-2xl font-heading font-black tracking-wide uppercase text-[#F5F5F5] mb-2">
                  {profile.name}
                </h3>
                <p className="text-xs text-[#A6A6B0] leading-relaxed line-clamp-2 mb-4">
                  {profile.summary}
                </p>
                <span
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest"
                  style={{ color: profile.accent }}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Open Profile</span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Character Profile Overlay */}
      {selected &&
        createPortal(
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 z-[10090] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-xl w-full rounded-3xl overflow-hidden border bg-[#07090D] shadow-2xl"
                style={{ borderColor: selected.accent }}
              >
                <button
                  onClick={closeModal}
                  aria-label="Close character profile"
                  className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-black/75 border border-white/15 text-[#F5F5F5] hover:border-[#E32636] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="relative h-56 overflow-hidden bg-[#050505]">
                  <img
                    src={selected.image}
                    alt={`${selected.actor} — ${selected.name}`}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: selected.objectPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/30 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-widest" style={{ color: selected.accent }}>
                      {selected.universe} • {selected.title}
                    </p>
                    <h3 className="text-3xl font-heading font-black uppercase text-[#F5F5F5]">
                      {selected.actor}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#BFC7D5] leading-relaxed">{selected.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.traits.map((trait) => (
                      <span
                        key={trait}
                        className="px-3 py-1 rounded-full text-[11px] font-mono border bg-white/5 text-[#F5F5F5]"
                        style={{ borderColor: `${selected.accent}66` }}
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                  <blockquote
                    className="pl-4 border-l-2 italic text-sm text-[#D6A84F]"
                    style={{ borderColor: selected.accent }}
                  >
                    "{selected.quote}"
                  </blockquote>
                  <p className="text-[10px] font-mono text-[#A6A6B0] pt-2 border-t border-white/10">
                    Thematic visual storytelling panel — scroll down for Nainaru Thulasiram&apos;s genuine engineering portfolio.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
