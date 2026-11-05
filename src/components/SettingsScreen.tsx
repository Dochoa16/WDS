import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  Bell, 
  BellOff, 
  Beer,
  RotateCcw, 
  Shield,
  ShieldAlert, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  Play, 
  Volume1, 
  Sparkles, 
  Layers,
  Lightbulb
} from 'lucide-react';
import { sounds } from '../lib/sounds';
import { haptics } from '../lib/haptics';
import { notificationService } from '../services/notificationService';
import { UserProfile } from '../types';
import { FavoriteTeamModal } from './FavoriteTeamModal';
import { getNFLTeam } from '../data/nflTeams';

interface SettingsScreenProps {
  onBack: () => void;
  isMuted: boolean;
  toggleSound: () => void;
  drinkPoints: number;
  theme?: 'stadium' | 'pitch-black';
  onToggleTheme?: (theme: 'stadium' | 'pitch-black') => void;
  onResetStats?: () => void;
  onRestartApp?: () => void;
  onOpenResponsibleDrinking?: () => void;
  onOpenTutorial?: () => void;
  onOpenDrinkTips?: () => void;
  profile?: UserProfile | null;
  onNavigateToProfile?: () => void;
  favoriteTeamId?: string | null;
  onSelectFavoriteTeam?: (teamId: string | null) => void;
}

export function SettingsScreen({
  onBack,
  isMuted,
  toggleSound,
  drinkPoints,
  onResetStats,
  onRestartApp,
  onOpenResponsibleDrinking,
  onOpenTutorial,
  onOpenDrinkTips,
  favoriteTeamId,
  onSelectFavoriteTeam
}: SettingsScreenProps) {
  // Notification states
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() => {
    return notificationService.isEnabled();
  });
  const [permissionState, setPermissionState] = useState<NotificationPermission>(() => {
    return notificationService.getPermission();
  });
  const [testAlertSent, setTestAlertSent] = useState(false);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const favoriteTeam = getNFLTeam(favoriteTeamId);

  // Sound preview playing state
  const [activeSoundPreview, setActiveSoundPreview] = useState<string | null>(null);

  // Granular notification preferences
  const [notifyTouchdowns, setNotifyTouchdowns] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('notify_touchdowns') !== 'false';
  });
  const [notifyRedCards, setNotifyRedCards] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('notify_redcards') !== 'false';
  });

  // Reset & Restart confirmation states
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  // Keep notification permission & enabled in sync
  useEffect(() => {
    const handleNotificationChange = () => {
      setNotificationsEnabled(notificationService.isEnabled());
      setPermissionState(notificationService.getPermission());
    };
    window.addEventListener('match-notifications-changed', handleNotificationChange);
    return () => {
      window.removeEventListener('match-notifications-changed', handleNotificationChange);
    };
  }, []);

  const handleToggleNotifications = async () => {
    sounds.playPop();
    haptics.light();

    if (!notificationsEnabled) {
      if (notificationService.isSupported() && notificationService.getPermission() !== 'granted') {
        const perm = await notificationService.requestPermission();
        setPermissionState(perm);
        if (perm === 'granted') {
          notificationService.setEnabled(true);
          setNotificationsEnabled(true);
        } else {
          notificationService.setEnabled(false);
          setNotificationsEnabled(false);
        }
      } else {
        notificationService.setEnabled(true);
        setNotificationsEnabled(true);
      }
    } else {
      notificationService.setEnabled(false);
      setNotificationsEnabled(false);
    }
  };

  const handlePlaySound = (name: string, fn: () => void) => {
    setActiveSoundPreview(name);
    haptics.light();
    fn();
    setTimeout(() => {
      setActiveSoundPreview(null);
    }, 600);
  };

  const handleTestAlert = () => {
    sounds.playTouchdown();
    haptics.celebrate();
    setTestAlertSent(true);

    notificationService.sendSystemNotification('Touchdown Kansas City! (Test Alert)', {
      body: '4th & Goal 2-yd rush into endzone! All players take 2 sips.',
      tag: 'test-pivotal-alert',
      requireInteraction: false
    });

    setTimeout(() => {
      setTestAlertSent(false);
    }, 3500);
  };

  const handleTogglePref = (key: string, current: boolean, setter: (val: boolean) => void) => {
    sounds.playPop();
    haptics.light();
    const next = !current;
    setter(next);
    localStorage.setItem(key, String(next));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="max-w-2xl mx-auto py-8 md:py-12 px-4 sm:px-6 space-y-8 relative z-10"
    >
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            haptics.light();
            onBack();
          }}
          className="text-xs font-black uppercase tracking-widest text-emerald-100/60 hover:text-white flex items-center gap-2 transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Gridiron</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/50">
            Preferences
          </span>
        </div>
      </div>

      {/* Screen Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-display font-black uppercase tracking-tight text-white flex items-center gap-3">
          App Settings
        </h1>
        <p className="text-sm text-white/60 font-medium">
          Control audio volume, live match alerts, haptic feedback, and game preferences.
        </p>
      </div>

      {/* SECTION 1: AUDIO & SOUND EFFECTS */}
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
              !isMuted 
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' 
                : 'bg-white/5 border-white/10 text-white/40'
            }`}>
              {!isMuted ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Stadium Sound Effects
              </h2>
              <p className="text-xs text-white/50">
                Play whistles, touchdowns, card flips, and hydration chimes
              </p>
            </div>
          </div>

          {/* Master Volume Toggle */}
          <button
            type="button"
            onClick={() => {
              toggleSound();
              haptics.light();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-sm active:scale-95 ${
              !isMuted 
                ? 'bg-emerald-500 text-white shadow-emerald-500/25 hover:bg-emerald-400' 
                : 'bg-white/10 text-white/60 hover:bg-white/15'
            }`}
          >
            {!isMuted ? 'Sound On' : 'Muted'}
          </button>
        </div>

        {/* Sound FX Preview Soundboard */}
        <div className="pt-3 border-t border-white/5 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/40">
            Preview Game Sounds:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              type="button"
              disabled={isMuted}
              onClick={() => handlePlaySound('whistle', () => sounds.playWhistle())}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                isMuted 
                  ? 'opacity-40 cursor-not-allowed border-white/5 bg-white/[0.02]' 
                  : activeSoundPreview === 'whistle'
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-white'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80 hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              <Play className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <div className="truncate">
                <p className="text-xs font-bold leading-none">Whistle</p>
                <p className="text-[10px] text-white/40">Referee call</p>
              </div>
            </button>

            <button
              type="button"
              disabled={isMuted}
              onClick={() => handlePlaySound('touchdown', () => sounds.playTouchdown())}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                isMuted 
                  ? 'opacity-40 cursor-not-allowed border-white/5 bg-white/[0.02]' 
                  : activeSoundPreview === 'touchdown'
                  ? 'bg-amber-500/20 border-amber-500/50 text-white'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80 hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <div className="truncate">
                <p className="text-xs font-bold leading-none">Touchdown</p>
                <p className="text-[10px] text-white/40">Stadium fanfare</p>
              </div>
            </button>


            <button
              type="button"
              disabled={isMuted}
              onClick={() => handlePlaySound('pop', () => sounds.playPop())}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                isMuted 
                  ? 'opacity-40 cursor-not-allowed border-white/5 bg-white/[0.02]' 
                  : activeSoundPreview === 'pop'
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-white'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80 hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              <Volume1 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <div className="truncate">
                <p className="text-xs font-bold leading-none">Card Snap</p>
                <p className="text-[10px] text-white/40">Dealing cards</p>
              </div>
            </button>

            <button
              type="button"
              disabled={isMuted}
              onClick={() => handlePlaySound('pack', () => sounds.playPackOpen())}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                isMuted 
                  ? 'opacity-40 cursor-not-allowed border-white/5 bg-white/[0.02]' 
                  : activeSoundPreview === 'pack'
                  ? 'bg-amber-500/20 border-amber-500/50 text-white'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80 hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <div className="truncate">
                <p className="text-xs font-bold leading-none">Pack Unlock</p>
                <p className="text-[10px] text-white/40">Card reveal</p>
              </div>
            </button>

            <button
              type="button"
              disabled={isMuted}
              onClick={() => handlePlaySound('chime', () => sounds.playChime())}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                isMuted 
                  ? 'opacity-40 cursor-not-allowed border-white/5 bg-white/[0.02]' 
                  : activeSoundPreview === 'chime'
                  ? 'bg-purple-500/20 border-purple-500/50 text-white'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80 hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              <Play className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <div className="truncate">
                <p className="text-xs font-bold leading-none">Victory Chime</p>
                <p className="text-[10px] text-white/40">Recap fanfare</p>
              </div>
            </button>

            <button
              type="button"
              disabled={isMuted}
              onClick={() => handlePlaySound('shuffle', () => sounds.playShuffle())}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                isMuted 
                  ? 'opacity-40 cursor-not-allowed border-white/5 bg-white/[0.02]' 
                  : activeSoundPreview === 'shuffle'
                  ? 'bg-amber-500/20 border-amber-500/50 text-white'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80 hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <div className="truncate">
                <p className="text-xs font-bold leading-none">Card Shuffle</p>
                <p className="text-[10px] text-white/40">Tactile deck draw</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: LIVE MATCH PUSH NOTIFICATIONS */}
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
              notificationsEnabled 
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' 
                : 'bg-white/5 border-white/10 text-white/40'
            }`}>
              {notificationsEnabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">Live Match Alerts</h2>
                {permissionState === 'granted' ? (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Permitted
                  </span>
                ) : permissionState === 'denied' ? (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 bg-red-500/10 border border-red-500/30 px-2 py-0.5 rounded-full">
                    <AlertCircle className="w-3 h-3" /> Blocked
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full">
                    Prompt Needed
                  </span>
                )}
              </div>
              <p className="text-xs text-white/50">
                Push notifications for touchdowns, goals, red cards, and pivotal drinking moments
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleNotifications}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-sm active:scale-95 ${
              notificationsEnabled 
                ? 'bg-emerald-500 text-white shadow-emerald-500/25 hover:bg-emerald-400' 
                : 'bg-white/10 text-white/60 hover:bg-white/15'
            }`}
          >
            {notificationsEnabled ? 'Enabled' : 'Muted'}
          </button>
        </div>

        {/* Notification Preferences & Test Alert Button */}
        <div className="pt-3 border-t border-white/5 space-y-3">
          <div className="space-y-2">
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors cursor-pointer">
              <div className="text-xs">
                <p className="font-semibold text-white">Touchdowns & Field Goals</p>
                <p className="text-[11px] text-white/40">Instant alert when team scores or enters red zone</p>
              </div>
              <input 
                type="checkbox"
                checked={notifyTouchdowns}
                onChange={() => handleTogglePref('notify_touchdowns', notifyTouchdowns, setNotifyTouchdowns)}
                className="w-4 h-4 rounded text-emerald-500 bg-black/40 border-white/20 focus:ring-emerald-500 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors cursor-pointer">
              <div className="text-xs">
                <p className="font-semibold text-white">Red Cards & Player Ejections</p>
                <p className="text-[11px] text-white/40">High-penalty events requiring group sips</p>
              </div>
              <input 
                type="checkbox"
                checked={notifyRedCards}
                onChange={() => handleTogglePref('notify_redcards', notifyRedCards, setNotifyRedCards)}
                className="w-4 h-4 rounded text-emerald-500 bg-black/40 border-white/20 focus:ring-emerald-500 cursor-pointer"
              />
            </label>

          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
            <button
              type="button"
              onClick={handleTestAlert}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Bell className="w-3.5 h-3.5 text-amber-400" />
              <span>Send Test Gameday Alert</span>
            </button>

            {testAlertSent && (
              <span className="text-xs text-emerald-400 font-semibold animate-fade-in flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Test notification dispatched!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* SECTION: FAVORITE NFL TEAM */}
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Favorite NFL Team
              </h2>
              <p className="text-xs text-white/50">
                Display your squad logo on the home screen &amp; live cards
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              haptics.light();
              setIsTeamModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
          >
            {favoriteTeam ? 'Change Team' : 'Choose Team'}
          </button>
        </div>

        {/* Selected Team Card / Preview */}
        <div className="pt-2 border-t border-white/5">
          {favoriteTeam ? (
            <div 
              onClick={() => {
                sounds.playPop();
                haptics.light();
                setIsTeamModalOpen(true);
              }}
              className="p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer hover:brightness-110 transition-all active:scale-[0.99]"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                borderColor: `${favoriteTeam.primaryColor}66`
              }}
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-xl p-1 bg-white/10 border flex items-center justify-center shrink-0 shadow-sm"
                  style={{ borderColor: favoriteTeam.secondaryColor }}
                >
                  <img
                    src={favoriteTeam.logo}
                    alt={favoriteTeam.fullName}
                    className="w-10 h-10 object-contain drop-shadow"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-display font-black text-white uppercase tracking-tight">
                      {favoriteTeam.fullName}
                    </span>
                    <span 
                      className="text-[9px] font-mono font-black uppercase px-1.5 py-0.5 rounded text-white"
                      style={{ backgroundColor: favoriteTeam.primaryColor }}
                    >
                      {favoriteTeam.abbr}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/50">
                    {favoriteTeam.conference} • {favoriteTeam.division} Division
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold shrink-0">
                <span className="hidden sm:inline">Active Badge</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                setIsTeamModalOpen(true);
              }}
              className="w-full py-4 px-4 rounded-xl border border-dashed border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-white/60 hover:text-white transition-all flex items-center justify-center gap-2 text-xs font-bold cursor-pointer active:scale-[0.99]"
            >
              <Shield className="w-4 h-4 text-amber-400" />
              <span>No favorite team selected — Tap to choose from all 32 NFL teams</span>
            </button>
          )}
        </div>
      </div>

      {/* SECTION 3: GAMEDAY SESSION & RESPONSIBLE DRINKING */}
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
            <Beer className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Match Day Session &amp; Safety</h2>
            <p className="text-xs text-white/50">
              Current Session: {drinkPoints} sips logged
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {onOpenResponsibleDrinking && (
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onOpenResponsibleDrinking();
              }}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white">Responsible Guidelines</span>
              </div>
              <span className="text-[10px] text-white/40 uppercase font-bold group-hover:text-white transition-colors">
                View
              </span>
            </button>
          )}

          {onOpenTutorial && (
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onOpenTutorial();
              }}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white">How to Play Tutorial</span>
              </div>
              <span className="text-[10px] text-white/40 uppercase font-bold group-hover:text-white transition-colors">
                Open
              </span>
            </button>
          )}

          {onOpenDrinkTips && (
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onOpenDrinkTips();
              }}
              className="p-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-left transition-all flex items-center justify-between group cursor-pointer sm:col-span-2"
            >
              <div className="flex items-center gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <div>
                  <span className="text-xs font-bold text-white block">Drink Pacing &amp; Pack Tips</span>
                  <span className="text-[10px] text-amber-300/70">Beer (12 sips), Cocktails (10 sips), Wine (8 sips)</span>
                </div>
              </div>
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                View Guide
              </span>
            </button>
          )}
        </div>

        {/* Reset Session Stats */}
        {onResetStats && (
          <div className="pt-3 border-t border-white/5">
            {!showResetConfirm ? (
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="w-full py-2.5 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5 text-red-400" />
                <span>Reset Current Session Sips</span>
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 space-y-2">
                <p className="text-xs font-bold text-red-200">
                  Are you sure you want to reset your match day sips counter?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playSweep();
                      haptics.light();
                      onResetStats();
                      setShowResetConfirm(false);
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Restart Full App */}
        {onRestartApp && (
          <div className="pt-3 border-t border-white/5">
            {!showRestartConfirm ? (
              <button
                type="button"
                onClick={() => setShowRestartConfirm(true)}
                className="w-full py-2.5 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Restart Full App (Fresh Start)</span>
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 space-y-2">
                <p className="text-xs font-bold text-amber-200">
                  Restart full app? This clears current cards &amp; stats, and restarts the session with the kickoff safety pledge.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playSweep();
                      haptics.light();
                      setShowRestartConfirm(false);
                      onRestartApp();
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Confirm Restart
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRestartConfirm(false)}
                    className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Favorite NFL Team Selector Modal */}
      <FavoriteTeamModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        selectedTeamId={favoriteTeamId}
        onSelectTeam={(teamId) => onSelectFavoriteTeam?.(teamId)}
      />
    </motion.div>
  );
}
