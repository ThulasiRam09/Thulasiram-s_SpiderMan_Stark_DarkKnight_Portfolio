import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { BatmanLogo } from './BatmanLogo';
import { SpiderEmblem } from './SpiderEmblem';
import { Zap } from 'lucide-react';

export const TopTickerBar: React.FC = () => {
  const { theme } = useTheme();
  const [currentDateStr, setCurrentDateStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const str = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).toUpperCase();
      setCurrentDateStr(str);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const isIronMan = theme === 'iron-man';
  const isSpider = theme === 'spider-verse';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

  const barStyle: React.CSSProperties = isSpider
    ? {
        background: 'linear-gradient(90deg, #071026 0%, #0D1B3D 45%, #1E3A8A 65%, #071026 100%)',
        borderBottom: '1px solid rgba(59, 130, 246, 0.5)',
        boxShadow: '0 2px 18px rgba(37, 99, 235, 0.25)',
      }
    : isIronMan
    ? {
        background: 'linear-gradient(90deg, #08090D 0%, #1A080B 40%, #2A090D 50%, #1A080B 60%, #08090D 100%)',
        borderBottom: '1px solid rgba(181, 18, 27, 0.5)',
        boxShadow: '0 2px 15px rgba(230, 36, 41, 0.25)',
      }
    : isMatrix
    ? {
        background: 'linear-gradient(90deg, #020703 0%, #051408 50%, #020703 100%)',
        borderBottom: '1px solid rgba(0, 255, 102, 0.35)',
        boxShadow: '0 2px 15px rgba(0, 255, 102, 0.15)',
      }
    : isLight
    ? {
        background: 'linear-gradient(90deg, #F8FAFC 0%, #F1F5F9 50%, #F8FAFC 100%)',
        borderBottom: '1px solid #E2E8F0',
        boxShadow: '0 1px 8px rgba(0,0,0,0.04)',
      }
    : {
        background: 'linear-gradient(90deg, #070707 0%, #141414 50%, #070707 100%)',
        borderBottom: '1px solid #292929',
        boxShadow: '0 2px 15px rgba(245, 197, 24, 0.1)',
      };

  const textColor = isIronMan 
    ? '#B8B8C2' 
    : isMatrix 
    ? '#4ADE80' 
    : isLight 
    ? '#475569' 
    : '#8E8E93';

  const accentColor = isSpider
    ? '#E32636'
    : isIronMan 
    ? '#E62429' 
    : isMatrix 
    ? '#00FF66' 
    : isLight 
    ? '#D97706' 
    : '#F5C518';

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[10000] h-7 flex items-center justify-between px-3 sm:px-6 overflow-hidden select-none text-[10px] font-mono tracking-widest uppercase transition-colors duration-300"
      style={barStyle}
    >
      {/* ── Left Side: Current Live Date ── */}
      <div className="flex items-center gap-2 flex-shrink-0 z-10" style={{ color: textColor }}>
        <span>{currentDateStr || 'FRIDAY, NOVEMBER 27, 2026'}</span>
      </div>

      {/* ── Center: Symbol that travels smoothly right and left ── */}
      <div className="flex-1 relative h-full flex items-center overflow-hidden mx-4 sm:mx-8">
        {/* Subtle center baseline track */}
        <div 
          className="w-full h-px opacity-20"
          style={{ background: accentColor }}
        />

        {/* Gliding Symbol oscillating left <-> right */}
        <motion.div
          className="absolute flex items-center gap-1.5 cursor-default pointer-events-none"
          animate={{ left: ['2%', '94%', '2%'] }}
          transition={{
            duration: 8,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        >
          {isSpider ? (
            <div className="flex items-center gap-1">
              <SpiderEmblem size={14} color="#E11D48" glow />
              <span className="text-[9px] font-bold tracking-wider hidden md:inline" style={{ color: '#60A5FA' }}>
                SPIDER-MAN
              </span>
            </div>
          ) : isIronMan ? (
            <div className="flex items-center gap-1">
              <Zap 
                className="w-3.5 h-3.5 fill-[#E62429] text-[#00D9FF]" 
                style={{ filter: 'drop-shadow(0 0 6px #00D9FF)' }} 
              />
              <span className="text-[9px] font-bold tracking-wider hidden md:inline" style={{ color: '#00D9FF' }}>
                MARK-85
              </span>
            </div>
          ) : isMatrix ? (
            <div className="flex items-center gap-1">
              <span 
                className="text-xs" 
                style={{ color: '#00FF66', filter: 'drop-shadow(0 0 6px #00FF66)' }}
              >
                ◈
              </span>
              <span className="text-[9px] font-bold tracking-wider hidden md:inline" style={{ color: '#00FF66' }}>
                SYSTEM_OK
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <BatmanLogo 
                size={14} 
                glow={!isLight} 
                color={accentColor} 
              />
              <span className="text-[9px] font-bold tracking-wider hidden md:inline" style={{ color: accentColor }}>
                GOTHAM_PATROL
              </span>
            </div>
          )}
        </motion.div>
      </div>

      {/* ── Right Side: Location ── */}
      <div className="flex items-center gap-2 flex-shrink-0 z-10" style={{ color: textColor }}>
        <span className="hidden sm:inline">TIRUPATI, ANDHRA PRADESH, INDIA</span>
        <span className="sm:hidden">TIRUPATI, INDIA</span>
      </div>
    </div>
  );
};
