import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { BatmanLogo } from './BatmanLogo';
import { WebCorner } from './SpiderEmblem';

export const GothamBackground: React.FC = () => {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    if (theme === 'batcomputer') {
      // High-density Matrix Rain
      const katakana = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
      const latin = '010101JAVA_SPRING_SQL_BOOT_REST_BYTE_BYTE_LEETCODE';
      const alphabet = katakana + latin;
      const fontSize = 16;
      const columns = Math.floor(canvas.width / fontSize);
      const drops: number[] = Array.from({ length: columns }, () => Math.floor(Math.random() * -100));

      const drawMatrix = () => {
        ctx.fillStyle = 'rgba(2, 7, 3, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

        for (let i = 0; i < drops.length; i++) {
          const char = alphabet[Math.floor(Math.random() * alphabet.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          // Leading drop glyph is bright neon white/green spark
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowColor = '#00FF66';
          ctx.shadowBlur = 8;
          ctx.fillText(char, x, y);

          // Body glyph
          ctx.fillStyle = '#00FF66';
          ctx.shadowBlur = 0;
          ctx.fillText(char, x, y - fontSize);

          if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
        animId = requestAnimationFrame(drawMatrix);
      };

      drawMatrix();
    } else if (theme === 'iron-man') {
      // Stark Laboratory: Floating energy sparks & repulsor particles
      const particleCount = Math.min(60, Math.floor(canvas.width / 25));
      const particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? '#E62429' : Math.random() > 0.5 ? '#D6A84F' : '#00D9FF',
        vx: (Math.random() - 0.5) * 0.6,
        vy: -Math.random() * 1.1 - 0.2,
        opacity: Math.random() * 0.45 + 0.15
      }));

      const drawStarkParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.globalAlpha = p.opacity;
          ctx.fill();

          p.x += p.vx;
          p.y += p.vy;

          if (p.y < 0) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        animId = requestAnimationFrame(drawStarkParticles);
      };

      drawStarkParticles();
    } else if (theme === 'spider-verse') {
      // Spider-Verse × Venom × Stark floating crimson/cyan/gold embers
      const isMobile = canvas.width < 768;
      const particleCount = isMobile ? 28 : Math.min(72, Math.floor(canvas.width / 22));
      const particles = Array.from({ length: particleCount }, () => {
        const roll = Math.random();
        const color = roll < 0.45 ? '#E32636' : roll < 0.72 ? '#8B0000' : roll < 0.9 ? '#00D9FF' : '#D6A84F';
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2.2 + 0.8,
          color,
          vx: (Math.random() - 0.5) * 0.55,
          vy: -Math.random() * 0.85 - 0.15,
          opacity: Math.random() * 0.5 + 0.15,
        };
      });

      const drawSpiderParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.globalAlpha = p.opacity;
          ctx.fill();

          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        animId = requestAnimationFrame(drawSpiderParticles);
      };

      drawSpiderParticles();
    } else if (theme === 'gotham-night') {
      // Gotham Rain
      const dropCount = Math.min(80, Math.floor(canvas.width / 15));
      const drops = Array.from({ length: dropCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        len: Math.random() * 18 + 10,
        speed: Math.random() * 12 + 10,
        opacity: Math.random() * 0.25 + 0.08
      }));

      const drawRain = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.lineWidth = 1;
        for (let i = 0; i < drops.length; i++) {
          const d = drops[i];
          ctx.strokeStyle = `rgba(245, 197, 24, ${d.opacity})`;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 1, d.y + d.len);
          ctx.stroke();

          d.y += d.speed;
          d.x -= 0.5;

          if (d.y > canvas.height) {
            d.y = -d.len;
            d.x = Math.random() * canvas.width;
          }
        }

        animId = requestAnimationFrame(drawRain);
      };

      drawRain();
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Dynamic Canvas for Rain / Matrix / Stark Energy */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none" />

      {/* Gotham Night Atmosphere */}
      {theme === 'gotham-night' && (
        <>
          {/* Subtle Cinematic Batman Background Image Blended in Gotham Rain */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <img
              src="/images/batman/batman_bg_2.jpg"
              alt="Batman in Gotham Rain"
              className="w-full h-full object-cover object-center filter contrast-125 brightness-75 opacity-25 transition-opacity duration-700"
            />
            {/* Atmospheric dark gradient overlays to guarantee perfect text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/85 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-transparent to-[#080808]/90 pointer-events-none" />
            <div className="absolute inset-0 bg-[#080808]/30 pointer-events-none" />
          </div>

          <div className="absolute -top-32 right-[10%] sm:right-[20%] w-[500px] h-[500px] pointer-events-none opacity-45 z-[1]">
            <div className="w-full h-full rounded-full bg-gradient-radial from-[#F5C518]/20 via-[#F5C518]/5 to-transparent blur-[90px] animate-bat-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-[#F5C518]/30 bg-[#F5C518]/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_90px_rgba(245,197,24,0.35)]">
              <BatmanLogo size={100} className="text-[#F5C518]" glow />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-48 opacity-25 pointer-events-none overflow-hidden">
            <svg
              viewBox="0 0 1200 200"
              preserveAspectRatio="none"
              className="w-full h-full fill-[#050505]"
            >
              <rect x="0" y="80" width="60" height="120" />
              <rect x="70" y="40" width="80" height="160" />
              <polygon points="110,15 90,40 130,40" />
              <rect x="160" y="90" width="50" height="110" />
              <rect x="220" y="60" width="70" height="140" />
              <rect x="300" y="30" width="90" height="170" />
              <rect x="340" y="10" width="10" height="20" />
              <rect x="400" y="100" width="60" height="100" />
              <rect x="470" y="50" width="80" height="150" />
              <rect x="560" y="70" width="70" height="130" />
              <rect x="640" y="20" width="90" height="180" />
              <polygon points="685,0 670,20 700,20" />
              <rect x="740" y="80" width="60" height="120" />
              <rect x="810" y="40" width="75" height="160" />
              <rect x="895" y="90" width="55" height="110" />
              <rect x="960" y="60" width="80" height="140" />
              <rect x="1050" y="30" width="70" height="170" />
              <rect x="1130" y="70" width="70" height="130" />
            </svg>
          </div>
        </>
      )}

      {/* Iron Man Mark 85 Atmosphere with Subtle Red Ambient Lighting & Imagery */}
      {theme === 'iron-man' && (
        <>
          {/* Deep Black background with dark burgundy radial glow */}
          <div className="absolute inset-0 bg-[#08090D] pointer-events-none" />

          {/* Subtle Red & Gold Ambient Lighting behind key zones */}
          <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#E62429]/15 via-[#1A080B]/20 to-transparent blur-[130px] pointer-events-none" />
          <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-[#D6A84F]/10 via-[#1A080B]/25 to-transparent blur-[120px] pointer-events-none" />

          {/* Subtle Iron Man Background Imagery blended into the atmosphere */}
          <div className="absolute top-12 right-0 w-[420px] h-[480px] opacity-10 pointer-events-none overflow-hidden mix-blend-screen hidden lg:block">
            <img
              src="/images/ironman/ironman_flight.jpg"
              alt="Iron Man Flight"
              className="w-full h-full object-cover filter contrast-125 brightness-75"
            />
          </div>

          <div className="absolute bottom-20 left-0 w-[380px] h-[460px] opacity-10 pointer-events-none overflow-hidden mix-blend-screen hidden lg:block">
            <img
              src="/images/ironman/ironman_mark85.jpg"
              alt="Iron Man Mark 85 Armor"
              className="w-full h-full object-cover filter contrast-125 brightness-75"
            />
          </div>

          {/* Holographic blueprint tech grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(230,36,41,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

          {/* Circular Holographic HUD Dials */}
          <div className="absolute top-28 left-16 w-56 h-56 rounded-full border border-[#E62429]/15 border-dashed animate-spin-slow pointer-events-none" />
          <div className="absolute bottom-32 right-16 w-64 h-64 rounded-full border-2 border-[#00D9FF]/15 animate-spin-reverse-slow pointer-events-none" />
        </>
      )}

      {/* Pure Spider-Man Classic Royal Blue × Crimson Red Multiverse Atmosphere */}
      {theme === 'spider-verse' && (
        <>
          <div className="absolute inset-0 bg-[#071026] pointer-events-none" />

          {/* Three Spider-Men wide landing background */}
          <div className="absolute inset-0 opacity-[0.18] pointer-events-none overflow-hidden">
            <img
              src="/assets/marvel/backgrounds/three-spidermen-bg.jpg"
              alt=""
              className="w-full h-full object-cover object-center filter contrast-115 brightness-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#071026] via-[#071026]/55 to-[#071026]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071026]/85 via-transparent to-[#071026]/85" />
          </div>

          {/* Royal Blue & Crimson Red ambient lighting (distinct from Iron Man) */}
          <div className="absolute top-1/4 -left-24 w-[560px] h-[560px] rounded-full bg-gradient-radial from-[#2563EB]/25 via-[#1E3A8A]/15 to-transparent blur-[130px] pointer-events-none" />
          <div className="absolute bottom-1/4 -right-24 w-[520px] h-[520px] rounded-full bg-gradient-radial from-[#E11D48]/22 via-[#1E3A8A]/14 to-transparent blur-[130px] pointer-events-none" />

          {/* Corner Spider Webs */}
          <WebCorner position="top-left" className="absolute top-0 left-0 w-44 sm:w-64" color="#E2E8F0" opacity={0.22} />
          <WebCorner position="top-right" className="absolute top-0 right-0 w-44 sm:w-64" color="#3B82F6" opacity={0.22} />
          <WebCorner position="bottom-left" className="absolute bottom-0 left-0 w-40 sm:w-56" color="#E11D48" opacity={0.22} />
          <WebCorner position="bottom-right" className="absolute bottom-0 right-0 w-40 sm:w-56" color="#E2E8F0" opacity={0.18} />
        </>
      )}

      {/* Batcomputer / Matrix Atmosphere */}
      {theme === 'batcomputer' && (
        <div className="absolute inset-0 bg-[#020703] pointer-events-none">
          <div className="absolute inset-0 matrix-crt-overlay opacity-60 pointer-events-none" />
          <div className="absolute top-24 left-8 font-mono text-[10px] text-[#00FF66]/30 tracking-widest pointer-events-none">
            SYS://BATCOMPUTER_V9.4 // KERNEL: SECURE // CIPHER: AES-GCM
          </div>
        </div>
      )}

      {/* Gotham Day Atmosphere */}
      {theme === 'gotham-day' && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] pointer-events-none" />
      )}
    </div>
  );
};
