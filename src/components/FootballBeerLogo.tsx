import React from 'react';

interface FootballBeerLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export function FootballBeerLogo({ className = '', size, glow = true }: FootballBeerLogoProps) {
  const width = size || '100%';
  const height = size || '100%';

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {glow && (
        <div 
          className="absolute inset-0 bg-amber-400/20 blur-xl rounded-full scale-110 pointer-events-none"
        />
      )}
      <svg
        viewBox="0 0 100 100"
        width={width}
        height={height}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 overflow-visible"
      >
        <defs>
          {/* Modern Amber Gradient for Outline & Accents */}
          <linearGradient id="modernAmberGrad" x1="16" y1="20" x2="84" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Translucent Brew Liquid Tint */}
          <linearGradient id="beerTintGrad" x1="46" y1="28" x2="46" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0.55" />
          </linearGradient>

          {/* Crisp Cream Foam Cap Fill */}
          <linearGradient id="foamFillGrad" x1="46" y1="12" x2="46" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#fef3c7" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* 1. Modern Outline Mug Handle */}
        <path
          d="M 68 40 C 86 40 91 48 91 56 C 91 64 86 72 65 72"
          stroke="url(#modernAmberGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* 2. Football Mug Body (Pointed Pigskin Silhouette with Golden Ale Fill) */}
        <path
          d="M 29 28 C 16 46 16 68 45 85.5 C 45.6 86 46.4 86 47 85.5 C 76 68 76 46 63 28 Z"
          fill="url(#beerTintGrad)"
          stroke="url(#modernAmberGrad)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* 3. Modern Stylized Foam Cap */}
        <path
          d="M 29 28 C 24 21 33 15 40 18 C 43 12 49 12 52 18 C 59 15 68 21 63 28 C 59 31 55 29 51 32 C 47 35 41 35 37 32 C 33 29 31 31 29 28 Z"
          fill="url(#foamFillGrad)"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* 4. Top & Bottom Curved Football Pro Stripes */}
        <path
          d="M 22 38 C 32 43 60 43 70 38"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />
        <path
          d="M 26 73 C 34 78 58 78 66 73"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />

        {/* 5. Minimalist Authentic Football Laces */}
        {/* Central vertical spine */}
        <line
          x1="46"
          y1="46"
          x2="46"
          y2="66"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Clean cross-stitches */}
        <line x1="39" y1="51" x2="53" y2="51" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="38" y1="56" x2="54" y2="56" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="39" y1="61" x2="53" y2="61" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />

        {/* 6. Subtle Carbonation Accents */}
        <circle cx="34" cy="62" r="1.5" fill="#ffffff" opacity="0.6" />
        <circle cx="58" cy="49" r="1.2" fill="#ffffff" opacity="0.5" />

        {/* 7. Modern Accent Sparkle */}
        <path
          d="M 68 15 L 69 18 L 72 19 L 69 20 L 68 23 L 67 20 L 64 19 L 67 18 Z"
          fill="#fbbf24"
          opacity="0.95"
        />
      </svg>
    </div>
  );
}
