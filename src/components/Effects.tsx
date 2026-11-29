import React, { useCallback, useRef, useEffect, ReactNode } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

/* ============================================= */
/*  ANIMATED GRADIENT ORB BACKGROUND             */
/* ============================================= */
export const GradientOrbs: React.FC = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    {/* Large purple orb — top left */}
    <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[120px] animate-float-slow" />
    {/* Blue orb — top right */}
    <div className="absolute top-20 -right-32 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[100px] animate-float-medium" style={{ animationDelay: '2s' }} />
    {/* Cyan orb — center */}
    <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[100px] animate-float-fast" style={{ animationDelay: '4s' }} />
    {/* Pink orb — bottom right */}
    <div className="absolute -bottom-20 right-1/4 w-[500px] h-[500px] rounded-full bg-pink-500/10 blur-[120px] animate-float-slow" style={{ animationDelay: '3s' }} />
    {/* Deep violet orb — bottom left */}
    <div className="absolute bottom-40 -left-20 w-[350px] h-[350px] rounded-full bg-violet-600/12 blur-[90px] animate-float-medium" style={{ animationDelay: '1s' }} />
    
    {/* Subtle grid overlay */}
    <div 
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }}
    />
  </div>
);

/* ============================================= */
/*  FLOATING PARTICLE CANVAS                     */
/* ============================================= */
export const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    const colors = [
      'rgba(139, 92, 246,',   // violet
      'rgba(59, 130, 246,',   // blue
      'rgba(6, 182, 212,',    // cyan
      'rgba(236, 72, 153,',   // pink
      'rgba(245, 158, 11,',   // amber
    ];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      const count = Math.min(80, Math.floor(window.innerWidth / 20));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.opacity})`;
        ctx.fill();
      });

      // Draw connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    resize();
    initParticles();
    animate();
    window.addEventListener('resize', () => { resize(); initParticles(); });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ opacity: 0.6 }}
    />
  );
};

/* ============================================= */
/*  SCROLL-TRIGGERED SECTION REVEAL              */
/* ============================================= */
interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const ScrollReveal: React.FC<RevealProps> = ({ 
  children, className = '', delay = 0, direction = 'up' 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const directionMap = {
    up: { y: 50, x: 0 },
    down: { y: -50, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0, 
        ...directionMap[direction],
        filter: 'blur(8px)' 
      }}
      animate={isInView ? { 
        opacity: 1, 
        x: 0, 
        y: 0,
        filter: 'blur(0px)' 
      } : {}}
      transition={{ 
        duration: 0.7, 
        delay, 
        ease: [0.25, 0.4, 0.25, 1] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ============================================= */
/*  STAGGERED LIST REVEAL                        */
/* ============================================= */
interface StaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerReveal: React.FC<StaggerProps> = ({ 
  children, className = '', staggerDelay = 0.1 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: ReactNode; className?: string }> = ({ 
  children, className = '' 
}) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
      visible: { 
        opacity: 1, y: 0, filter: 'blur(0px)',
        transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ============================================= */
/*  GLOWING BADGE / PILL                         */
/* ============================================= */
interface GlowBadgeProps {
  children: ReactNode;
  color?: 'purple' | 'cyan' | 'amber' | 'pink' | 'emerald';
  className?: string;
}

const badgeColors = {
  purple: 'bg-purple-500/10 text-purple-300 border-purple-500/30 shadow-purple-500/10',
  cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-cyan-500/10',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/30 shadow-amber-500/10',
  pink: 'bg-pink-500/10 text-pink-300 border-pink-500/30 shadow-pink-500/10',
  emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 shadow-emerald-500/10',
};

export const GlowBadge: React.FC<GlowBadgeProps> = ({ children, color = 'purple', className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono shadow-lg ${badgeColors[color]} ${className}`}>
    {children}
  </span>
);

/* ============================================= */
/*  SECTION HEADER                               */
/* ============================================= */
interface SectionHeaderProps {
  badge: string;
  badgeIcon: ReactNode;
  title: string;
  titleHighlight: string;
  description: string;
  badgeColor?: 'purple' | 'cyan' | 'amber' | 'pink' | 'emerald';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge, badgeIcon, title, titleHighlight, description, badgeColor = 'purple'
}) => (
  <ScrollReveal className="flex flex-col items-center text-center mb-16">
    <GlowBadge color={badgeColor} className="mb-4">
      {badgeIcon}
      <span>{badge}</span>
    </GlowBadge>
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
      {title} <span className="text-gradient-purple">{titleHighlight}</span>
    </h2>
    <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
      {description}
    </p>
    <div className="section-divider w-24 mt-6" />
  </ScrollReveal>
);

/* ============================================= */
/*  ANIMATED COUNTER                             */
/* ============================================= */
export const AnimatedCounter: React.FC<{ value: string; className?: string }> = ({ value, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
      className={className}
    >
      {value}
    </motion.span>
  );
};
