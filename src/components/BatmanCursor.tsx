import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { Zap, Crosshair, Shield } from 'lucide-react';

type IronManCursorMode = 'reactor' | 'hud' | 'repulsor';

export const BatmanCursor: React.FC = () => {
  const { theme } = useTheme();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ironManMode, setIronManMode] = useState<IronManCursorMode>('reactor');
  const [showModeTooltip, setShowModeTooltip] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = target.closest('a, button, input, textarea, select, [role="button"]');
        setIsHovering(!!isClickable);
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';
  const accentColor = isMatrix ? '#00FF66' : isIronMan || isSpider ? '#E32636' : isLight ? '#D4A900' : '#F5C518';

  const cycleCursorMode = () => {
    setIronManMode((prev) => {
      const modes: IronManCursorMode[] = ['reactor', 'hud', 'repulsor'];
      const idx = modes.indexOf(prev);
      return modes[(idx + 1) % modes.length];
    });
    setShowModeTooltip(true);
    setTimeout(() => setShowModeTooltip(false), 2000);
  };

  const cursorModeConfig: Record<IronManCursorMode, { 
    label: string; 
    shortLabel: string;
    icon: React.ReactNode; 
    glow: string; 
    borderColor: string;
  }> = {
    reactor: {
      label: 'ARC REACTOR CORE',
      shortLabel: 'ARC CORE',
      icon: <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF] animate-pulse" />,
      glow: 'drop-shadow(0 0 5px rgba(0,217,255,0.9)) drop-shadow(0 0 10px rgba(230,36,41,0.5))',
      borderColor: '#00D9FF',
    },
    hud: {
      label: 'STARK HUD TARGETING',
      shortLabel: 'HUD AIM',
      icon: <Crosshair className="w-3.5 h-3.5 text-[#00D9FF]" />,
      glow: 'drop-shadow(0 0 6px rgba(0,217,255,1)) drop-shadow(0 0 14px rgba(0,140,255,0.6))',
      borderColor: '#00D9FF',
    },
    repulsor: {
      label: 'MARK 85 REPULSOR',
      shortLabel: 'REPULSOR',
      icon: <Zap className="w-3.5 h-3.5 text-[#E62429] fill-[#E62429]" />,
      glow: 'drop-shadow(0 0 6px rgba(230,36,41,0.95)) drop-shadow(0 0 12px rgba(214,168,79,0.7))',
      borderColor: '#E62429',
    },
  };

  const currentMode = cursorModeConfig[ironManMode];

  return (
    <>
      {/* ── Floating Cursor Overlay (Desktop Only) ── */}
      {isVisible && (
        <div
          className="fixed pointer-events-none z-[10060] transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 hidden md:block"
          style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
        >
          {isIronMan ? (
            <div
              className={`relative flex items-center justify-center transition-all duration-150 ${
                isHovering ? 'scale-115' : 'scale-100'
              }`}
            >
              {/* Outer Subtle Arc Pulse Ring */}
              <div
                className="absolute rounded-full animate-pulse pointer-events-none"
                style={{
                  width: ironManMode === 'hud' ? '32px' : '26px',
                  height: ironManMode === 'hud' ? '32px' : '26px',
                  background: `radial-gradient(circle, ${currentMode.borderColor}35 0%, transparent 70%)`,
                }}
              />

              {/* Reduced, Crisp Circular Arc Reactor Icon (24px default, 28px hover) */}
              {!imgError ? (
                <img
                  src="/images/ironman/ironman_cursor_clean.png"
                  alt="Iron Man Cursor"
                  onError={() => setImgError(true)}
                  className="w-6 h-6 object-contain pointer-events-none rounded-full"
                  style={{
                    filter: currentMode.glow,
                    transition: 'filter 0.25s ease',
                  }}
                />
              ) : (
                <svg viewBox="0 0 32 32" className="w-6 h-6 pointer-events-none" style={{ filter: currentMode.glow }}>
                  <circle cx="16" cy="16" r="13" fill="#08090D" stroke={currentMode.borderColor} strokeWidth="2" />
                  <circle cx="16" cy="16" r="8" fill="none" stroke="#00D9FF" strokeWidth="1.5" strokeDasharray="3 2" />
                  <circle cx="16" cy="16" r="4" fill="#FFFFFF" />
                </svg>
              )}

              {/* Mode-Specific HUD Ring */}
              {ironManMode === 'hud' && (
                <div
                  className="absolute rounded-full border border-dashed animate-spin-slow pointer-events-none"
                  style={{
                    width: '30px',
                    height: '30px',
                    borderColor: '#00D9FF',
                    opacity: isHovering ? 0.9 : 0.6,
                  }}
                />
              )}

              {/* Mode-Specific Repulsor Flare on Hover */}
              {ironManMode === 'repulsor' && isHovering && (
                <div
                  className="absolute rounded-full border border-[#E62429] animate-ping pointer-events-none"
                  style={{ width: '28px', height: '28px', opacity: 0.7 }}
                />
              )}
            </div>
          ) : (
            /* Batman / Batcomputer Reticle Crosshair */
            <div
              className={`relative flex items-center justify-center transition-all duration-200 ${
                isHovering ? 'scale-125 rotate-45' : 'scale-100 rotate-0'
              }`}
            >
              <div
                className="w-7 h-7 rounded-full border border-dashed opacity-60 animate-spin-slow pointer-events-none"
                style={{ borderColor: accentColor }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {isSpider ? (
                  <SpiderEmblem size={14} glow={false} color="#E32636" />
                ) : (
                  <BatmanLogo size={13} glow={false} color={accentColor} />
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Floating Iron Man Cursor Customizer Button (Bottom-Left) ── */}
      {isIronMan && (
        <div className="fixed bottom-6 left-5 z-[9998] hidden md:flex flex-col items-center gap-1.5 select-none">
          {/* Tooltip feedback when clicked */}
          {showModeTooltip && (
            <div
              className="text-[10px] font-mono px-2.5 py-1 rounded-lg whitespace-nowrap animate-fade-in shadow-xl"
              style={{
                background: 'rgba(8, 9, 13, 0.95)',
                border: `1px solid ${currentMode.borderColor}`,
                color: '#00D9FF',
                letterSpacing: '0.08em',
              }}
            >
              MODE: {currentMode.label}
            </div>
          )}

          {/* Dedicated Floating Button to Toggle Cursor Mode */}
          <button
            onClick={cycleCursorMode}
            title={`Iron Man Cursor: ${currentMode.label} (Click to switch)`}
            className="group relative w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #1A080B 0%, #08090D 100%)',
              border: `1.5px solid ${currentMode.borderColor}`,
              boxShadow: `0 0 15px ${currentMode.borderColor}40, inset 0 0 10px rgba(0,0,0,0.6)`,
            }}
          >
            {/* Center Icon */}
            <div className="flex items-center justify-center text-white">
              {currentMode.icon}
            </div>

            {/* Hover Tooltip */}
            <div
              className="absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap text-[10px] font-mono px-2.5 py-1 rounded-lg shadow-2xl"
              style={{
                background: 'rgba(8, 9, 13, 0.95)',
                border: '1px solid #B5121B',
                color: '#D6A84F',
              }}
            >
              Switch Cursor ({currentMode.shortLabel})
            </div>
          </button>

          {/* 3 mini status dots */}
          <div className="flex gap-1">
            {(['reactor', 'hud', 'repulsor'] as IronManCursorMode[]).map((m) => (
              <div
                key={m}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{
                  background: ironManMode === m ? currentMode.borderColor : '#333339',
                  boxShadow: ironManMode === m ? `0 0 5px ${currentMode.borderColor}` : 'none',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};
