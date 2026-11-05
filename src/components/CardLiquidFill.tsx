import React from 'react';
import { motion } from 'motion/react';

interface CardLiquidFillProps {
  sips: number;
  pack?: string;
  className?: string;
}

interface LiquidPalette {
  gradient: string;
  waveColor: string;
  waveOpacity: number;
  glow: string;
  bubbleColor: string;
  meniscusColor: string;
}

const LIQUID_PALETTES: Record<string, LiquidPalette> = {
  rookie: {
    gradient: 'from-emerald-950/85 via-emerald-600/35 to-emerald-400/25',
    waveColor: '#10b981',
    waveOpacity: 0.5,
    glow: 'rgba(52, 211, 153, 0.7)',
    bubbleColor: '#34d399',
    meniscusColor: '#00ff9d'
  },
  pro: {
    gradient: 'from-blue-950/85 via-cyan-600/35 to-cyan-400/25',
    waveColor: '#00e5ff',
    waveOpacity: 0.5,
    glow: 'rgba(0, 229, 255, 0.7)',
    bubbleColor: '#38bdf8',
    meniscusColor: '#00f0ff'
  },
  all_pro: {
    gradient: 'from-purple-950/85 via-pink-600/35 to-rose-400/25',
    waveColor: '#f43f5e',
    waveOpacity: 0.5,
    glow: 'rgba(244, 63, 94, 0.7)',
    bubbleColor: '#fb7185',
    meniscusColor: '#ff2a85'
  },
  hall_of_famer: {
    gradient: 'from-amber-950/85 via-amber-600/40 to-yellow-400/30',
    waveColor: '#fbbf24',
    waveOpacity: 0.55,
    glow: 'rgba(251, 191, 36, 0.75)',
    bubbleColor: '#fde047',
    meniscusColor: '#ffe600'
  }
};

export function CardLiquidFill({
  sips,
  pack = 'pro',
  className = ''
}: CardLiquidFillProps) {
  const normalizedPack = pack ? pack.toLowerCase().replace(/\s+/g, '_') : 'pro';
  const palette = LIQUID_PALETTES[normalizedPack] || LIQUID_PALETTES.pro;

  // Calculate liquid fill percentage from sips:
  // 0 sips -> 0%
  // 1 sip  -> 16%
  // 2 sips -> 28%
  // 3 sips -> 40%
  // 4 sips -> 52%
  // 5 sips -> 64%
  // 6 sips -> 76%
  // 7 sips -> 88%
  // 8+ sips -> 100% full
  const fillPercent = Math.min(100, sips === 0 ? 0 : Math.min(100, 8 + sips * 11.5));

  if (fillPercent === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ 
        height: `${fillPercent}%`,
        opacity: 1 
      }}
      transition={{
        type: 'spring',
        damping: 24,
        stiffness: 110,
        mass: 0.9
      }}
      className={`absolute inset-x-0 bottom-0 pointer-events-none z-[2] overflow-hidden select-none ${className}`}
    >
      {/* Liquid Column Body with Pack-Themed Fluid Gradient */}
      <div 
        className={`w-full h-full bg-gradient-to-t ${palette.gradient} backdrop-blur-[1px] relative`}
      >
        {/* Animated Primary Wave Surface at Top Edge */}
        <div className="absolute -top-3.5 left-0 right-0 h-6 overflow-hidden pointer-events-none">
          <motion.svg
            viewBox="0 0 600 24"
            fill="none"
            preserveAspectRatio="none"
            className="absolute top-0 h-full w-[200%]"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'linear'
            }}
          >
            <path
              d="M 0 12 C 75 4, 150 20, 225 12 C 300 4, 375 20, 450 12 C 525 4, 600 20, 675 12 L 675 24 L 0 24 Z"
              fill={palette.waveColor}
              fillOpacity={palette.waveOpacity}
            />
          </motion.svg>
        </div>

        {/* Animated Secondary Counter-Wave for Sloshing Fluid Depth */}
        <div className="absolute -top-3 left-0 right-0 h-6 overflow-hidden pointer-events-none opacity-70">
          <motion.svg
            viewBox="0 0 600 24"
            fill="none"
            preserveAspectRatio="none"
            className="absolute top-0 h-full w-[200%]"
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: 'linear'
            }}
          >
            <path
              d="M 0 14 C 75 22, 150 6, 225 14 C 300 22, 375 6, 450 14 C 525 22, 600 6, 675 14 L 675 24 L 0 24 Z"
              fill={palette.waveColor}
              fillOpacity={0.35}
            />
          </motion.svg>
        </div>

        {/* Glowing Neon Meniscus Beam along top of liquid */}
        <div 
          className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${palette.meniscusColor} 30%, #ffffff 50%, ${palette.meniscusColor} 70%, transparent 100%)`,
            boxShadow: `0 0 14px ${palette.glow}, 0 0 6px ${palette.meniscusColor}`
          }}
        />

        {/* Micro Effervescence / Rising Carbonation Bubbles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { left: '18%', size: 3.5, delay: 0.2, duration: 2.8 },
            { left: '42%', size: 2.5, delay: 0.9, duration: 3.2 },
            { left: '68%', size: 4, delay: 1.4, duration: 2.5 },
            { left: '84%', size: 3, delay: 0.5, duration: 3.0 }
          ].map((b, i) => (
            <motion.div
              key={i}
              initial={{ y: 80, opacity: 0 }}
              animate={{ 
                y: [-10, -180],
                opacity: [0, 0.7, 0.85, 0]
              }}
              transition={{
                duration: b.duration,
                delay: b.delay,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{
                left: b.left,
                width: b.size,
                height: b.size,
                backgroundColor: palette.bubbleColor,
                boxShadow: `0 0 6px ${palette.glow}`
              }}
              className="absolute bottom-1 rounded-full pointer-events-none"
            />
          ))}
        </div>

        {/* Subtle Specular Sheen across liquid surface */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none" />
      </div>
    </motion.div>
  );
}
