import React from 'react';
import { motion } from 'motion/react';

interface DynamicFootballFieldBackgroundProps {
  className?: string;
}

export const DynamicFootballFieldBackground: React.FC<DynamicFootballFieldBackgroundProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* 1. Atmospheric Stadium Night Floodlights (Soft Ambient Cones) */}
      <motion.div
        animate={{
          opacity: [0.07, 0.14, 0.07],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-400/25 blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{
          opacity: [0.06, 0.13, 0.06],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-amber-400/20 blur-[110px] pointer-events-none"
      />

      {/* 2. Gridiron Yardlines & Hashmark Pattern Layer */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.11] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          {/* 10-Yard Striping & Hashmark Pattern */}
          <pattern id="gridironYardlines" width="100%" height="120" patternUnits="userSpaceOnUse">
            {/* Major Yard Line */}
            <line x1="0" y1="0" x2="100%" y2="0" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.9" />
            
            {/* Mid 5-yard line (dashed subtle) */}
            <line x1="0" y1="60" x2="100%" y2="60" stroke="#ffffff" strokeWidth="1" strokeDasharray="6 8" strokeOpacity="0.65" />

            {/* Left Hash Marks */}
            <line x1="16%" y1="24" x2="16%" y2="36" stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.85" />
            <line x1="16%" y1="84" x2="16%" y2="96" stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.85" />

            {/* Right Hash Marks */}
            <line x1="84%" y1="24" x2="84%" y2="36" stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.85" />
            <line x1="84%" y1="84" x2="84%" y2="96" stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.85" />

            {/* Inbounds Center College/Pro Hash Marks */}
            <line x1="38%" y1="30" x2="38%" y2="40" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.8" />
            <line x1="62%" y1="30" x2="62%" y2="40" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.8" />
            <line x1="38%" y1="90" x2="38%" y2="100" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.8" />
            <line x1="62%" y1="90" x2="62%" y2="100" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.8" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#gridironYardlines)" />
      </svg>

      {/* 3. Subtle Chalk Field Yard Numbers along left and right sidelines */}
      <div className="absolute inset-y-0 left-2 sm:left-4 flex flex-col justify-around py-16 opacity-[0.10] pointer-events-none font-mono font-black text-xs sm:text-sm tracking-widest text-white -rotate-90 origin-left">
        <span>10</span>
        <span>20</span>
        <span>30</span>
        <span>40</span>
        <span className="text-amber-300">50</span>
        <span>40</span>
        <span>30</span>
        <span>20</span>
        <span>10</span>
      </div>
      <div className="absolute inset-y-0 right-2 sm:right-4 flex flex-col justify-around py-16 opacity-[0.10] pointer-events-none font-mono font-black text-xs sm:text-sm tracking-widest text-white rotate-90 origin-right">
        <span>10</span>
        <span>20</span>
        <span>30</span>
        <span>40</span>
        <span className="text-amber-300">50</span>
        <span>40</span>
        <span>30</span>
        <span>20</span>
        <span>10</span>
      </div>

      {/* 4. Dynamic Chalk Play Diagrams (Floating Routes and X's & O's) */}
      {/* Route A: Deep Post Route with Arrow (Neon Mint) */}
      <motion.svg
        viewBox="0 0 240 200"
        className="absolute top-12 left-4 sm:left-12 w-48 sm:w-64 h-40 sm:h-52 opacity-[0.13] pointer-events-none"
        animate={{
          y: [0, -6, 0],
          x: [0, 4, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <marker id="chalkArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#34d399" />
          </marker>
        </defs>
        {/* Passer Dropback */}
        <circle cx="40" cy="170" r="4" fill="none" stroke="#34d399" strokeWidth="1.6" />
        <line x1="40" y1="170" x2="40" y2="150" stroke="#34d399" strokeWidth="1.6" strokeDasharray="3 3" />
        {/* Receiver Out & Up Route */}
        <path
          d="M 70 170 L 70 110 Q 70 80 110 75 L 180 35"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          markerEnd="url(#chalkArrow)"
        />
        {/* Pass Vector Arc */}
        <path
          d="M 40 150 Q 80 80 170 40"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.2"
          strokeDasharray="2 3"
          opacity="0.8"
        />
        {/* Defensive X's */}
        <g stroke="#ffffff" strokeWidth="1.4" opacity="0.75">
          <line x1="65" y1="130" x2="75" y2="140" />
          <line x1="75" y1="130" x2="65" y2="140" />
          <line x1="120" y1="65" x2="130" y2="75" />
          <line x1="130" y1="65" x2="120" y2="75" />
        </g>
      </motion.svg>

      {/* Route B: Red Zone Option Slant Route (Right Side) */}
      <motion.svg
        viewBox="0 0 240 200"
        className="absolute bottom-20 right-4 sm:right-12 w-48 sm:w-60 h-40 sm:h-48 opacity-[0.12] pointer-events-none"
        animate={{
          y: [0, 8, 0],
          x: [0, -5, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      >
        <defs>
          <marker id="chalkArrowGold" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#fbbf24" />
          </marker>
        </defs>
        {/* Receiver Inside Slant */}
        <circle cx="190" cy="160" r="3.5" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
        <path
          d="M 190 160 L 190 120 L 120 70"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          markerEnd="url(#chalkArrowGold)"
        />
        {/* Motion Streak */}
        <path
          d="M 160 160 C 170 170 180 170 190 160"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="1.2"
          strokeDasharray="2 2"
        />
        {/* Defensive X & O Coverage */}
        <g stroke="#ffffff" strokeWidth="1.4" opacity="0.75">
          <line x1="150" y1="100" x2="160" y2="110" />
          <line x1="160" y1="100" x2="150" y2="110" />
          <circle cx="100" cy="80" r="4.5" fill="none" stroke="#38bdf8" />
        </g>
      </motion.svg>

      {/* 5. Center-Field Subtle Football Emblem Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] opacity-[0.065] pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white" strokeWidth="1">
          {/* Football Outer Leather Contour */}
          <path d="M 18 82 C 10 50 50 10 82 18 C 90 50 50 90 18 82 Z" strokeWidth="1.4" />
          {/* Laces Spine */}
          <line x1="38" y1="62" x2="62" y2="38" strokeWidth="1.6" />
          {/* Cross Laces */}
          <line x1="42" y1="54" x2="48" y2="60" strokeWidth="1.4" />
          <line x1="47" y1="49" x2="53" y2="55" strokeWidth="1.4" />
          <line x1="52" y1="44" x2="58" y2="50" strokeWidth="1.4" />
          {/* Tip Stripes */}
          <path d="M 60 22 C 68 30 74 40 76 50" strokeWidth="1.2" strokeDasharray="2 2" />
          <path d="M 24 50 C 26 60 32 70 40 78" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* 6. Soft Vignette Mask (Prevents clashing with text and edges) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 35%, rgba(2, 14, 10, 0.35) 85%)',
        }}
      />
    </div>
  );
};
