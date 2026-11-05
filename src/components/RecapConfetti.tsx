import React from 'react';
import { motion } from 'motion/react';

const CONFETTI_COLORS = [
  '#34d399', // Emerald
  '#60a5fa', // Blue
  '#fbbf24', // Amber
  '#f43f5e', // Rose
  '#38bdf8', // Cyan
  '#ffffff', // White
  '#c084fc'  // Purple
];

interface ParticleData {
  id: number;
  startX: number;
  startY: number;
  apexX: number;
  apexY: number;
  targetX: number;
  targetY: number;
  rotate: number;
  scale: number;
  color: string;
  type: 'strip' | 'square' | 'circle' | 'star' | 'ball';
  w: number;
  h: number;
  delay: number;
  duration: number;
}

function generateConfettiBatch(count = 75, _seed = 0): ParticleData[] {
  void _seed;
  const particles: ParticleData[] = [];
  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    // Launch origin around top center
    const startX = (Math.random() - 0.5) * 60;
    const startY = -40;
    
    // Spread angle: shoots upward in a fountain arc
    const angle = (Math.PI / 2) + side * (Math.random() * 0.75 + 0.1);
    const velocity = 260 + Math.random() * 320;
    
    // Apex reached near top of arc
    const apexX = startX + Math.cos(angle) * (velocity * 0.55);
    const apexY = startY - Math.sin(angle) * (velocity * 0.55) - (90 + Math.random() * 120);
    
    // Falling down with gravity and wind drift
    const targetX = apexX + side * (60 + Math.random() * 190);
    const targetY = apexY + 400 + Math.random() * 350;
    
    const types: ParticleData['type'][] = ['strip', 'strip', 'square', 'circle', 'star', 'ball'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    const w = type === 'strip' ? (6 + Math.random() * 5) : (type === 'circle' ? 8 : 10);
    const h = type === 'strip' ? (12 + Math.random() * 12) : w;

    particles.push({
      id: i,
      startX,
      startY,
      apexX,
      apexY,
      targetX,
      targetY,
      rotate: (Math.random() - 0.5) * 1440,
      scale: 0.85 + Math.random() * 0.5,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      type,
      w,
      h,
      delay: Math.random() * 0.3,
      duration: 2.6 + Math.random() * 1.2
    });
  }
  return particles;
}

export interface RecapConfettiProps {
  triggerKey?: number;
  count?: number;
  onlyOnTrigger?: boolean;
}

export function RecapConfetti({ 
  triggerKey = 0, 
  count = 75, 
  onlyOnTrigger = false 
}: RecapConfettiProps) {
  const particles = React.useMemo(() => {
    if (onlyOnTrigger && triggerKey === 0) {
      return [];
    }
    return generateConfettiBatch(count, triggerKey);
  }, [count, triggerKey, onlyOnTrigger]);

  if (particles.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[400] flex items-center justify-center">
      <div className="relative w-0 h-0 -top-20">
        {particles.map((p) => (
          <motion.div
            key={`${triggerKey}-${p.id}`}
            initial={{
              x: p.startX,
              y: p.startY,
              scale: 0,
              rotate: 0,
              rotateX: 0,
              rotateY: 0,
              opacity: 1
            }}
            animate={{
              x: [p.startX, p.apexX, p.targetX],
              y: [p.startY, p.apexY, p.targetY],
              scale: [0, p.scale, p.scale * 0.95, p.scale * 0.7, 0],
              rotate: [0, p.rotate * 0.4, p.rotate],
              rotateX: [0, 360, 720],
              rotateY: [0, 540, 1080],
              opacity: [0, 1, 1, 0.9, 0]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.12, 0.85, 0.32, 1],
              times: [0, 0.25, 0.6, 0.85, 1]
            }}
            style={{
              position: 'absolute',
              width: p.w,
              height: p.h,
              backgroundColor: p.type === 'ball' || p.type === 'star' ? 'transparent' : p.color,
              borderRadius: p.type === 'circle' ? '50%' : p.type === 'strip' ? '2px' : '3px',
              boxShadow: p.type === 'star' || p.type === 'ball' ? 'none' : `0 0 8px ${p.color}80`,
              willChange: 'transform, opacity'
            }}
            className="flex items-center justify-center text-xs select-none"
          >
            {p.type === 'ball' && <span className="text-sm">🏈</span>}
            {p.type === 'star' && <span className="text-sm text-yellow-300">✨</span>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
