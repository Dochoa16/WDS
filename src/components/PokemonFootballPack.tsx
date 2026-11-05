import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles, Shield, Beer, PackageOpen } from 'lucide-react';
import { PackType } from '../types';

/**
 * 1. Rookie / Kickoff Pack: Modern Neon Outline American Football
 */
export function NeonGridironBallEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <filter id="neonGlowMint" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="blur1" />
          <feGaussianBlur stdDeviation="4" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="neonMintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="50%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      {/* Ambient Neon Atmosphere Ring */}
      <circle cx="32" cy="32" r="28" fill="#10b981" fillOpacity="0.08" />

      {/* Kinetic Neon Field Velocity Streaks */}
      <path d="M 8 20 C 14 16 22 14 30 14" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      <path d="M 34 50 C 42 50 50 48 56 44" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />

      {/* Main American Football Pointed Outer Shell (Neon Glow) */}
      <path
        d="M 13 49 C 9 33 29 11 51 13 C 55 29 35 51 13 49 Z"
        fill="#041f17"
        fillOpacity="0.85"
        stroke="#00ff9d"
        strokeWidth="2.2"
        strokeLinejoin="round"
        filter="url(#neonGlowMint)"
      />

      {/* Inner Precision Highlight Stroke */}
      <path
        d="M 15 47 C 12 34 30 14 49 15 C 52 28 34 48 15 47 Z"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.9"
      />

      {/* Top-Right Nose Double White Stripes */}
      <path d="M 38 14 C 43 19 47 25 49 32" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 42 16 C 46 20 49 25 51 30" stroke="#00ff9d" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

      {/* Bottom-Left Nose Double White Stripes */}
      <path d="M 15 32 C 17 39 21 45 26 50" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 13 34 C 15 39 18 44 22 48" stroke="#00ff9d" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

      {/* Center Longitudinal Lace Spine */}
      <line x1="23" y1="39" x2="39" y2="23" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

      {/* Cross-Lace Ties with Neon Caps */}
      <line x1="24" y1="34" x2="28" y2="38" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="27" y1="31" x2="31" y2="35" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="30" y1="28" x2="34" y2="32" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="33" y1="25" x2="37" y2="29" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="36" y1="22" x2="40" y2="26" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

      {/* Dynamic Specular High-Gloss Sheen */}
      <ellipse cx="27" cy="22" rx="7" ry="2.2" transform="rotate(-40 27 22)" fill="#ffffff" opacity="0.8" />
    </svg>
  );
}

/**
 * 2. Pro / Red Zone Pack: Modern Neon Outline Gridiron Helmet
 */
export function NeonGridironHelmetEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <filter id="neonGlowCyan" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="blur1" />
          <feGaussianBlur stdDeviation="4" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="neonCyanVisor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Ambient Neon Atmosphere Ring */}
      <circle cx="32" cy="32" r="28" fill="#0284c7" fillOpacity="0.08" />

      {/* Main Helmet Dome Shell Outline (Neon Glow) */}
      <path
        d="M 12 36 C 10 21 21 10 37 10 C 47 10 54 17 54 27 C 54 31 51 36 47 38 L 47 43 C 45 46 39 48 35 48 C 29 48 24 45 22 41 L 18 41 C 14 41 12 39 12 36 Z"
        fill="#041226"
        fillOpacity="0.9"
        stroke="#00e5ff"
        strokeWidth="2.2"
        strokeLinejoin="round"
        filter="url(#neonGlowCyan)"
      />

      {/* Inner Crisp Precision White Contour */}
      <path
        d="M 14 35 C 12 22 22 12 37 12 C 45 12 52 18 52 26 C 52 29 49 33 46 35"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Aerodynamic High-Tech Tinted Visor Shield */}
      <path
        d="M 33 19 C 39 19 46 21 49 26 C 50 30 48 35 44 38 C 39 39 35 37 32 32 Z"
        fill="url(#neonCyanVisor)"
        stroke="#38bdf8"
        strokeWidth="1.5"
      />
      {/* Visor Specular Reflection Sweep */}
      <path d="M 36 22 C 41 23 44 26 46 30" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />

      {/* Modern Gridiron 4-Bar Facemask (Electric Cyan Glow) */}
      {/* Top Bar */}
      <path d="M 35 32 L 53 32 C 55 32 56 34 55 36 L 53 43 C 51 46 47 48 42 48 L 33 48" stroke="#00f0ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Middle Bar */}
      <line x1="38" y1="36" x2="52" y2="36" stroke="#00f0ff" strokeWidth="2" strokeLinecap="round" />
      {/* Bottom Bar */}
      <line x1="37" y1="41" x2="50" y2="41" stroke="#00f0ff" strokeWidth="2" strokeLinecap="round" />
      {/* Vertical Support Strut */}
      <line x1="45" y1="32" x2="44" y2="48" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="40" y1="32" x2="39" y2="48" stroke="#00f0ff" strokeWidth="1.4" strokeLinecap="round" />

      {/* Ear Hole Ring & Rivet */}
      <circle cx="27" cy="35" r="4" stroke="#00e5ff" strokeWidth="1.8" fill="#020617" />
      <circle cx="27" cy="35" r="1.5" fill="#ffffff" />
      {/* Jaw Pad Rivet */}
      <circle cx="20" cy="39" r="1.5" fill="#38bdf8" />

      {/* Chin Strap Snaps */}
      <path d="M 27 39 C 27 45 32 49 37 50" stroke="#ffffff" strokeWidth="1.4" strokeDasharray="2 2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 3. Hall of Famer / Super Bowl Pack: Modern Neon Lombardi Trophy
 */
export function NeonLombardiTrophyEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <filter id="neonGlowGold" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="blur1" />
          <feGaussianBlur stdDeviation="4" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="neonGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Ambient Neon Atmosphere Ring */}
      <circle cx="32" cy="32" r="28" fill="#f59e0b" fillOpacity="0.08" />

      {/* Radiating Championship Sparkles / Cross Stars */}
      <path d="M 32 3 L 33 6 L 36 6 L 34 8 L 35 11 L 32 9 L 29 11 L 30 8 L 28 6 L 31 6 Z" fill="#fef08a" filter="url(#neonGlowGold)" />
      <path d="M 12 18 Q 14 18 14 20 Q 14 18 16 18 Q 14 18 14 16 Q 14 18 12 18 Z" fill="#ffe600" />
      <path d="M 52 18 Q 50 18 50 20 Q 50 18 48 18 Q 50 18 50 16 Q 50 18 52 18 Z" fill="#ffe600" />

      {/* Trophy Triangular Concave Spire Pillar Stand */}
      <path
        d="M 28 29 Q 29 42 22 55 L 42 55 Q 35 42 36 29 Z"
        fill="#1a1103"
        stroke="#ffe600"
        strokeWidth="2.2"
        strokeLinejoin="round"
        filter="url(#neonGlowGold)"
      />

      {/* Central Spire Ridge Line */}
      <line x1="32" y1="29" x2="32" y2="55" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />

      {/* Heavy Beveled Trophy Base Pedestal */}
      <path
        d="M 18 55 L 46 55 L 49 59 L 15 59 Z"
        fill="#291a04"
        stroke="#fef08a"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* The Vince Lombardi Regulation Football at Top Tilt (Neon Gold) */}
      <path
        d="M 20 28 C 17 19 32 7 46 11 C 49 19 37 31 20 28 Z"
        fill="#1a1103"
        stroke="#ffe600"
        strokeWidth="2.2"
        strokeLinejoin="round"
        filter="url(#neonGlowGold)"
      />

      {/* Crisp White Inner Highlight Contour on Football */}
      <path
        d="M 22 26 C 20 19 33 9 44 12 C 46 17 38 27 22 26 Z"
        stroke="#ffffff"
        strokeWidth="1.1"
        strokeLinejoin="round"
        opacity="0.9"
      />

      {/* Football Tip Stripes */}
      <path d="M 37 11 C 40 14 43 17 44 21" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 21 21 C 24 24 26 26 29 27" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />

      {/* Football Center Laces */}
      <line x1="27" y1="21" x2="37" y2="15" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="28" y1="18" x2="31" y2="20" stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="31" y1="16" x2="34" y2="18" stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="34" y1="14" x2="37" y2="16" stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round" />

      {/* Championship Star Accent on Spire Base */}
      <polygon
        points="32,44 33,47 36,47 34,49 35,52 32,50 29,52 30,49 28,47 31,47"
        fill="#ffffff"
      />
    </svg>
  );
}

interface PokemonFootballPackProps {
  packType: PackType;
  name: string;
  color: string;
  accent: string;
  sips: string;
  desc?: string;
  onClick: () => void;
}

export const PokemonFootballPack: React.FC<PokemonFootballPackProps> = ({
  packType,
  name,
  color,
  accent,
  sips,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for smooth 3D physics tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs with tactile damping
  const mouseXSpring = useSpring(x, { stiffness: 280, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 280, damping: 20 });

  // Tilt transformation: maximum ~14 degrees of tilt
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['14deg', '-14deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-14deg', '14deg']);

  // Dynamic holographic glare reflection coordinates
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Normalized coordinates from -0.5 to 0.5
    const xPct = Math.max(-0.5, Math.min(0.5, mouseX / width - 0.5));
    const yPct = Math.max(-0.5, Math.min(0.5, mouseY / height - 0.5));
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  // Tier-specific metadata and visual accents
  const tierConfig = {
    rookie: {
      badge: 'PRESEASON BOOSTER',
      edition: '1ST EDITION',
      series: 'SERIES 01 // KICKOFF',
      stars: '★★★☆☆',
      foilTone: 'from-emerald-400 via-teal-300 to-cyan-400',
      shadowColor: 'rgba(0, 255, 157, 0.45)',
      icon: <NeonGridironBallEmblem className="w-11 h-11 drop-shadow-[0_0_12px_rgba(0,255,157,0.7)]" />,
      foilBorder: 'border-emerald-300/40',
      glow: 'shadow-[0_0_35px_rgba(0,255,157,0.35)]',
    },
    pro: {
      badge: 'RED ZONE BOOSTER',
      edition: 'ELITE EDITION',
      series: 'SERIES 02 // PLAYOFFS',
      stars: '★★★★☆',
      foilTone: 'from-blue-400 via-cyan-300 to-indigo-400',
      shadowColor: 'rgba(0, 229, 255, 0.45)',
      icon: <NeonGridironHelmetEmblem className="w-11 h-11 drop-shadow-[0_0_12px_rgba(0,229,255,0.7)]" />,
      foilBorder: 'border-cyan-300/40',
      glow: 'shadow-[0_0_35px_rgba(0,229,255,0.35)]',
    },
    hall_of_famer: {
      badge: 'SUPER BOWL BOOSTER',
      edition: 'SECRET RARE',
      series: 'SERIES 03 // CHAMPIONS',
      stars: '★★★★★',
      foilTone: 'from-yellow-300 via-amber-200 to-amber-500',
      shadowColor: 'rgba(255, 230, 0, 0.5)',
      icon: <NeonLombardiTrophyEmblem className="w-11 h-11 drop-shadow-[0_0_14px_rgba(255,230,0,0.75)]" />,
      foilBorder: 'border-yellow-200/50',
      glow: 'shadow-[0_0_40px_rgba(255,230,0,0.45)]',
    },
  }[packType] || {
    badge: 'BOOSTER PACK',
    edition: '1ST EDITION',
    series: 'SERIES 01',
    stars: '★★★★☆',
    foilTone: 'from-emerald-400 via-teal-300 to-cyan-400',
    shadowColor: 'rgba(0, 255, 157, 0.45)',
    icon: <NeonGridironBallEmblem className="w-11 h-11" />,
    foilBorder: 'border-white/30',
    glow: 'shadow-2xl',
  };

  return (
    <div 
      className="relative flex items-center justify-center select-none"
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        animate={{
          scale: isHovered ? 1.04 : 1,
        }}
        transition={{
          scale: { type: 'spring', stiffness: 350, damping: 25 },
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`w-72 h-[26rem] rounded-2xl cursor-pointer relative flex flex-col justify-between overflow-hidden border-2 ${tierConfig.foilBorder} bg-zinc-950 transition-shadow duration-300 ${tierConfig.glow}`}
      >
        {/* Dynamic ambient back-glow behind the pack */}
        <motion.div 
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-40 blur-xl"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, ${tierConfig.shadowColor}, transparent 70%)`
          }}
        />

        {/* ============================================================== */}
        {/* PACK BODY - FOIL ARTWORK & FOOTBALL THEMED BRANDING            */}
        {/* ============================================================== */}
        <div className={`relative flex-1 w-full bg-gradient-to-br ${color} p-5 flex flex-col justify-between overflow-hidden`}>
          {/* Subtle American Football Gridiron Yardline & Hashmark Texture */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
              `,
              backgroundSize: '36px 36px'
            }}
          />

          {/* Dynamic Prismatic Hologram Reflection Sheen */}
          <motion.div
            className="absolute inset-0 pointer-events-none mix-blend-color-dodge transition-opacity duration-300"
            style={{
              opacity: isHovered ? 0.75 : 0.35,
              background: `linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.4) 40%, rgba(255,182,255,0.5) 48%, rgba(135,206,250,0.6) 55%, transparent 75%)`,
              transform: `translate3d(0, 0, 1px)`,
            }}
          />

          {/* Radial Sheen tracking cursor */}
          <motion.div
            className="absolute -inset-full pointer-events-none mix-blend-overlay opacity-60"
            style={{
              background: `radial-gradient(circle 180px at ${glareX} ${glareY}, rgba(255,255,255,0.9), transparent 80%)`,
            }}
          />

          {/* Pack Top Arch: Series Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-sm">
              <Shield className="w-3 h-3 text-amber-300 fill-amber-400/30" />
              <span className="text-[9px] font-black uppercase tracking-wider text-white">
                {tierConfig.badge}
              </span>
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/90 text-zinc-950 font-black text-[8px] tracking-wider shadow-md">
              <Sparkles className="w-2.5 h-2.5" />
              <span>{tierConfig.edition}</span>
            </div>
          </div>

          {/* Centerpiece: Collectible Football Shield & Title */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center space-y-3 py-2">
            {/* Holographic Crest / Medallion */}
            <div className="relative flex items-center justify-center">
              {/* Spinning / glowing back-aura */}
              <div className="absolute w-20 h-20 rounded-full bg-white/20 blur-md animate-pulse" />
              
              {/* Outer Metallic Bezel */}
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-white/30 via-white/80 to-white/10 p-0.5 shadow-xl rotate-45 flex items-center justify-center border border-white/50 backdrop-blur-sm">
                {/* Inner Crest Core */}
                <div className="w-full h-full rounded-[14px] bg-zinc-950/70 flex items-center justify-center -rotate-45">
                  {tierConfig.icon}
                </div>
              </div>

              {/* Star Tier Stamp */}
              <div className="absolute -bottom-2 bg-zinc-950/90 border border-white/30 px-2 py-0.5 rounded-full text-[9px] text-amber-300 font-black tracking-widest shadow-md">
                {tierConfig.stars}
              </div>
            </div>

            {/* Pack Title */}
            <div className="pt-2">
              <h3 className="text-2xl font-display font-black uppercase italic tracking-tighter text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] leading-tight">
                {name}
              </h3>
              <p className={`text-[10px] font-bold uppercase tracking-[0.25em] ${accent} drop-shadow`}>
                {tierConfig.series}
              </p>
            </div>

            {/* Sips / Intensity Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/60 backdrop-blur-md border border-white/25 shadow-lg">
              <Beer className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">
                INTENSITY: <span className="text-amber-300 font-extrabold">{sips}</span>
              </span>
            </div>
          </div>

          {/* Interactive "Rip to Open" Callout */}
          <div className="relative z-10 flex flex-col items-center justify-center pt-2">
            <div className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/25 transition-colors shadow-inner">
              <PackageOpen className="w-4 h-4 text-white animate-pulse" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-white">
                CLICK TO RIP PACK
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
