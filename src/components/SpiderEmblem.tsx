import React from 'react';

interface SpiderEmblemProps {
  size?: number;
  className?: string;
  color?: string;
  glow?: boolean;
}

export const SpiderEmblem: React.FC<SpiderEmblemProps> = ({
  size = 24,
  className = '',
  color = 'currentColor',
  glow = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill={color}
    className={className}
    style={glow ? { filter: `drop-shadow(0 0 12px ${color === 'currentColor' ? '#E32636' : color})` } : undefined}
    aria-hidden="true"
  >
    {/* Core body */}
    <ellipse cx="50" cy="39" rx="6.5" ry="9" />
    <path d="M50 47 C42 48 39 58 43 72 C46 80 50 86 50 86 C50 86 54 80 57 72 C61 58 58 48 50 47 Z" />
    {/* Upper-left legs */}
    <path d="M44 37 L30 22 L24 9 L29 25 L41 40 Z" />
    <path d="M43 42 L24 31 L14 19 L22 35 L40 46 Z" />
    {/* Lower-left legs */}
    <path d="M42 49 L21 50 L10 66 L24 54 L41 53 Z" />
    <path d="M43 56 L26 67 L20 89 L31 69 L44 60 Z" />
    {/* Upper-right legs */}
    <path d="M56 37 L70 22 L76 9 L71 25 L59 40 Z" />
    <path d="M57 42 L76 31 L86 19 L78 35 L60 46 Z" />
    {/* Lower-right legs */}
    <path d="M58 49 L79 50 L90 66 L76 54 L59 53 Z" />
    <path d="M57 56 L74 67 L80 89 L69 69 L56 60 Z" />
  </svg>
);

interface WebCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  color?: string;
  opacity?: number;
}

export const WebCorner: React.FC<WebCornerProps> = ({
  position,
  className = '',
  color = '#BFC7D5',
  opacity = 0.22,
}) => {
  const transformMap = {
    'top-left': 'rotate(0)',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: transformMap[position], opacity }}
      aria-hidden="true"
    >
      {/* Radial strands */}
      <line x1="0" y1="0" x2="215" y2="18" stroke={color} strokeWidth="1" />
      <line x1="0" y1="0" x2="195" y2="75" stroke={color} strokeWidth="1" />
      <line x1="0" y1="0" x2="155" y2="145" stroke={color} strokeWidth="1" />
      <line x1="0" y1="0" x2="90" y2="195" stroke={color} strokeWidth="1" />
      <line x1="0" y1="0" x2="22" y2="215" stroke={color} strokeWidth="1" />
      {/* Concentric web arcs */}
      <path d="M45 4 Q38 14 40 16 Q32 24 30 30 Q20 34 17 40 Q8 42 4 45" stroke={color} strokeWidth="0.9" />
      <path d="M90 8 Q76 26 80 31 Q64 49 60 60 Q44 68 35 78 Q18 82 8 90" stroke={color} strokeWidth="0.9" />
      <path d="M138 12 Q118 39 122 47 Q99 76 92 92 Q68 106 54 120 Q28 126 12 136" stroke={color} strokeWidth="0.9" />
      <path d="M188 16 Q162 52 167 64 Q134 103 125 125 Q93 145 73 163 Q38 172 17 186" stroke={color} strokeWidth="0.85" />
    </svg>
  );
};
