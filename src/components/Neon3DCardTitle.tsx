import React from 'react';
import { Sparkles } from 'lucide-react';

interface Neon3DCardTitleProps {
  title: string;
  pack?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

interface NeonPalette {
  neonColor: string;
  glow: string;
  badgeBg: string;
  borderGlow: string;
  textGlow: string;
}

const NEON_PACK_PALETTES: Record<string, NeonPalette> = {
  rookie: {
    neonColor: '#00ff9d', // Neon Mint Green
    glow: 'rgba(0, 255, 157, 0.7)',
    badgeBg: 'rgba(0, 255, 157, 0.15)',
    borderGlow: 'rgba(0, 255, 157, 0.4)',
    textGlow: 'rgba(0, 255, 157, 0.85)'
  },
  pro: {
    neonColor: '#00e5ff', // Neon Electric Cyan
    glow: 'rgba(0, 229, 255, 0.7)',
    badgeBg: 'rgba(0, 229, 255, 0.15)',
    borderGlow: 'rgba(0, 229, 255, 0.4)',
    textGlow: 'rgba(0, 229, 255, 0.85)'
  },
  all_pro: {
    neonColor: '#ff2a85', // Neon Electric Pink
    glow: 'rgba(255, 42, 133, 0.7)',
    badgeBg: 'rgba(255, 42, 133, 0.15)',
    borderGlow: 'rgba(255, 42, 133, 0.4)',
    textGlow: 'rgba(255, 42, 133, 0.85)'
  },
  hall_of_famer: {
    neonColor: '#ffe600', // Neon Cyber Gold
    glow: 'rgba(255, 230, 0, 0.75)',
    badgeBg: 'rgba(255, 230, 0, 0.15)',
    borderGlow: 'rgba(255, 230, 0, 0.45)',
    textGlow: 'rgba(255, 230, 0, 0.9)'
  }
};

export function Neon3DCardTitle({
  title,
  pack = 'pro',
  size = 'md',
  className = ''
}: Neon3DCardTitleProps) {
  const normalizedPack = pack ? pack.toLowerCase().replace(/\s+/g, '_') : 'pro';
  const palette = NEON_PACK_PALETTES[normalizedPack] || NEON_PACK_PALETTES.pro;

  const sizeClasses = {
    sm: 'text-sm sm:text-base leading-snug',
    md: 'text-base sm:text-lg leading-snug line-clamp-3',
    lg: 'text-2xl sm:text-3xl md:text-5xl leading-tight'
  }[size];

  return (
    <div 
      className={`relative group/neon-title select-none ${className}`}
      style={{ perspective: '800px' }}
    >
      {/* 3D Dimensional Plaque Container */}
      <div 
        className="relative px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border border-white/20 bg-gradient-to-b from-[#140b27]/90 via-[#0a0515]/95 to-[#05020c]/98 backdrop-blur-md overflow-hidden transition-transform duration-300 group-hover/neon-title:scale-[1.01]"
        style={{
          boxShadow: `
            0 8px 20px -3px rgba(0, 0, 0, 0.9),
            0 0 16px -2px ${palette.borderGlow},
            inset 0 1px 1px rgba(255, 255, 255, 0.35),
            inset 0 -2px 4px rgba(0, 0, 0, 0.8)
          `,
          transform: 'translateZ(10px) rotateX(1.5deg)'
        }}
      >
        {/* Top 3D Neon Tube Edge Light */}
        <div 
          className="absolute top-0 left-0 right-0 h-[2.5px] pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${palette.neonColor} 20%, #ffffff 50%, ${palette.neonColor} 80%, transparent 100%)`,
            boxShadow: `0 0 12px ${palette.neonColor}, 0 1px 4px ${palette.neonColor}`
          }}
        />

        {/* Ambient Neon Back-Glow Behind Text */}
        <div 
          className="absolute inset-0 opacity-25 pointer-events-none blur-lg"
          style={{
            background: `radial-gradient(circle at 50% 40%, ${palette.neonColor} 0%, transparent 75%)`
          }}
        />

        {/* Diagonal Specular Sheen Stripe */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none" />

        {/* 3D Extruded Neon Title */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <h3 
            className={`font-display font-black text-white uppercase tracking-tight ${sizeClasses}`}
            style={{
              textShadow: `
                0 1px 0 #000000,
                0 2px 0 #050505,
                0 3px 0 #0a0a0a,
                0 4px 1px rgba(0, 0, 0, 0.95),
                0 5px 6px rgba(0, 0, 0, 0.9),
                0 0 8px ${palette.textGlow},
                0 0 18px ${palette.glow}
              `,
              transform: 'translateZ(6px)'
            }}
          >
            {title}
          </h3>

          {/* Micro 3D Neon Pop Accent Dot */}
          <div 
            className="hidden xs:flex items-center justify-center w-5 h-5 rounded-full shrink-0 border border-white/20 shadow-sm"
            style={{
              backgroundColor: palette.badgeBg,
              boxShadow: `0 0 8px ${palette.borderGlow}`
            }}
            title="3D Neon Trigger"
          >
            <Sparkles 
              className="w-3 h-3" 
              style={{ color: palette.neonColor, filter: `drop-shadow(0 0 4px ${palette.neonColor})` }} 
            />
          </div>
        </div>

        {/* Bottom 3D Bevel Lip */}
        <div 
          className="absolute bottom-0 left-2 right-2 h-[1px] opacity-60 pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent, ${palette.neonColor}60, transparent)`
          }}
        />
      </div>
    </div>
  );
}
