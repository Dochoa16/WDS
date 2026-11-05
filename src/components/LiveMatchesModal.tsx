import React from 'react';
import { motion } from 'motion/react';
import { Bell, BellRing, BellOff, Radio, Check, X, Zap, AlertTriangle } from 'lucide-react';
import { FootballMatch } from '../services/soccerService';
import { sounds } from '../lib/sounds';
import { haptics } from '../lib/haptics';

interface LiveMatchesModalProps {
  matches: FootballMatch[];
  trackedIds: number[];
  onToggleTrack: (matchId: number) => void;
  permission: NotificationPermission;
  onRequestPermission: () => Promise<void>;
  onSimulateEvent: (type: 'RED_CARD' | 'TOUCHDOWN') => void;
  onClose: () => void;
}

export function LiveMatchesModal({
  matches,
  trackedIds,
  onToggleTrack,
  permission,
  onRequestPermission,
  onSimulateEvent,
  onClose
}: LiveMatchesModalProps) {
  const isPermissionGranted = permission === 'granted';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[450] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative z-10 w-full max-w-xl bg-[#0c0517] border border-emerald-500/30 rounded-3xl p-5 sm:p-7 space-y-6 shadow-2xl text-left my-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-inner">
              <Radio className="w-5 h-5 animate-pulse text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-display font-black uppercase italic tracking-tight text-white flex items-center gap-2">
                <span>Live Match Tracker</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              </h2>
              <p className="text-[11px] text-white/50 font-medium">Real-time alerts for Red Cards &amp; Goals</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/60 hover:text-white transition-all"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Browser Push Permission Banner */}
        <div 
          className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-center justify-between gap-3 ${
            isPermissionGranted
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : permission === 'denied'
              ? 'bg-red-950/30 border-red-500/30 text-red-200'
              : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl shrink-0 ${
              isPermissionGranted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
            }`}>
              {isPermissionGranted ? (
                <BellRing className="w-5 h-5 animate-bounce" />
              ) : permission === 'denied' ? (
                <BellOff className="w-5 h-5" />
              ) : (
                <Bell className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider">
                {isPermissionGranted ? 'Push Notifications Active' : permission === 'denied' ? 'Notifications Blocked' : 'Enable Live Push Alerts'}
              </div>
              <p className="text-[11px] opacity-70 leading-snug">
                {isPermissionGranted 
                  ? 'You will receive device alerts when a tracked match has a red card or goal.' 
                  : permission === 'denied'
                  ? 'Notifications are blocked in your browser settings. In-app alerts remain active.'
                  : 'Get instant alerts even when this tab is in the background or device is locked.'}
              </p>
            </div>
          </div>

          {!isPermissionGranted && permission !== 'denied' && (
            <button
              type="button"
              onClick={async () => {
                sounds.playPop();
                haptics.light();
                await onRequestPermission();
              }}
              className="shrink-0 w-full sm:w-auto px-4 py-2 bg-amber-400 hover:bg-amber-300 text-black text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Enable Alerts
            </button>
          )}

          {isPermissionGranted && (
            <span className="shrink-0 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Active
            </span>
          )}
        </div>

        {/* Live Matches List */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-white/40 px-1">
            <span>Live Gridiron Games ({matches.length})</span>
            <span>Tap to Track / Alert</span>
          </div>

          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {matches.map((m) => {
              const isTracked = trackedIds.includes(m.id);
              const hasRedCard = m.latestEvent?.type === 'RED_CARD';
              const hasGoal = m.latestEvent?.type === 'GOAL' || m.latestEvent?.type === 'TOUCHDOWN';

              return (
                <div
                  key={m.id}
                  className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    isTracked 
                      ? 'bg-white/[0.08] border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase tracking-tight text-white">
                        {m.homeTeam.name}
                      </span>
                      <div className="bg-black/60 px-2 py-0.5 rounded-md text-xs font-black tabular-nums border border-white/10 text-wc-gold">
                        {m.score.fullTime.home ?? 0} - {m.score.fullTime.away ?? 0}
                      </div>
                      <span className="text-xs font-black uppercase tracking-tight text-white">
                        {m.awayTeam.name}
                      </span>

                      <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                        m.status === 'IN_PLAY' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-white/10 text-white/40'
                      }`}>
                        {m.minute || m.status}
                      </span>
                    </div>

                    {/* Latest Pivotal Moment Badge */}
                    {m.latestEvent && (
                      <div className="flex items-center gap-1.5 text-[10px] font-medium text-white/70">
                        {hasRedCard && (
                          <span className="text-[9px] font-black uppercase bg-red-500 text-white px-1.5 py-0.5 rounded">
                            RED CARD
                          </span>
                        )}
                        {hasGoal && (
                          <span className="text-[9px] font-black uppercase bg-amber-400 text-black px-1.5 py-0.5 rounded">
                            GOAL / TD
                          </span>
                        )}
                        <span className="truncate">{m.latestEvent.description}</span>
                      </div>
                    )}
                  </div>

                  {/* Track Toggle Button */}
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      haptics.light();
                      onToggleTrack(m.id);
                    }}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 active:scale-95 ${
                      isTracked 
                        ? 'bg-emerald-500 text-black font-display shadow-md shadow-emerald-500/20' 
                        : 'bg-white/10 hover:bg-white/20 text-white/70 hover:text-white border border-white/10'
                    }`}
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>{isTracked ? 'Tracking' : 'Track'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Instant Test Simulator Bar */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-white/50">
            <span>Test Live Pivotal Alerts</span>
            <span className="text-emerald-400 font-bold">Simulate Event</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onSimulateEvent('TOUCHDOWN');
              }}
              className="py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Simulate Goal/TD</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onSimulateEvent('RED_CARD');
              }}
              className="py-2 px-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
              <span>Simulate Red Card</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
