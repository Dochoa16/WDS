import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beer, 
  Flame, 
  Trophy, 
  X, 
  Zap, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  ShieldAlert,
  Check
} from 'lucide-react';
import { DrinkingCard } from '../types';
import { getChugDuration } from '../constants';
import { sounds } from '../lib/sounds';
import { haptics } from '../lib/haptics';
import { FootballBeerLogo } from './FootballBeerLogo';

interface ChugOverlayProps {
  card: DrinkingCard;
  onComplete: (sips: number) => void;
  onClose: () => void;
}

type ChugPhase = 'countdown' | 'active' | 'finished';

export function ChugOverlay({ card, onComplete, onClose }: ChugOverlayProps) {
  const initialDuration = getChugDuration(card);
  const totalDuration = initialDuration;
  const [phase, setPhase] = useState<ChugPhase>('countdown');
  const [countdownVal, setCountdownVal] = useState(3);
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [isMuted, setIsMuted] = useState(() => sounds.isMuted());

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Phase 1: 3, 2, 1 Countdown
  useEffect(() => {
    if (phase !== 'countdown') return;

    sounds.playBeep(false);
    haptics.heavy();

    const interval = setInterval(() => {
      setCountdownVal((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Transition to active chug!
          sounds.playWhistle();
          haptics.celebrate();
          setPhase('active');
          return 0;
        }
        sounds.playBeep(false);
        haptics.medium();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase]);

  const handleFinishChug = useCallback(() => {
    if (timerRef.current) cancelAnimationFrame(timerRef.current);
    setTimeLeft(0);
    setPhase('finished');
    sounds.playTouchdown();
    sounds.playWhistle();
    haptics.celebrate();

    // Default sips earned: if card specified sips or finish, award 5 sips (or matching duration)
    const earned = Math.max(3, Math.min(8, Math.round(totalDuration)));
    onComplete(earned);
  }, [totalDuration, onComplete]);

  // Phase 2: Active Chug Timer Loop
  useEffect(() => {
    if (phase !== 'active') return;

    startTimeRef.current = performance.now();
    const durationMs = totalDuration * 1000;

    const tick = () => {
      if (!startTimeRef.current) return;
      const elapsed = performance.now() - startTimeRef.current;
      const remainingMs = Math.max(0, durationMs - elapsed);
      const remainingSec = remainingMs / 1000;
      setTimeLeft(remainingSec);

      if (remainingMs <= 0) {
        handleFinishChug();
      } else {
        timerRef.current = requestAnimationFrame(tick);
      }
    };

    timerRef.current = requestAnimationFrame(tick);

    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [phase, totalDuration, handleFinishChug]);

  const handleEarlyFinish = () => {
    handleFinishChug();
  };

  const toggleSound = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
  };

  // Progress calculations: 0 to 100%
  const progressRatio = phase === 'active' 
    ? Math.max(0, Math.min(1, (totalDuration - timeLeft) / totalDuration))
    : (phase === 'finished' ? 1 : 0);
  const progressPercent = Math.round(progressRatio * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[600] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden select-none"
    >
      {/* Stadium Floodlight Visual Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-amber-500/20 blur-[130px] rounded-full" />
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-emerald-500/15 blur-[120px] rounded-full" />
        {phase === 'active' && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,158,11,0.12)_0%,_transparent_75%)] animate-pulse" />
        )}
      </div>

      {/* Top Header Bar */}
      <div className="relative z-10 w-full max-w-xl flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center p-1">
            <FootballBeerLogo size={20} glow={false} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                Official Chug Mode
              </span>
            </div>
            <p className="text-[11px] font-display font-black text-white uppercase tracking-tight">
              Gridiron Clock Challenge
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white transition-all active:scale-95"
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white transition-all active:scale-95"
            title="Exit Chug Mode"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="relative z-10 w-full max-w-lg my-auto py-4 flex flex-col items-center justify-center text-center">
        {/* Triggering Card Preview Chip */}
        <div className="mb-4 px-3.5 py-1.5 rounded-full bg-black/60 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg backdrop-blur-md max-w-md truncate">
          <Beer className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-bounce" />
          <span className="truncate">{card.title}</span>
          <span className="text-[10px] bg-amber-500/20 px-2 py-0.5 rounded-md text-amber-200 border border-amber-500/40 shrink-0">
            {card.action}
          </span>
        </div>

        {/* PHASE 1: GET READY COUNTDOWN */}
        {phase === 'countdown' && (
          <div className="space-y-6 py-6 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-amber-400 font-bold uppercase tracking-[0.3em] text-xs sm:text-sm flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Get Your Drink Ready</span>
            </motion.div>

            <AnimatePresence mode="popLayout">
              <motion.div
                key={countdownVal}
                initial={{ scale: 0.3, opacity: 0, rotate: -15 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-amber-500/20 via-black/80 to-amber-950/40 border-4 border-amber-400/80 shadow-[0_0_60px_rgba(245,158,11,0.5)] flex items-center justify-center"
              >
                <span className="text-7xl sm:text-8xl font-display font-black text-white tabular-nums drop-shadow-[0_4px_15px_rgba(0,0,0,0.9)]">
                  {countdownVal}
                </span>
              </motion.div>
            </AnimatePresence>

            <p className="text-white/60 text-xs sm:text-sm max-w-xs leading-relaxed">
              Whistle blows in {countdownVal}... Drink responsibly &amp; finish strong!
            </p>
          </div>
        )}

        {/* PHASE 2: ACTIVE CHUG COUNTDOWN & PROGRESS BAR */}
        {phase === 'active' && (
          <div className="w-full space-y-6 py-2 flex flex-col items-center">
            {/* Giant Dynamic Timer */}
            <div className="relative">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-6xl sm:text-8xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-100 to-amber-400 tabular-nums drop-shadow-[0_10px_25px_rgba(245,158,11,0.4)]">
                  {timeLeft.toFixed(1)}
                </span>
                <span className="text-2xl sm:text-3xl font-display font-black text-amber-400 uppercase">
                  sec
                </span>
              </div>

              {/* Floating Hype Pill */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], y: [0, -3, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-black uppercase tracking-wider"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>CHUG! CHUG! CHUG!</span>
              </motion.div>
            </div>

            {/* STADIUM PROGRESS BAR COMPONENT */}
            <div className="w-full space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white/70 px-1">
                <span className="flex items-center gap-1 text-amber-300">
                  <Beer className="w-3.5 h-3.5" /> Time Elapsed: {progressPercent}%
                </span>
                <span className="tabular-nums text-white/50">
                  {(totalDuration - timeLeft).toFixed(1)}s / {totalDuration.toFixed(1)}s
                </span>
              </div>

              {/* Outer Progress Track */}
              <div className="relative w-full h-7 sm:h-8 bg-black/80 rounded-2xl p-1 border-2 border-white/20 shadow-inner overflow-hidden">
                {/* Background Striped Grid */}
                <div 
                  className="absolute inset-0 opacity-15"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 10px, transparent 10px, transparent 20px)'
                  }}
                />

                {/* Animated Gradient Fill Bar */}
                <motion.div
                  className="h-full rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 relative overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.6)]"
                  style={{ width: `${progressPercent}%` }}
                  transition={{ ease: 'linear' }}
                >
                  {/* Glossy sheen overlay sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-marquee" />
                </motion.div>

                {/* Tracking Head Emblem */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 -ml-3 pointer-events-none transition-all duration-75"
                  style={{ left: `${Math.max(4, Math.min(96, progressPercent))}%` }}
                >
                  <div className="w-6 h-6 rounded-full bg-white text-black font-black text-[10px] flex items-center justify-center shadow-lg border border-amber-500 animate-pulse">
                    🍺
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Action: Early Finish / Bail Buttons */}
            <div className="w-full pt-4 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleEarlyFinish}
                className="w-full sm:w-2/3 py-4 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-emerald-950 font-display font-black rounded-2xl text-sm sm:text-base uppercase tracking-wider shadow-[0_10px_30px_rgba(16,185,129,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-5 h-5 stroke-[3]" />
                <span>Finished Drink! (Tap When Done)</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-1/3 py-4 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 font-bold rounded-2xl text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Bail / Timeout</span>
              </button>
            </div>
          </div>
        )}

        {/* PHASE 3: TOUCHDOWN / CHUG COMPLETED CELEBRATION */}
        {phase === 'finished' && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full space-y-6 py-4 flex flex-col items-center"
          >
            {/* Trophy Medallion */}
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-28 h-28 rounded-3xl bg-gradient-to-br from-amber-400 via-amber-500 to-emerald-600 p-1 shadow-[0_0_50px_rgba(245,158,11,0.5)] flex items-center justify-center"
              >
                <div className="w-full h-full bg-[#0d071c] rounded-[22px] flex items-center justify-center">
                  <Trophy className="w-14 h-14 text-amber-400 drop-shadow-[0_4px_12px_rgba(245,158,11,0.6)]" />
                </div>
              </motion.div>
              <div className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-emerald-500 text-black text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> WIN
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-4xl font-display font-black uppercase tracking-tight text-white leading-tight">
                Touchdown! Chug Complete!
              </h2>
              <p className="text-emerald-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                Full duration conquered like a Hall of Famer
              </p>
            </div>

            {/* Sips Rewarded Card */}
            <div className="w-full max-w-sm p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-around">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">Chug Time</span>
                <span className="text-xl font-display font-black text-amber-400 tabular-nums">
                  {totalDuration}s
                </span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">Sips Logged</span>
                <span className="text-xl font-display font-black text-emerald-400 tabular-nums">
                  +{Math.max(3, Math.min(8, Math.round(totalDuration)))}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full max-w-sm flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-display font-black rounded-xl text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-500/25 cursor-pointer"
              >
                Back to Field
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Safety Footer */}
      <div className="relative z-10 w-full max-w-md text-center pt-2">
        <p className="text-[10px] text-white/40 leading-relaxed">
          Safety First: Know your limit. Non-alcoholic drinks and water are always Hall of Fame moves. Never drink &amp; drive.
        </p>
      </div>
    </motion.div>
  );
}
