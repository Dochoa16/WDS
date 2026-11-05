/**
 * Football Game Day Profile Avatars
 * Handcrafted SVG vector avatars celebrating every role on the gridiron:
 * Quarterbacks, Helmets, Referees, Trophies, Pigskins, Coaches, and Field Goals.
 */

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export interface FootballAvatarItem {
  id: string;
  name: string;
  role: string;
  category: 'players' | 'gameday' | 'trophies';
  url: string;
}

// 1. Franchise Quarterback (#12 Gold & Emerald Helmet)
const qbSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="qbBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#065f46"/>
      <stop offset="100%" stopColor="#022c22"/>
    </radialGradient>
    <linearGradient id="goldShell" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fef08a"/>
      <stop offset="40%" stopColor="#f59e0b"/>
      <stop offset="100%" stopColor="#b45309"/>
    </linearGradient>
    <linearGradient id="visorShine" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8"/>
      <stop offset="50%" stopColor="#0284c7" stopOpacity="0.9"/>
      <stop offset="100%" stopColor="#082f49" stopOpacity="1"/>
    </linearGradient>
  </defs>
  <!-- Background Stadium Field -->
  <circle cx="60" cy="60" r="56" fill="url(#qbBg)" stroke="#10b981" stroke-width="2"/>
  <line x1="20" y1="60" x2="100" y2="60" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.2" stroke-dasharray="4 4"/>
  <line x1="20" y1="40" x2="100" y2="40" stroke="#ffffff" stroke-width="1" stroke-opacity="0.1"/>
  <line x1="20" y1="80" x2="100" y2="80" stroke="#ffffff" stroke-width="1" stroke-opacity="0.1"/>
  
  <!-- Football Helmet Shell -->
  <path d="M 38 72 C 32 60 34 38 56 32 C 78 26 92 40 92 58 C 92 68 84 76 74 78 L 72 74 C 76 70 80 62 80 54 C 80 44 70 38 56 40 C 44 42 42 54 44 68 Z" fill="url(#goldShell)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.5))"/>
  <path d="M 44 35 C 56 31 72 32 82 40 C 76 34 62 31 46 34 Z" fill="#ffffff" opacity="0.4"/>
  <!-- Helmet Center Stripe -->
  <path d="M 52 32 C 64 30 76 35 84 45" stroke="#064e3b" stroke-width="4" fill="none" stroke-linecap="round"/>
  
  <!-- Modern Visor -->
  <path d="M 58 50 Q 82 50 86 64 Q 68 68 56 62 Z" fill="url(#visorShine)"/>
  <path d="M 62 52 L 80 54" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.6"/>
  
  <!-- Facemask Bars -->
  <path d="M 54 62 L 48 76 L 68 86 L 76 76" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="50" y1="70" x2="72" y2="78" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="56" y1="78" x2="72" y2="78" stroke="#cbd5e1" stroke-width="2"/>
  
  <!-- Number 12 Badge -->
  <rect x="24" y="78" width="28" height="16" rx="4" fill="#042f2e" stroke="#10b981" stroke-width="1.5"/>
  <text x="38" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="900" fill="#facc15" text-anchor="middle">#12</text>
  
  <!-- Star Decal -->
  <polygon points="46,45 47.5,49 52,49 48.5,51.5 50,55.5 46,53 42,55.5 43.5,51.5 40,49 44.5,49" fill="#ffffff" opacity="0.9"/>
</svg>
`;

// 2. Official Game Ball (The Pigskin)
const footballSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="ballBg" cx="50%" cy="40%" r="65%">
      <stop offset="0%" stopColor="#1e1b4b"/>
      <stop offset="100%" stopColor="#090514"/>
    </radialGradient>
    <linearGradient id="leather" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#b45309"/>
      <stop offset="35%" stopColor="#9a3412"/>
      <stop offset="85%" stopColor="#7c2d12"/>
      <stop offset="100%" stopColor="#451a03"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#ballBg)" stroke="#f59e0b" stroke-width="2"/>
  
  <!-- Football Shadow & Body -->
  <g transform="rotate(-35 60 60)">
    <!-- Main Oval Body -->
    <path d="M 22 60 C 22 36 98 36 98 60 C 98 84 22 84 22 60 Z" fill="url(#leather)" filter="drop-shadow(0 6px 8px rgba(0,0,0,0.6))"/>
    
    <!-- White Pro Stripes -->
    <path d="M 34 42 C 37 53 37 67 34 78" stroke="#ffffff" stroke-width="4.5" fill="none" opacity="0.95"/>
    <path d="M 86 42 C 83 53 83 67 86 78" stroke="#ffffff" stroke-width="4.5" fill="none" opacity="0.95"/>
    
    <!-- Laces Backbone & Crosslaces -->
    <line x1="44" y1="60" x2="76" y2="60" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <line x1="48" y1="53" x2="48" y2="67" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="54" y1="53" x2="54" y2="67" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="53" x2="60" y2="67" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="53" x2="66" y2="67" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="72" y1="53" x2="72" y2="67" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    
    <!-- Surface Highlight -->
    <path d="M 32 46 C 48 38 72 38 88 46" stroke="#ffffff" stroke-width="1.5" fill="none" opacity="0.3" stroke-linecap="round"/>
  </g>
  
  <!-- Motion & Sparkle -->
  <circle cx="28" cy="30" r="2" fill="#fbbf24"/>
  <circle cx="96" cy="90" r="1.5" fill="#f59e0b"/>
  <polygon points="88,24 90,28 94,28 91,31 92,35 88,33 84,35 85,31 82,28 86,28" fill="#fde047" opacity="0.8"/>
</svg>
`;

// 3. Game Day Referee (Stripes & Whistle)
const refSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="refBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#334155"/>
      <stop offset="100%" stopColor="#0f172a"/>
    </radialGradient>
    <linearGradient id="whistleMetal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff"/>
      <stop offset="50%" stopColor="#cbd5e1"/>
      <stop offset="100%" stopColor="#64748b"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#refBg)" stroke="#94a3b8" stroke-width="2"/>
  
  <!-- Referee Vertical Stripes (Body) -->
  <g clip-path="url(#refClip)">
    <clipPath id="refClip">
      <circle cx="60" cy="60" r="54"/>
    </clipPath>
    <!-- Base Shirt -->
    <path d="M 20 110 L 25 58 L 95 58 L 100 110 Z" fill="#ffffff"/>
    <!-- Black Stripes -->
    <rect x="25" y="58" width="10" height="54" fill="#0f172a"/>
    <rect x="43" y="58" width="10" height="54" fill="#0f172a"/>
    <rect x="61" y="58" width="10" height="54" fill="#0f172a"/>
    <rect x="79" y="58" width="10" height="54" fill="#0f172a"/>
    <rect x="95" y="58" width="10" height="54" fill="#0f172a"/>
    
    <!-- White Collar -->
    <path d="M 44 58 L 60 74 L 76 58 L 70 54 L 60 62 L 50 54 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  </g>
  
  <!-- Referee Hat / Cap -->
  <path d="M 40 40 C 40 26 80 26 80 40 L 92 46 L 82 48 C 76 46 44 46 38 48 L 28 46 Z" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>
  <ellipse cx="60" cy="46" rx="28" ry="4" fill="#020617"/>
  
  <!-- Whistle Lanyard & Metal Whistle -->
  <path d="M 52 64 Q 60 78 60 84" stroke="#000000" stroke-width="2" fill="none"/>
  <path d="M 68 64 Q 60 78 60 84" stroke="#000000" stroke-width="2" fill="none"/>
  <!-- Whistle body -->
  <path d="M 55 84 L 68 84 C 72 84 74 88 72 92 L 64 96 C 58 98 54 94 54 88 Z" fill="url(#whistleMetal)" stroke="#334155" stroke-width="1"/>
  <circle cx="66" cy="90" r="2.5" fill="#1e293b"/>
  
  <!-- Penalty Flag sticking out -->
  <path d="M 82 72 Q 92 68 96 78 Q 88 84 82 72 Z" fill="#eab308" stroke="#ca8a04" stroke-width="1"/>
</svg>
`;

// 4. Lombardi Championship Trophy
const trophySvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="trophyBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#3b0764"/>
      <stop offset="100%" stopColor="#18022e"/>
    </radialGradient>
    <linearGradient id="silverChrome" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff"/>
      <stop offset="30%" stopColor="#e2e8f0"/>
      <stop offset="60%" stopColor="#94a3b8"/>
      <stop offset="100%" stopColor="#475569"/>
    </linearGradient>
    <linearGradient id="goldAcc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fef08a"/>
      <stop offset="60%" stopColor="#f59e0b"/>
      <stop offset="100%" stopColor="#b45309"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#trophyBg)" stroke="#f59e0b" stroke-width="2"/>
  
  <!-- Stadium Rays -->
  <path d="M 60 10 L 60 30" stroke="#fbbf24" stroke-width="1" opacity="0.3"/>
  <path d="M 40 18 L 48 34" stroke="#fbbf24" stroke-width="1" opacity="0.3"/>
  <path d="M 80 18 L 72 34" stroke="#fbbf24" stroke-width="1" opacity="0.3"/>
  
  <!-- Trophy Pedestal Base -->
  <polygon points="34,98 86,98 80,82 40,82" fill="#1e1b4b" stroke="#64748b" stroke-width="1.5"/>
  <rect x="30" y="98" width="60" height="6" rx="2" fill="#0f172a" stroke="#f59e0b" stroke-width="1"/>
  
  <!-- Three concave pillar arms supporting the football -->
  <path d="M 42 82 C 46 64 54 48 56 42 L 64 42 C 66 48 74 64 78 82 Z" fill="url(#silverChrome)" stroke="#334155" stroke-width="1"/>
  <path d="M 58 42 L 62 42 L 62 82 L 58 82 Z" fill="#ffffff" opacity="0.4"/>
  
  <!-- The Football angled on the trophy top -->
  <g transform="rotate(-40 60 36)">
    <path d="M 38 36 C 38 23 82 23 82 36 C 82 49 38 49 38 36 Z" fill="url(#silverChrome)" stroke="#ffffff" stroke-width="1"/>
    <!-- Silver Laces -->
    <line x1="52" y1="36" x2="68" y2="36" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="56" y1="32" x2="56" y2="40" stroke="#0f172a" stroke-width="1"/>
    <line x1="60" y1="32" x2="60" y2="40" stroke="#0f172a" stroke-width="1"/>
    <line x1="64" y1="32" x2="64" y2="40" stroke="#0f172a" stroke-width="1"/>
  </g>
  
  <!-- Championship Star -->
  <polygon points="60,86 62,91 67,91 63,94 65,99 60,96 55,99 57,94 53,91 58,91" fill="url(#goldAcc)"/>
  
  <!-- Sparkles -->
  <circle cx="34" cy="40" r="2" fill="#fde047"/>
  <circle cx="86" cy="44" r="2.5" fill="#ffffff"/>
</svg>
`;

// 5. Red Zone Linebacker / Dark Visor Beast
const linebackerSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="lbBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#450a0a"/>
      <stop offset="100%" stopColor="#09090b"/>
    </radialGradient>
    <linearGradient id="stealthShell" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#3f3f46"/>
      <stop offset="40%" stopColor="#18181b"/>
      <stop offset="100%" stopColor="#09090b"/>
    </linearGradient>
    <linearGradient id="redVisor" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#f87171"/>
      <stop offset="50%" stopColor="#dc2626"/>
      <stop offset="100%" stopColor="#7f1d1d"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#lbBg)" stroke="#ef4444" stroke-width="2"/>
  
  <!-- Skull & Crossbones / Warning Lines behind -->
  <line x1="28" y1="28" x2="92" y2="92" stroke="#dc2626" stroke-width="2" stroke-opacity="0.2"/>
  <line x1="92" y1="28" x2="28" y2="92" stroke="#dc2626" stroke-width="2" stroke-opacity="0.2"/>
  
  <!-- Menacing Stealth Helmet -->
  <path d="M 36 72 C 30 58 32 36 56 30 C 80 24 94 38 94 58 C 94 70 86 78 76 80 L 74 74 C 78 70 82 62 82 54 C 82 42 72 36 56 38 C 42 40 40 54 42 70 Z" fill="url(#stealthShell)" filter="drop-shadow(0 4px 10px rgba(220,38,38,0.4))"/>
  
  <!-- Blood Red Center Stripe -->
  <path d="M 52 30 C 64 28 78 34 86 44" stroke="#dc2626" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  
  <!-- Aggressive Red Chrome Visor -->
  <path d="M 58 50 Q 84 50 88 64 Q 68 68 56 62 Z" fill="url(#redVisor)"/>
  <line x1="62" y1="53" x2="84" y2="56" stroke="#fecaca" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
  
  <!-- Heavy Cage Facemask with 4 bars (Defense) -->
  <path d="M 54 62 L 46 76 L 68 88 L 78 78" fill="none" stroke="#71717a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="48" y1="70" x2="74" y2="78" stroke="#71717a" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="52" y1="76" x2="72" y2="84" stroke="#a1a1aa" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="58" y1="82" x2="74" y2="82" stroke="#52525b" stroke-width="2"/>
  
  <!-- Defense Lock Badge -->
  <rect x="22" y="78" width="30" height="16" rx="4" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="37" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="900" fill="#fecaca" text-anchor="middle">DEFENSE</text>
</svg>
`;

// 6. Head Coach with Headset & Play Sheet
const coachSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="coachBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#1e3a8a"/>
      <stop offset="100%" stopColor="#020617"/>
    </radialGradient>
    <linearGradient id="capBlue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#3b82f6"/>
      <stop offset="100%" stopColor="#1d4ed8"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#coachBg)" stroke="#60a5fa" stroke-width="2"/>
  
  <!-- Coach Polo Collar & Shoulders -->
  <path d="M 24 110 L 32 80 L 88 80 L 96 110 Z" fill="#1e293b"/>
  <path d="M 44 80 L 60 96 L 76 80 Z" fill="#3b82f6"/>
  <line x1="60" y1="96" x2="60" y2="110" stroke="#60a5fa" stroke-width="2"/>
  
  <!-- Head & Sideline Cap -->
  <circle cx="60" cy="56" r="22" fill="#fed7aa"/>
  <!-- Cap Crown -->
  <path d="M 38 52 C 38 34 82 34 82 52 Z" fill="url(#capBlue)"/>
  <!-- Cap Bill / Visor pointing left -->
  <path d="M 38 50 C 24 50 20 54 18 56 C 26 56 36 56 46 54 Z" fill="#1e40af" stroke="#60a5fa" stroke-width="1"/>
  <!-- Football icon on cap -->
  <ellipse cx="60" cy="42" rx="5" ry="3.5" fill="#f59e0b" transform="rotate(-15 60 42)"/>
  
  <!-- Modern Coach Headset -->
  <path d="M 38 48 C 38 28 82 28 82 48" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <!-- Ear Cups -->
  <rect x="34" y="44" width="8" height="16" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1"/>
  <rect x="78" y="44" width="8" height="16" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1"/>
  <!-- Microphone Boom -->
  <path d="M 40 56 Q 44 70 54 70" stroke="#0f172a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <circle cx="56" cy="70" r="3" fill="#ef4444"/>
  
  <!-- Red Zone Play Calling Sheet in foreground -->
  <g transform="rotate(10 84 86)">
    <rect x="72" y="70" width="26" height="34" rx="2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.5))"/>
    <line x1="76" y1="76" x2="94" y2="76" stroke="#dc2626" stroke-width="2"/>
    <line x1="76" y1="82" x2="92" y2="82" stroke="#2563eb" stroke-width="1.5"/>
    <line x1="76" y1="87" x2="88" y2="87" stroke="#16a34a" stroke-width="1.5"/>
    <line x1="76" y1="92" x2="93" y2="92" stroke="#0f172a" stroke-width="1.5"/>
  </g>
</svg>
`;

// 7. Field Goal Uprights (Split the Uprights)
const fieldGoalSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="fgBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#0369a1"/>
      <stop offset="60%" stopColor="#0c4a6e"/>
      <stop offset="100%" stopColor="#02131d"/>
    </radialGradient>
    <linearGradient id="goalPostGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fef08a"/>
      <stop offset="50%" stopColor="#eab308"/>
      <stop offset="100%" stopColor="#a16207"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#fgBg)" stroke="#facc15" stroke-width="2"/>
  
  <!-- Stadium Night Sky Stars -->
  <circle cx="28" cy="24" r="1.5" fill="#ffffff" opacity="0.6"/>
  <circle cx="92" cy="20" r="1.5" fill="#ffffff" opacity="0.6"/>
  <circle cx="34" cy="46" r="1" fill="#ffffff" opacity="0.4"/>
  <circle cx="88" cy="48" r="1" fill="#ffffff" opacity="0.4"/>
  
  <!-- Golden Goal Posts -->
  <!-- Base goose neck curved support -->
  <path d="M 60 106 L 60 84 Q 60 76 60 72" stroke="url(#goalPostGold)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <!-- Crossbar -->
  <line x1="28" y1="72" x2="92" y2="72" stroke="url(#goalPostGold)" stroke-width="4.5" stroke-linecap="round"/>
  <!-- Left & Right Uprights -->
  <line x1="30" y1="72" x2="30" y2="24" stroke="url(#goalPostGold)" stroke-width="4" stroke-linecap="round"/>
  <line x1="90" y1="72" x2="90" y2="24" stroke="url(#goalPostGold)" stroke-width="4" stroke-linecap="round"/>
  
  <!-- Red Streamers / Wind ribbons on upright tips -->
  <path d="M 30 24 Q 24 20 20 22" stroke="#ef4444" stroke-width="2" fill="none"/>
  <path d="M 90 24 Q 96 20 100 22" stroke="#ef4444" stroke-width="2" fill="none"/>
  
  <!-- Football flying right through the center with motion trail -->
  <g transform="translate(60, 46) rotate(-25)">
    <!-- Speed streaks -->
    <line x1="-18" y1="8" x2="-8" y2="4" stroke="#fde047" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
    <line x1="-16" y1="-2" x2="-6" y2="-1" stroke="#fde047" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
    
    <!-- Mini football -->
    <ellipse cx="0" cy="0" rx="11" ry="6.5" fill="#9a3412" stroke="#ffffff" stroke-width="0.8"/>
    <line x1="-3" y1="0" x2="3" y2="0" stroke="#ffffff" stroke-width="1.2"/>
    <line x1="-1.5" y1="-2" x2="-1.5" y2="2" stroke="#ffffff" stroke-width="1"/>
    <line x1="1.5" y1="-2" x2="1.5" y2="2" stroke="#ffffff" stroke-width="1"/>
  </g>
  
  <!-- "IT'S GOOD!" 3 PTS Banner -->
  <rect x="36" y="94" width="48" height="16" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="1"/>
  <text x="60" y="106" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="900" fill="#ffffff" text-anchor="middle">IT'S GOOD! 3PT</text>
</svg>
`;

// 8. Super Bowl Championship Ring
const ringSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="ringBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#451a03"/>
      <stop offset="60%" stopColor="#1f1002"/>
      <stop offset="100%" stopColor="#0a0501"/>
    </radialGradient>
    <linearGradient id="ringGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fef08a"/>
      <stop offset="40%" stopColor="#f59e0b"/>
      <stop offset="80%" stopColor="#d97706"/>
      <stop offset="100%" stopColor="#78350f"/>
    </linearGradient>
    <linearGradient id="diamondShine" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff"/>
      <stop offset="50%" stopColor="#e0f2fe"/>
      <stop offset="100%" stopColor="#7dd3fc"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#ringBg)" stroke="#f59e0b" stroke-width="2"/>
  
  <!-- Ring Band (3D perspective) -->
  <ellipse cx="60" cy="74" rx="36" ry="16" fill="none" stroke="url(#ringGold)" stroke-width="10"/>
  <ellipse cx="60" cy="76" rx="36" ry="16" fill="none" stroke="#78350f" stroke-width="2"/>
  
  <!-- Bezel Crest Top -->
  <rect x="32" y="32" width="56" height="42" rx="14" fill="url(#ringGold)" stroke="#fef08a" stroke-width="2" filter="drop-shadow(0 6px 12px rgba(0,0,0,0.7))"/>
  
  <!-- Inner Diamond Bed -->
  <rect x="36" y="36" width="48" height="34" rx="10" fill="#0369a1"/>
  
  <!-- Pavé Diamond Border -->
  <circle cx="42" cy="40" r="1.8" fill="url(#diamondShine)"/>
  <circle cx="48" cy="39" r="1.8" fill="url(#diamondShine)"/>
  <circle cx="54" cy="39" r="1.8" fill="url(#diamondShine)"/>
  <circle cx="60" cy="39" r="1.8" fill="url(#diamondShine)"/>
  <circle cx="66" cy="39" r="1.8" fill="url(#diamondShine)"/>
  <circle cx="72" cy="39" r="1.8" fill="url(#diamondShine)"/>
  <circle cx="78" cy="40" r="1.8" fill="url(#diamondShine)"/>
  
  <!-- Center Football Marquee Gem -->
  <g transform="translate(60, 53) rotate(-25)">
    <ellipse cx="0" cy="0" rx="14" ry="8" fill="url(#diamondShine)" stroke="#ffffff" stroke-width="1.5"/>
    <line x1="-6" y1="0" x2="6" y2="0" stroke="#0284c7" stroke-width="1.5"/>
    <line x1="-3" y1="-3" x2="-3" y2="3" stroke="#0284c7" stroke-width="1"/>
    <line x1="0" y1="-3" x2="0" y2="3" stroke="#0284c7" stroke-width="1"/>
    <line x1="3" y1="-3" x2="3" y2="3" stroke="#0284c7" stroke-width="1"/>
  </g>
  
  <!-- World Champions Banner -->
  <rect x="26" y="86" width="68" height="16" rx="4" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="60" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="8" font-weight="900" fill="#fde047" text-anchor="middle" letter-spacing="1">CHAMPION</text>
  
  <!-- Diamond Sparkle Glint -->
  <polygon points="36,28 38,33 43,33 39,36 41,41 36,38 31,41 33,36 29,33 34,33" fill="#ffffff"/>
</svg>
`;

// 9. Tailgate Brew & Grill Master
const tailgateSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="tgBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#047857"/>
      <stop offset="100%" stopColor="#022c22"/>
    </radialGradient>
    <linearGradient id="beerGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fef08a"/>
      <stop offset="50%" stopColor="#f59e0b"/>
      <stop offset="100%" stopColor="#b45309"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#tgBg)" stroke="#10b981" stroke-width="2"/>
  
  <!-- Football Grill Plate Background -->
  <ellipse cx="60" cy="62" rx="42" ry="34" fill="#0f172a" stroke="#334155" stroke-width="2"/>
  <line x1="28" y1="52" x2="92" y2="52" stroke="#475569" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="24" y1="62" x2="96" y2="62" stroke="#475569" stroke-width="1.5"/>
  <line x1="28" y1="72" x2="92" y2="72" stroke="#475569" stroke-width="1" stroke-dasharray="3 3"/>
  
  <!-- Giant Cold Frosty Stadium Beer Stein -->
  <g transform="translate(15, 0)">
    <!-- Mug Body -->
    <rect x="36" y="38" width="30" height="42" rx="6" fill="url(#beerGold)" stroke="#ffffff" stroke-width="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.5))"/>
    <!-- Mug Handle -->
    <path d="M 66 44 C 76 44 76 68 66 70" stroke="#ffffff" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    
    <!-- Foam Head Overflow -->
    <ellipse cx="51" cy="38" rx="17" ry="8" fill="#ffffff"/>
    <circle cx="40" cy="36" r="6" fill="#ffffff"/>
    <circle cx="50" cy="34" r="7" fill="#ffffff"/>
    <circle cx="60" cy="36" r="6" fill="#ffffff"/>
    <path d="M 44 42 Q 44 48 42 50" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    
    <!-- Football Laces Decal on Mug -->
    <line x1="46" y1="56" x2="56" y2="56" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="48" y1="52" x2="48" y2="60" stroke="#ffffff" stroke-width="2"/>
    <line x1="51" y1="52" x2="51" y2="60" stroke="#ffffff" stroke-width="2"/>
    <line x1="54" y1="52" x2="54" y2="60" stroke="#ffffff" stroke-width="2"/>
  </g>
  
  <!-- Crossed Tailgate Spatula / Grill Fork -->
  <line x1="26" y1="84" x2="46" y2="44" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
  <polygon points="44,40 50,44 46,48 40,44" fill="#94a3b8"/>
  
  <!-- TAILGATE MVP Badge -->
  <rect x="26" y="92" width="68" height="16" rx="4" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>
  <text x="60" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="8" font-weight="900" fill="#a7f3d0" text-anchor="middle" letter-spacing="0.5">TAILGATE MVP</text>
</svg>
`;

// 10. End Zone Touchdown Pylon
const pylonSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="tdBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#14532d"/>
      <stop offset="100%" stopColor="#052e16"/>
    </radialGradient>
    <linearGradient id="pylonOrange" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fdba74"/>
      <stop offset="40%" stopColor="#f97316"/>
      <stop offset="100%" stopColor="#c2410c"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#tdBg)" stroke="#f97316" stroke-width="2"/>
  
  <!-- End Zone Grass & Goal Line Chalk -->
  <rect x="18" y="76" width="84" height="28" fill="#15803d"/>
  <!-- Bright White Goal Line -->
  <rect x="18" y="74" width="84" height="6" fill="#ffffff" opacity="0.95"/>
  <!-- Pylon Shadow -->
  <ellipse cx="64" cy="80" rx="16" ry="6" fill="#022c22" opacity="0.6"/>
  
  <!-- 3D Fluorescent Orange Touchdown Pylon -->
  <!-- Left face -->
  <polygon points="50,34 62,28 62,76 50,82" fill="url(#pylonOrange)"/>
  <!-- Right face -->
  <polygon points="62,28 74,34 74,82 62,76" fill="#c2410c"/>
  <!-- Top face -->
  <polygon points="62,24 74,34 62,28 50,34" fill="#ffedd5"/>
  
  <!-- Football breaking the goal line plane above pylon -->
  <g transform="translate(62, 28) rotate(-35)">
    <ellipse cx="0" cy="0" rx="16" ry="9" fill="#9a3412" stroke="#ffffff" stroke-width="1.2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.4))"/>
    <path d="M -9 -7 C -8 0 -8 0 -9 7" stroke="#ffffff" stroke-width="2" fill="none"/>
    <path d="M 9 -7 C 8 0 8 0 9 7" stroke="#ffffff" stroke-width="2" fill="none"/>
    <!-- Laces -->
    <line x1="-5" y1="0" x2="5" y2="0" stroke="#ffffff" stroke-width="1.8"/>
    <line x1="-2" y1="-3" x2="-2" y2="3" stroke="#ffffff" stroke-width="1.2"/>
    <line x1="2" y1="-3" x2="2" y2="3" stroke="#ffffff" stroke-width="1.2"/>
  </g>
  
  <!-- 6 PTS TOUCHDOWN! -->
  <rect x="22" y="90" width="76" height="18" rx="4" fill="#9a3412" stroke="#ea580c" stroke-width="1.5"/>
  <text x="60" y="103" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="1">TOUCHDOWN! 6</text>
</svg>
`;

// 11. Hail Mary Deep Threat (Rocket Football)
const hailMarySvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="hmBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#1e1b4b"/>
      <stop offset="100%" stopColor="#030712"/>
    </radialGradient>
    <linearGradient id="fireTrail" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#ef4444" stopOpacity="0"/>
      <stop offset="50%" stopColor="#f97316" stopOpacity="0.7"/>
      <stop offset="100%" stopColor="#fde047" stopOpacity="1"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#hmBg)" stroke="#38bdf8" stroke-width="2"/>
  
  <!-- Stadium Floodlights in corners -->
  <circle cx="20" cy="20" r="8" fill="#38bdf8" opacity="0.3" filter="blur(4px)"/>
  <circle cx="100" cy="20" r="8" fill="#38bdf8" opacity="0.3" filter="blur(4px)"/>
  
  <!-- Rocket Fire Tail -->
  <path d="M 24 94 Q 40 76 56 60 Q 64 52 74 42" stroke="url(#fireTrail)" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M 28 98 Q 44 80 58 64" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
  
  <!-- Football zooming toward end zone -->
  <g transform="translate(76, 38) rotate(-45)">
    <ellipse cx="0" cy="0" rx="18" ry="10.5" fill="#9a3412" stroke="#ffffff" stroke-width="1.5" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.7))"/>
    <path d="M -10 -9 C -9 0 -9 0 -10 9" stroke="#ffffff" stroke-width="2.5" fill="none"/>
    <path d="M 10 -9 C 9 0 9 0 10 9" stroke="#ffffff" stroke-width="2.5" fill="none"/>
    <!-- Laces -->
    <line x1="-6" y1="0" x2="6" y2="0" stroke="#ffffff" stroke-width="2"/>
    <line x1="-3" y1="-3" x2="-3" y2="3" stroke="#ffffff" stroke-width="1.5"/>
    <line x1="0" y1="-3" x2="0" y2="3" stroke="#ffffff" stroke-width="1.5"/>
    <line x1="3" y1="-3" x2="3" y2="3" stroke="#ffffff" stroke-width="1.5"/>
  </g>
  
  <!-- Sparkles & Speed Particles -->
  <polygon points="98,22 100,26 104,26 101,29 102,33 98,31 94,33 95,29 92,26 96,26" fill="#fde047"/>
  <circle cx="48" cy="88" r="2" fill="#fb923c"/>
  <circle cx="38" cy="74" r="1.5" fill="#facc15"/>
  
  <rect x="24" y="94" width="72" height="16" rx="4" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1"/>
  <text x="60" y="106" font-family="system-ui, -apple-system, sans-serif" font-size="8" font-weight="900" fill="#e0f2fe" text-anchor="middle" letter-spacing="0.5">HAIL MARY PASS</text>
</svg>
`;

// 12. Gridiron Mascot (Blitz Falcon)
const mascotSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <radialGradient id="mascotBg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#1e1b4b"/>
      <stop offset="100%" stopColor="#020617"/>
    </radialGradient>
    <linearGradient id="beakGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fef08a"/>
      <stop offset="50%" stopColor="#f59e0b"/>
      <stop offset="100%" stopColor="#d97706"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#mascotBg)" stroke="#818cf8" stroke-width="2"/>
  
  <!-- Mascot Football Helmet -->
  <path d="M 36 68 C 30 54 32 32 58 26 C 82 20 96 34 96 54 C 96 66 88 74 78 76 L 76 70 C 80 66 84 58 84 50 C 84 38 74 32 58 34 C 44 36 42 50 44 66 Z" fill="#4338ca" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.6))"/>
  <!-- Helmet Lightning Bolt Decal -->
  <polygon points="54,34 66,34 60,42 70,42 52,56 56,46 48,46" fill="#facc15"/>
  
  <!-- Fierce Falcon Face inside helmet -->
  <!-- Eye with black war paint / eye black -->
  <rect x="52" y="52" width="20" height="6" rx="2" fill="#020617" transform="rotate(-10 62 55)"/>
  <circle cx="64" cy="54" r="3.5" fill="#ffffff"/>
  <circle cx="65" cy="54" r="2" fill="#ef4444"/>
  
  <!-- Sharp Gold Falcon Beak -->
  <path d="M 68 56 Q 94 60 92 74 Q 78 70 70 66 Z" fill="url(#beakGold)" stroke="#b45309" stroke-width="1"/>
  
  <!-- Mascot Feather Crest -->
  <path d="M 44 28 C 38 20 48 16 54 22 Z" fill="#6366f1"/>
  <path d="M 52 24 C 48 14 60 12 64 20 Z" fill="#818cf8"/>
  
  <!-- BLITZ MASCOT Badge -->
  <rect x="24" y="90" width="72" height="16" rx="4" fill="#312e81" stroke="#818cf8" stroke-width="1.5"/>
  <text x="60" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="8" font-weight="900" fill="#c7d2fe" text-anchor="middle" letter-spacing="1">BLITZ MASCOT</text>
</svg>
`;

export const FOOTBALL_AVATARS: FootballAvatarItem[] = [
  {
    id: 'qb-franchise',
    name: 'Franchise QB',
    role: '#12 Starting Quarterback',
    category: 'players',
    url: svgToDataUri(qbSvg)
  },
  {
    id: 'official-pigskin',
    name: 'The Pigskin',
    role: 'Official Game Football',
    category: 'gameday',
    url: svgToDataUri(footballSvg)
  },
  {
    id: 'referee-stripes',
    name: 'Head Referee',
    role: 'Whistle & Penalty Flag',
    category: 'gameday',
    url: svgToDataUri(refSvg)
  },
  {
    id: 'lombardi-trophy',
    name: 'Lombardi Cup',
    role: 'Championship Trophy',
    category: 'trophies',
    url: svgToDataUri(trophySvg)
  },
  {
    id: 'linebacker-beast',
    name: 'Red Zone MLB',
    role: 'Lockdown Linebacker',
    category: 'players',
    url: svgToDataUri(linebackerSvg)
  },
  {
    id: 'head-coach',
    name: 'Head Coach',
    role: 'Play Sheet & Headset',
    category: 'players',
    url: svgToDataUri(coachSvg)
  },
  {
    id: 'field-goal',
    name: 'Split Uprights',
    role: 'Game-Winning Field Goal',
    category: 'gameday',
    url: svgToDataUri(fieldGoalSvg)
  },
  {
    id: 'championship-ring',
    name: 'Champion Ring',
    role: 'Super Bowl Diamonds',
    category: 'trophies',
    url: svgToDataUri(ringSvg)
  },
  {
    id: 'tailgate-master',
    name: 'Tailgate MVP',
    role: 'Cold Brew & Grill Boss',
    category: 'gameday',
    url: svgToDataUri(tailgateSvg)
  },
  {
    id: 'touchdown-pylon',
    name: 'Touchdown 6PT',
    role: 'End Zone Orange Pylon',
    category: 'gameday',
    url: svgToDataUri(pylonSvg)
  },
  {
    id: 'hail-mary',
    name: 'Hail Mary Pass',
    role: 'Deep Rocket Touchdown',
    category: 'gameday',
    url: svgToDataUri(hailMarySvg)
  },
  {
    id: 'blitz-mascot',
    name: 'Blitz Mascot',
    role: 'Game Day Team Falcon',
    category: 'players',
    url: svgToDataUri(mascotSvg)
  }
];

export const PRESET_AVATARS: string[] = FOOTBALL_AVATARS.map(a => a.url);

export const DEFAULT_FOOTBALL_AVATAR = FOOTBALL_AVATARS[0].url;
