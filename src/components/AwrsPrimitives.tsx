import React, { useRef, useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';

/* ============================================= */
/*  SPOTLIGHT CARD WITH DYNAMIC CURSOR GLOW     */
/* ============================================= */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(139, 92, 246, 0.18)'
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card relative overflow-hidden rounded-2xl ${className}`}
    >
      {/* Dynamic Cursor Spotlight Radial Glow */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 80%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

/* ============================================= */
/*  BACKGROUND SVG LASER BEAMS (from awrs.me)    */
/* ============================================= */
export const HeroLaserBeams: React.FC = () => (
  <div className="absolute inset-0 flex h-full w-full items-center justify-center pointer-events-none overflow-hidden z-0">
    <svg
      className="pointer-events-none absolute z-0 h-full w-full opacity-60"
      width="100%"
      height="100%"
      viewBox="-380 -650 1470 1530"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {[-380, -324, -268, -212, -156, -100, -44, 12].map((x, i) => (
        <path
          key={i}
          d={`M${x} ${-189 - i * 64}C${x} ${-189 - i * 64} ${-312 + i * 56} ${216 - i * 16} ${152 + i * 56} ${343 - i * 16}C${616 + i * 56} ${470 - i * 16} ${684 + i * 56} 875 ${684 + i * 56} 875`}
          stroke="url(#beams-radial)"
          strokeOpacity="0.12"
          strokeWidth="0.5"
        />
      ))}

      {/* Animated Glowing Laser Pulse Paths */}
      {[-352, -240, -128, -16].map((x, i) => (
        <path
          key={`laser-${i}`}
          className="beam-path"
          d={`M${x} -221C${x} -221 -284 184 180 311C644 438 712 843 712 843`}
          stroke="url(#beam-gradient)"
          strokeWidth="0.8"
          strokeOpacity="0.8"
          strokeDasharray="40 3000"
          strokeDashoffset="3100"
          style={{ animationDelay: `${i * 0.75}s` }}
        />
      ))}

      <defs>
        <radialGradient
          id="beams-radial"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(355 115) rotate(90) scale(765 735)"
        >
          <stop offset="0.06" stopColor="#888" />
          <stop offset="0.24" stopColor="#888" />
          <stop offset="0.44" stopColor="#888" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
          <stop offset="20%" stopColor="#38BDF8" />
          <stop offset="60%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

/* ============================================= */
/*  DUAL ANGLED MARQUEE STRIPS (from awrs.me)    */
/* ============================================= */
export const HeroMarqueeStrips: React.FC = () => {
  const tape1 = [
    'Core Java Specialist',
    'Spring Boot Architect',
    'Agentic AI Builder',
    'Database Systems',
    'Full-Stack Developer',
    'LeetCode 300+ Solved',
    'REST APIs',
    'High-Performance Backend',
  ];

  const tape2 = [
    'Problem Solver',
    'Software Engineer',
    'System Design Enthusiast',
    'Product Builder',
    'Creative Developer',
    'Clean Code Advocate',
    'Tirupati, AP, India',
    'SVCE 9.2 CGPA',
  ];

  return (
    <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
      {/* Tape 1: Pink/Rose Gradient Tape tilted 3.5 deg */}
      <div
        className="absolute left-[-20%] w-[140%] py-3 sm:py-4.5 top-[82%] sm:top-[84%] bg-gradient-to-r from-pink-900/90 via-rose-700/90 to-purple-900/90 text-white/90 shadow-2xl border-y border-white/10"
        style={{ transform: 'rotate(3.5deg)' }}
      >
        <div className="hero-marquee-track-reverse">
          {[...tape1, ...tape1, ...tape1].map((text, idx) => (
            <span key={idx} className="inline-flex items-center shrink-0">
              <span className="uppercase font-bold tracking-wider text-xs sm:text-sm px-4 sm:px-6 whitespace-nowrap">
                {text}
              </span>
              <span className="text-[0.45rem] opacity-60">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Tape 2: Dark card border strip tilted -3.5 deg */}
      <div
        className="absolute left-[-20%] w-[140%] py-3 sm:py-4.5 top-[85%] sm:top-[88%] bg-[#12141F]/95 border-y border-white/[0.08] text-slate-400 shadow-2xl"
        style={{ transform: 'rotate(-3.5deg)' }}
      >
        <div className="hero-marquee-track">
          {[...tape2, ...tape2, ...tape2].map((text, idx) => (
            <span key={idx} className="inline-flex items-center shrink-0">
              <span className="uppercase font-bold tracking-wider text-xs sm:text-sm px-4 sm:px-6 whitespace-nowrap text-slate-300">
                {text}
              </span>
              <span className="text-[0.45rem] text-purple-400 opacity-60">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
