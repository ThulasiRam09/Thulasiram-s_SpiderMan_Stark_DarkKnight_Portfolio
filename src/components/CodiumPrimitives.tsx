import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const CodiumBackground: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {/* Subtle dot grid */}
    <div className="absolute inset-0 codium-grid-bg opacity-40" />

    {/* Ambient radial glow top-center */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-[140px]" />
    
    {/* Subtle side accent lights */}
    <div className="absolute top-1/3 -left-48 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
    <div className="absolute top-2/3 -right-48 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
  </div>
);

interface SectionHeaderProps {
  badge: string;
  badgeIcon?: ReactNode;
  title: string;
  highlight: string;
  subtitle: string;
  align?: 'center' | 'left';
}

export const CodiumSectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  badgeIcon,
  title,
  highlight,
  subtitle,
  align = 'center'
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.5 }}
    className={`mb-16 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'text-left max-w-2xl'}`}
  >
    <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full codium-pill text-xs font-mono text-indigo-300 mb-4 ${align === 'center' ? 'mx-auto' : ''}`}>
      {badgeIcon}
      <span>{badge}</span>
    </div>

    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
      {title} <span className="text-accent-gradient">{highlight}</span>
    </h2>

    <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
      {subtitle}
    </p>
  </motion.div>
);
