import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Beer, X, Radio } from 'lucide-react';
import { FootballMatch, MatchEvent } from '../services/soccerService';
import { sounds } from '../lib/sounds';
import { haptics } from '../lib/haptics';

interface PivotalAlertToastProps {
  match: FootballMatch;
  event: MatchEvent;
  onDismiss: () => void;
  onTakeDrink: (sips: number) => void;
}

export function PivotalAlertToast({
  match,
  event,
  onDismiss,
  onTakeDrink
}: PivotalAlertToastProps) {
  useEffect(() => {
    sounds.playChime?.();
    haptics.celebrate();
  }, []);

  const isRedCard = event.type === 'RED_CARD';
  const isGoal = event.type === 'GOAL' || event.type === 'TOUCHDOWN';

  return (
    <motion.div
      initial={{ y: -100, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -100, opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      className="fixed top-4 left-0 right-0 z-[400] flex justify-center px-4 pointer-events-none"
    >
      <div 
        className={`w-full max-w-lg rounded-2xl p-4 shadow-2xl backdrop-blur-2xl border-2 pointer-events-auto relative overflow-hidden ${
          isRedCard 
            ? 'bg-gradient-to-r from-red-950/95 via-[#2b0808]/95 to-black/95 border-red-500 shadow-[0_0_35px_rgba(239,68,68,0.4)]' 
            : isGoal
            ? 'bg-gradient-to-r from-amber-950/95 via-[#1a1202]/95 to-emerald-950/95 border-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.4)]'
            : 'bg-slate-950/95 border-blue-400 shadow-[0_0_35px_rgba(59,130,246,0.3)]'
        }`}
      >
        {/* Pulsing Accent Glow Bar */}
        <div 
          className={`absolute top-0 left-0 right-0 h-1 ${
            isRedCard ? 'bg-red-500 animate-pulse' : 'bg-gradient-to-r from-amber-400 to-emerald-400 animate-pulse'
          }`} 
        />

        <div className="flex items-start justify-between gap-3">
          {/* Emblem Icon */}
          <div className="shrink-0 mt-0.5">
            {isRedCard ? (
              <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 shadow-inner">
                <AlertTriangle className="w-5 h-5 animate-bounce" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 shadow-inner">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
            )}
          </div>

          {/* Alert Content */}
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span 
                className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  isRedCard 
                    ? 'bg-red-500 text-white font-display' 
                    : 'bg-amber-400 text-amber-950 font-display'
                }`}
              >
                {isRedCard ? 'RED CARD / EJECTION' : 'PIVOTAL GOAL / TD'}
              </span>
              <span className="text-[10px] text-white/50 font-bold">
                {match.homeTeam.name} {match.score.fullTime.home ?? 0} - {match.score.fullTime.away ?? 0} {match.awayTeam.name} ({event.minute})
              </span>
            </div>

            <h4 className="text-sm font-display font-black uppercase tracking-tight text-white leading-tight">
              {event.team}: {event.description}
            </h4>

            {/* Drink Consequence Banner */}
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between gap-2 mt-1.5">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 truncate">
                <Beer className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{event.sipAction}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  sounds.playSuccess();
                  haptics.sip();
                  onTakeDrink(2);
                  onDismiss();
                }}
                className="shrink-0 px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black uppercase tracking-wider transition-all active:scale-95 shadow-sm"
              >
                Log +2 Sips
              </button>
            </div>
          </div>

          {/* Close / Dismiss */}
          <button
            type="button"
            onClick={onDismiss}
            className="text-white/40 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors shrink-0"
            title="Dismiss Alert"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
