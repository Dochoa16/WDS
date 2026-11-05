/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beer, 
  ArrowRight,
  Activity,
  AlertTriangle,
  PlayCircle,
  Dices,
  Trash2,
  PackageOpen,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  LayoutGrid,
  List,
  HelpCircle,
  Home,
  LogIn,
  Car,
  ShieldAlert,
  CheckCircle2,
  HeartHandshake,
  Award,
  RotateCcw,
  Flame,
  Zap,
  ChevronsLeftRight,
  X,
  Lightbulb
} from 'lucide-react';
import { 
  doc, 
  setDoc, 
  onSnapshot, 
  serverTimestamp 
} from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';
import { db, auth, signInWithGoogle, reportAndParseError } from './lib/firebase';
import { sounds } from './lib/sounds';
import { haptics } from './lib/haptics';
import { PackType, DrinkingCard, UserProfile, AppUser } from './types';
import { getThreeCardsFromPack, getOneNewCard } from './constants';
import { FOOTBALL_AVATARS, DEFAULT_FOOTBALL_AVATAR } from './constants/avatars';
import { FootballBeerLogo } from './components/FootballBeerLogo';
import { ScoresScreen } from './components/ScoresScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { 
  PokemonFootballPack, 
  NeonGridironBallEmblem, 
  NeonGridironHelmetEmblem, 
  NeonLombardiTrophyEmblem 
} from './components/PokemonFootballPack';
import { SipDistributionChart } from './components/SipDistributionChart';
import { Neon3DCardTitle } from './components/Neon3DCardTitle';
import { RecapConfetti } from './components/RecapConfetti';
import { CardLiquidFill } from './components/CardLiquidFill';
import { FavoriteTeamModal } from './components/FavoriteTeamModal';
import { DynamicFootballFieldBackground } from './components/DynamicFootballFieldBackground';
import { DrinkTipsModal } from './components/DrinkTipsModal';
import { User as LucideUser, Camera, Settings, LogOut } from 'lucide-react';

import { FootballMatch, fetchLiveMatches } from './services/soccerService';

function LiveTicker({ onOpenScores }: { onOpenScores?: () => void }) {
  const [matches, setMatches] = useState<FootballMatch[]>([]);

  useEffect(() => {
    let isMounted = true;
    fetchLiveMatches().then((data) => {
      if (isMounted) setMatches(data);
    });
    const interval = setInterval(() => {
      fetchLiveMatches().then((data) => {
        if (isMounted) setMatches(data);
      });
    }, 60000); // 1 minute
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  if (matches.length === 0) return null;

  return (
    <div 
      onClick={() => {
        if (onOpenScores) {
          sounds.playPop();
          haptics.light();
          onOpenScores();
        }
      }}
      className="bg-black/60 backdrop-blur-xl border-b border-white/10 overflow-hidden py-1.5 relative z-50 cursor-pointer hover:bg-black/80 transition-colors group"
      title="Click to view live football scores & upcoming schedule"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {[...matches, ...matches].map((m, i) => (
          <div key={`${m.id}-${i}`} className="inline-flex items-center mx-5 gap-3 px-3 py-0.5 rounded-full bg-white/5 border border-white/5 group-hover:border-white/20 transition-all">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black text-white uppercase tracking-tighter">{m.homeTeam.abbr || m.homeTeam.name}</span>
              <div className="flex items-center gap-1 bg-black/60 px-1.5 py-0.5 rounded text-[10px] font-black tabular-nums border border-white/10 shadow-inner">
                <span className={m.status === 'IN_PLAY' ? 'text-amber-400 font-bold' : 'text-white/60'}>{m.score.fullTime.home ?? '-'}</span>
                <span className="text-white/30">-</span>
                <span className={m.status === 'IN_PLAY' ? 'text-amber-400 font-bold' : 'text-white/60'}>{m.score.fullTime.away ?? '-'}</span>
              </div>
              <span className="text-[10px] font-black text-white uppercase tracking-tighter">{m.awayTeam.abbr || m.awayTeam.name}</span>
            </div>
            {m.status === 'IN_PLAY' && (
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]" />
                <span className="text-[9px] font-black text-red-400 uppercase italic tracking-widest">{m.minute || 'LIVE'}</span>
              </div>
            )}
            {m.status === 'SCHEDULED' && (
              <span className="text-[9px] font-bold text-blue-300 uppercase tracking-wide">{m.minute || 'UPCOMING'}</span>
            )}
            {m.status === 'FINISHED' && (
              <span className="text-[9px] font-black text-white/30 uppercase">FINAL</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<User | AppUser | null>(() => {
    if (typeof window !== 'undefined') {
      const savedGuest = localStorage.getItem('guestUser');
      if (savedGuest) {
        try {
          return JSON.parse(savedGuest);
        } catch {
          return null;
        }
      }
    }
    return null;
  });
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    if (typeof window !== 'undefined') {
      const savedProfile = localStorage.getItem('guestProfile');
      if (savedProfile) {
        try {
          return JSON.parse(savedProfile);
        } catch {
          return null;
        }
      }
    }
    return null;
  });
  const [authLoading, setAuthLoading] = useState(true);
  const [appMode, setAppMode] = useState<'home' | 'solo' | 'profile' | 'scores' | 'settings' | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('appMode');
      if (saved === 'multiplayer') return 'solo';
      return (saved as 'home' | 'solo' | 'profile' | 'scores' | 'settings' | null) || 'home';
    }
    return null;
  });
  const [error, setError] = useState<string | null>(null);
  
  // Solo Mode Persistence
  const [soloCurrentCard, setSoloCurrentCard] = useState<DrinkingCard | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('soloCurrentCard');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });
  const [soloPendingCards, setSoloPendingCards] = useState<DrinkingCard[] | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('soloPendingCards');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });
  const [soloDrinkPoints, setSoloDrinkPoints] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('soloDrinkPoints');
      return saved ? parseInt(saved, 10) : 0;
    }
    return 0;
  });
  const [soloCardSips, setSoloCardSips] = useState<Record<string, number>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('soloCardSips');
      return saved ? JSON.parse(saved) : {};
    }
    return {};
  });
  
  const [theme, setTheme] = useState<'stadium' | 'pitch-black'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('app_theme');
      if (savedTheme === 'pitch-black' || savedTheme === 'stadium') {
        return savedTheme;
      }
    }
    return 'stadium';
  });

  const handleToggleTheme = (newTheme: 'stadium' | 'pitch-black') => {
    setTheme(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('app_theme', newTheme);
      document.documentElement.classList.toggle('pitch-black', newTheme === 'pitch-black');
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('pitch-black', theme === 'pitch-black');
    }
  }, [theme]);

  const [isMuted, setIsMuted] = useState(() => sounds.isMuted());
  const [showGameRecap, setShowGameRecap] = useState(false);
  const [favoriteTeamId, setFavoriteTeamId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('favoriteNFLTeam') || null;
    }
    return null;
  });
  const [isHomeTeamModalOpen, setIsHomeTeamModalOpen] = useState(false);
  const [showDrinkTipsModal, setShowDrinkTipsModal] = useState(false);
  
  const [showOnboarding, setShowOnboarding] = useState(() => {
    if (typeof window !== 'undefined') {
      const hasSeen = localStorage.getItem('watch_draw_sip_tutorial_completed_v1') || localStorage.getItem('hasSeenOnboarding');
      return !hasSeen;
    }
    return false;
  });

  const handleCloseOnboarding = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('hasSeenOnboarding', 'true');
      localStorage.setItem('watch_draw_sip_tutorial_completed_v1', 'true');
    }
    setShowOnboarding(false);
  };

  const toggleSound = () => {
    const next = sounds.toggleMute();
    setIsMuted(next);
  };

  // Responsible drinking reminder pop-up:
  // Shows ONLY once upon initial download/session, NOT every time the app is opened
  const [showResponsibleDrinkingReminder, setShowResponsibleDrinkingReminder] = useState(() => {
    if (typeof window !== 'undefined') {
      const hasAgreed = localStorage.getItem('hasAgreedSafetyPledge');
      return hasAgreed !== 'true';
    }
    return false;
  });

  const handleAgreeSafetyPledge = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('hasAgreedSafetyPledge', 'true');
    }
    setShowResponsibleDrinkingReminder(false);
  };

  // Full app restart handler
  const handleRestartApp = () => {
    if (typeof window !== 'undefined') {
      [
        'appMode',
        'soloCurrentCard',
        'soloPendingCards',
        'soloDrinkPoints',
        'soloCardSips'
      ].forEach(k => localStorage.removeItem(k));
    }
    setSoloCurrentCard(null);
    setSoloPendingCards(null);
    setSoloDrinkPoints(0);
    setSoloCardSips({});
    setAppMode('home');
  };

  // Play as Guest handler
  const handlePlayAsGuest = () => {
    const guestUser: AppUser = {
      uid: 'guest_' + Math.random().toString(36).substring(2, 9),
      displayName: 'Gridiron QB',
      isGuest: true
    };
    const initialGuestProfile: UserProfile = {
      uid: guestUser.uid,
      displayName: guestUser.displayName || 'Gridiron QB',
      avatarUrl: DEFAULT_FOOTBALL_AVATAR
    };
    localStorage.setItem('guestUser', JSON.stringify(guestUser));
    localStorage.setItem('guestProfile', JSON.stringify(initialGuestProfile));
    setUser(guestUser);
    setUserProfile(initialGuestProfile);
    setAppMode('home');
  };

  const handleSignOut = () => {
    ['appMode', 'soloCurrentCard', 'soloPendingCards', 'soloDrinkPoints', 'soloCardSips', 'guestUser', 'guestProfile', 'favoriteNFLTeam'].forEach(k => localStorage.removeItem(k));
    setAppMode(null);
    setSoloCurrentCard(null);
    setSoloPendingCards(null);
    setSoloDrinkPoints(0);
    setSoloCardSips({});
    setFavoriteTeamId(null);
    if (auth.currentUser) {
      auth.signOut().catch((e) => console.warn('Sign out notice:', e));
    }
    setUser(null);
    setUserProfile(null);
  };

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        localStorage.removeItem('guestUser');
        setUser(u);
        if (!appMode) setAppMode('home');
      } else {
        setUser((prev) => {
          if ((prev as AppUser)?.isGuest) return prev;
          return null;
        });
      }
      setAuthLoading(false);
    });
    return unsubscribe;
  }, [appMode]);

  // Profile Sync
  useEffect(() => {
    if (!user || (user as AppUser).isGuest || user.uid.startsWith('guest_') || !auth.currentUser) return;

    const unsubProfile = onSnapshot(doc(db, 'users', user.uid), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as UserProfile;
        setUserProfile(data);
        if (data.favoriteTeam && !localStorage.getItem('favoriteNFLTeam')) {
          setFavoriteTeamId(data.favoriteTeam);
          localStorage.setItem('favoriteNFLTeam', data.favoriteTeam);
        }
      } else {
        // Create initial profile
        const initialProfile = {
          uid: user.uid,
          displayName: user.displayName || 'Player',
          avatarUrl: (user as User).photoURL || DEFAULT_FOOTBALL_AVATAR,
          favoriteTeam: favoriteTeamId || null,
          updatedAt: serverTimestamp()
        };
        setDoc(doc(db, 'users', user.uid), initialProfile).catch((err) => {
          console.warn("Could not save initial user profile:", err);
        });
      }
    }, (snapshotError) => {
      console.warn("Profile snapshot notice:", snapshotError);
    });

    return unsubProfile;
  }, [user, favoriteTeamId]);

  // Favorite NFL Team sync to localStorage and Firestore
  useEffect(() => {
    if (favoriteTeamId) {
      localStorage.setItem('favoriteNFLTeam', favoriteTeamId);
    } else {
      localStorage.removeItem('favoriteNFLTeam');
    }

    if (user && !(user as AppUser).isGuest && !user.uid.startsWith('guest_') && auth.currentUser) {
      setDoc(doc(db, 'users', user.uid), { 
        favoriteTeam: favoriteTeamId || null,
        updatedAt: serverTimestamp()
      }, { merge: true }).catch((err) => {
        console.warn('Could not sync favorite NFL team to profile:', err);
      });
    }
  }, [favoriteTeamId, user]);



  useEffect(() => {
    if (appMode) localStorage.setItem('appMode', appMode);
  }, [appMode]);

  useEffect(() => {
    localStorage.setItem('soloDrinkPoints', soloDrinkPoints.toString());
  }, [soloDrinkPoints]);

  useEffect(() => {
    localStorage.setItem('soloCardSips', JSON.stringify(soloCardSips));
  }, [soloCardSips]);

  useEffect(() => {
    if (soloCurrentCard) localStorage.setItem('soloCurrentCard', JSON.stringify(soloCurrentCard));
    else localStorage.removeItem('soloCurrentCard');
  }, [soloCurrentCard]);

  useEffect(() => {
    if (soloPendingCards) localStorage.setItem('soloPendingCards', JSON.stringify(soloPendingCards));
    else localStorage.removeItem('soloPendingCards');
  }, [soloPendingCards]);



  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 8000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  if (authLoading) return (
    <div className="min-h-screen bg-emerald-deep flex items-center justify-center text-white font-sans relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, #10b981 0%, transparent 50%), radial-gradient(circle at 20% 80%, #064e3b 0%, transparent 50%)' }}></div>
      <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        className="relative z-10"
      >
        <Activity className="w-12 h-12 text-emerald-500" />
      </motion.div>
    </div>
  );

  return (
    <>
      {/* Onboarding Tutorial: Pops up only once on first download and open */}
      <AnimatePresence>
        {showOnboarding && (
          <Onboarding onClose={handleCloseOnboarding} />
        )}
      </AnimatePresence>

      {/* Safety Pledge: Shown after onboarding or if not agreed yet */}
      <AnimatePresence>
        {!showOnboarding && showResponsibleDrinkingReminder && (
          <ResponsibleDrinkingModal 
            onAgree={handleAgreeSafetyPledge} 
          />
        )}
      </AnimatePresence>

      {/* Match Day Drink Tips & Pacing Guide Modal */}
      <DrinkTipsModal
        isOpen={showDrinkTipsModal}
        onClose={() => setShowDrinkTipsModal(false)}
      />

      {!user ? (
        <LoginScreen onLogin={signInWithGoogle} onPlayAsGuest={handlePlayAsGuest} />
      ) : (
        <div className={`min-h-screen ${theme === 'pitch-black' ? 'bg-[#000000]' : 'bg-emerald-deep'} text-white font-sans selection:bg-emerald-500/30 relative overflow-hidden transition-colors duration-500`}>
          <LiveTicker onOpenScores={() => setAppMode('scores')} />
          {theme === 'stadium' ? (
            <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, #10b981 0%, transparent 50%), radial-gradient(circle at 20% 80%, #064e3b 0%, transparent 50%)' }} />
          ) : (
            <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 0%, #374151 0%, transparent 70%)' }} />
          )}
          
          {/* Subtle Dynamic Football Gridiron Background */}
          <DynamicFootballFieldBackground />

          {/* Match Day Recap Modal */}
          <AnimatePresence>
            {showGameRecap && (
              <GameRecapModal
                drinkPoints={soloDrinkPoints}
                cardSips={soloCardSips}
                onClose={() => setShowGameRecap(false)}
                onReset={() => {
                  setSoloCurrentCard(null);
                  setSoloPendingCards(null);
                  setSoloDrinkPoints(0);
                  setSoloCardSips({});
                  setShowGameRecap(false);
                }}
              />
            )}
          </AnimatePresence>

          {/* Favorite NFL Team Selection Modal (accessible from Home Screen badge or Settings) */}
          <FavoriteTeamModal
            isOpen={isHomeTeamModalOpen}
            onClose={() => setIsHomeTeamModalOpen(false)}
            selectedTeamId={favoriteTeamId}
            onSelectTeam={(teamId) => {
              setFavoriteTeamId(teamId);
            }}
          />

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -100, opacity: 0 }}
                className="fixed top-0 left-0 right-0 z-[300] p-4 flex justify-center pointer-events-none"
              >
                <div className="bg-red-500/90 backdrop-blur-xl border border-red-400/30 p-4 rounded-2xl shadow-2xl flex items-center gap-4 max-w-lg pointer-events-auto">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-bold text-sm leading-tight">{error}</p>
                  </div>
                  <button 
                    onClick={() => setError(null)}
                    className="p-1 px-3 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    Dismiss
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative z-10 min-h-screen">
            <AnimatePresence mode="wait">
              {appMode === 'home' && (
                <HomeScreen 
                  onSelectMode={(mode) => {
                    if (mode === 'onboarding') {
                      setShowOnboarding(true);
                    } else {
                      setAppMode(mode as 'solo' | 'profile' | 'scores' | 'settings');
                    }
                  }} 
                  onSelectPack={(pack) => {
                    haptics.cardDraw();
                    const newCards = getThreeCardsFromPack(pack);
                    setSoloPendingCards(newCards);
                    setSoloCurrentCard(newCards[0] || null);
                    setAppMode('solo');
                  }}
                  onOpenResponsibleDrinking={() => setShowResponsibleDrinkingReminder(true)}
                  onSignOut={handleSignOut}
                  profile={userProfile} 
                  hasActiveGame={Boolean(soloCurrentCard || (soloPendingCards && soloPendingCards.length > 0))}
                  drinkPoints={soloDrinkPoints}
                  onOpenRecap={() => setShowGameRecap(true)}
                  activeCardCount={soloPendingCards?.length || (soloCurrentCard ? 1 : 0)}
                  onOpenDrinkTips={() => setShowDrinkTipsModal(true)}
                />
              )}

              {appMode === 'scores' && (
                <ScoresScreen 
                  onBack={() => setAppMode('home')}
                  onSelectPack={(pack) => {
                    haptics.cardDraw();
                    const newCards = getThreeCardsFromPack(pack);
                    setSoloPendingCards(newCards);
                    setSoloCurrentCard(newCards[0] || null);
                    setAppMode('solo');
                  }}
                />
              )}

              {appMode === 'settings' && (
                <SettingsScreen 
                  onBack={() => setAppMode('home')}
                  isMuted={isMuted}
                  toggleSound={toggleSound}
                  drinkPoints={soloDrinkPoints}
                  theme={theme}
                  onToggleTheme={handleToggleTheme}
                  onResetStats={() => {
                    setSoloDrinkPoints(0);
                    setSoloCardSips({});
                    if (typeof window !== 'undefined') {
                      localStorage.removeItem('soloDrinkPoints');
                      localStorage.removeItem('soloCardSips');
                    }
                  }}
                  onRestartApp={handleRestartApp}
                  onOpenResponsibleDrinking={() => setShowResponsibleDrinkingReminder(true)}
                  onOpenTutorial={() => setShowOnboarding(true)}
                  onOpenDrinkTips={() => setShowDrinkTipsModal(true)}
                  profile={userProfile}
                  onNavigateToProfile={() => setAppMode('profile')}
                  favoriteTeamId={favoriteTeamId}
                  onSelectFavoriteTeam={setFavoriteTeamId}
                />
              )}

              {appMode === 'profile' && (
                <ProfileScreen onBack={() => setAppMode('home')} profile={userProfile} user={user!} onSignOut={handleSignOut} onUpdateProfile={setUserProfile} onError={setError} />
              )}

              {appMode === 'solo' && (
                <SoloRoom 
                  onExit={() => {
                    setAppMode('home');
                  }} 
                  initialCard={soloCurrentCard}
                  initialPendingCards={soloPendingCards}
                  onCardSelected={setSoloCurrentCard}
                  onPackOpened={setSoloPendingCards}
                  drinkPoints={soloDrinkPoints}
                  onUpdateDrinkPoints={setSoloDrinkPoints}
                  cardSips={soloCardSips}
                  onUpdateCardSips={setSoloCardSips}
                  onOpenRecap={() => setShowGameRecap(true)}
                  onOpenDrinkTips={() => setShowDrinkTipsModal(true)}
                  onReset={() => {
                    setSoloCurrentCard(null);
                    setSoloPendingCards(null);
                    setSoloDrinkPoints(0);
                    setSoloCardSips({});
                  }}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </>
  );
}

// --- Screens ---

function LoginScreen({ 
  onLogin, 
  onPlayAsGuest 
}: { 
  onLogin: () => Promise<unknown>; 
  onPlayAsGuest: () => void;
}) {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginNotice, setLoginNotice] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    if (isLoggingIn) return;
    setIsLoggingIn(true);
    setLoginNotice(null);
    sounds.playChime();
    try {
      await onLogin();
    } catch (err: unknown) {
      const authErr = err as { code?: string; message?: string };
      if (authErr?.code === 'auth/popup-blocked') {
        setLoginNotice('Google Sign-In popup was blocked by your browser. Please allow popups or tap "Kickoff as Guest" below.');
      } else {
        setLoginNotice('Sign-in popup was closed. You can try again or tap "Kickoff as Guest" below to play immediately!');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden p-6 bg-[#0a0118]">
      {/* Stadium Spotlight Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[150%] h-[100%] bg-wc-purple/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-full h-[50%] bg-gradient-to-t from-wc-purple/20 to-transparent" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative z-10 w-full max-w-md text-center space-y-8"
      >
        <div className="space-y-6">
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 4, -4, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="flex justify-center"
          >
            <div className="relative p-7 md:p-8 bg-gradient-to-br from-amber-500/15 via-black/40 to-emerald-950/40 backdrop-blur-3xl rounded-[3rem] border border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.25)] flex items-center justify-center">
              <FootballBeerLogo size={96} glow={true} className="drop-shadow-[0_10px_25px_rgba(245,158,11,0.4)]" />
              {/* Dynamic Lens Flare */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-50 blur-sm rounded-[3rem] pointer-events-none" />
            </div>
          </motion.div>
          
          <div className="space-y-1">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight uppercase italic drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] leading-tight mb-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/70">Watch.</span>
              <span className="inline-block text-amber-400">Draw.</span>
              <span className="inline-block text-emerald-400">Sip</span>
            </h1>
            <p className="text-white/50 text-sm sm:text-base md:text-lg font-medium tracking-tight">
              The Gridiron Football Drinking Game
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <button 
            onClick={handleGoogleSignIn}
            disabled={isLoggingIn}
            id="login-button"
            className="group relative w-full h-16 bg-wc-gold text-wc-deep font-black rounded-2xl flex items-center justify-center gap-4 hover:brightness-110 transition-all active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden disabled:opacity-75 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 group-hover:translate-x-full transition-transform duration-1000 -translate-x-full" />
            <div className="relative flex items-center gap-3">
              {isLoggingIn ? (
                <Activity className="w-6 h-6 animate-spin text-wc-deep" />
              ) : (
                <LogIn className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              )}
              <span className="text-base font-black uppercase tracking-[0.2em]">
                {isLoggingIn ? 'Connecting...' : 'Sign In With Google'}
              </span>
            </div>
          </button>

          <button
            onClick={() => {
              sounds.playPop();
              onPlayAsGuest();
            }}
            id="guest-login-button"
            className="group w-full py-4 bg-white/5 hover:bg-white/10 border border-white/15 rounded-2xl text-xs font-black uppercase tracking-[0.2em] text-white/80 hover:text-white transition-all active:scale-98 flex items-center justify-center gap-2 shadow-lg"
          >
            <PlayCircle className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>Kickoff As Guest (Instant Play)</span>
          </button>

          {loginNotice && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-200 text-center flex items-center justify-between gap-2"
            >
              <span>{loginNotice}</span>
              <button 
                onClick={() => setLoginNotice(null)} 
                className="text-white/50 hover:text-white text-xs font-bold px-2 py-0.5 rounded hover:bg-white/10 transition-colors"
              >
                ✕
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function HomeScreen({ 
  onSelectMode, 
  onSelectPack,
  onOpenResponsibleDrinking,
  onSignOut, 
  profile,
  hasActiveGame,
  drinkPoints,
  onOpenRecap,
  activeCardCount,
  onOpenDrinkTips
}: { 
  onSelectMode: (mode: 'solo' | 'profile' | 'onboarding' | 'scores' | 'settings') => void, 
  onSelectPack: (pack: PackType) => void,
  onOpenResponsibleDrinking: () => void,
  onSignOut: () => void, 
  profile: UserProfile | null,
  hasActiveGame: boolean,
  drinkPoints: number,
  onOpenRecap?: () => void,
  activeCardCount: number,
  onOpenDrinkTips?: () => void
}) {
  const packs = [
    { 
      id: 'rookie' as PackType, 
      title: 'Preseason Drive', 
      sips: '1–2 Sips',
      heat: 1,
      intensity: 'Light Warmup',
      icon: <NeonGridironBallEmblem className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />, 
      tag: 'Kickoff Deck', 
      border: 'border-emerald-500/30 hover:border-emerald-400/80 group-hover:shadow-[0_12px_36px_rgba(16,185,129,0.22)]',
      gradient: 'from-emerald-950/40 via-[#062419]/50 to-black/60',
      badge: 'text-emerald-300 bg-emerald-950/90 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]',
      btnBg: 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/30',
      accent: 'text-emerald-400',
      meterActive: 'bg-emerald-400 shadow-[0_0_6px_#34d399]',
      cardDeckAccent: 'border-emerald-500/30 bg-emerald-500/10',
      triggers: ['Pass 10+ Yds', 'Beer Commercial', 'Holding', 'Touchdown (Rare)'],
      desc: 'Light warmup: 1 sip for common plays, 2 sips for rare actions.'
    },
    { 
      id: 'pro' as PackType, 
      title: 'Primetime Red Zone', 
      sips: '3–5 Sips',
      heat: 2,
      intensity: 'High Tension',
      icon: <NeonGridironHelmetEmblem className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />, 
      tag: 'Most Popular', 
      border: 'border-blue-500/50 hover:border-blue-400/90 ring-1 ring-blue-500/30 group-hover:shadow-[0_12px_40px_rgba(59,130,246,0.28)]',
      gradient: 'from-blue-950/45 via-[#0a1e3b]/50 to-black/60',
      badge: 'text-blue-200 bg-blue-950/90 border border-blue-400/60 shadow-[0_0_12px_rgba(59,130,246,0.35)]',
      btnBg: 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/30',
      accent: 'text-blue-400',
      meterActive: 'bg-blue-400 shadow-[0_0_6px_#60a5fa]',
      cardDeckAccent: 'border-blue-500/30 bg-blue-500/10',
      triggers: ['Sack', 'QB Rush', 'Incomplete', 'Turnover (Rare)'],
      desc: 'High tension: 3 sips for common plays, 5 sips for rare actions.'
    },
    { 
      id: 'hall_of_famer' as PackType, 
      title: 'Super Bowl Drive', 
      sips: '5–8 Sips / Chug',
      heat: 3,
      intensity: 'Championship',
      icon: <NeonLombardiTrophyEmblem className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />, 
      tag: 'Championship Glory', 
      border: 'border-amber-500/40 hover:border-amber-400/90 group-hover:shadow-[0_12px_40px_rgba(245,158,11,0.28)]',
      gradient: 'from-amber-950/40 via-[#221706]/50 to-black/60',
      badge: 'text-amber-300 bg-amber-950/90 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]',
      btnBg: 'bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white shadow-amber-500/30',
      accent: 'text-amber-400',
      meterActive: 'bg-amber-400 shadow-[0_0_6px_#fbbf24]',
      cardDeckAccent: 'border-amber-500/30 bg-amber-500/10',
      triggers: ['3rd Down Conv', 'Red Zone', 'Punt', 'Touchdown (Rare)'],
      desc: 'Championship: 5 sips for common plays, 8 sips or chug for rare actions.'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col justify-between max-w-5xl mx-auto px-4 py-4 md:py-6 relative z-10"
    >
      {/* Top Navigation Bar */}
      <header className="w-full flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 gap-2 sm:gap-3">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-2 min-w-0 shrink-0">
          <div 
            className="h-10 w-10 rounded-2xl bg-gradient-to-br from-amber-500/20 via-black/40 to-black/70 border border-amber-500/35 flex items-center justify-center p-2 shadow-sm shrink-0 backdrop-blur-md"
            title="Football Drinking Game"
          >
            <FootballBeerLogo size={22} glow={false} />
          </div>
        </div>

        {/* Right: Actions Cluster - Equal Heights & Harmonious Proportions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Match Day Recap Badge */}
          {drinkPoints > 0 && onOpenRecap && (
            <button 
              type="button"
              onClick={onOpenRecap}
              className="h-10 px-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 hover:text-amber-200 transition-all shadow-sm flex items-center gap-2 text-xs font-bold shrink-0 active:scale-95 cursor-pointer backdrop-blur-md"
              title="View Match Day Session Recap"
            >
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="hidden sm:inline text-xs font-black uppercase tracking-wider">Recap</span>
            </button>
          )}

          {/* Drink Tips Button */}
          {onOpenDrinkTips && (
            <button 
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onOpenDrinkTips();
              }}
              className="h-10 px-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 hover:text-amber-200 transition-all shadow-sm flex items-center gap-1.5 text-xs font-bold shrink-0 active:scale-95 cursor-pointer backdrop-blur-md"
              title="Drink Pacing Tips & Pack Guide"
              aria-label="Drink Tips"
            >
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="hidden sm:inline text-xs font-black uppercase tracking-wider">Tips</span>
            </button>
          )}

          {/* Settings Button */}
          <button 
            type="button"
            onClick={() => {
              sounds.playPop();
              haptics.light();
              onSelectMode('settings');
            }}
            className="h-10 w-10 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all shadow-sm flex items-center justify-center shrink-0 active:scale-95 cursor-pointer backdrop-blur-md"
            title="Settings (Audio, Notifications & Preferences)"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4 text-white" />
          </button>

          {/* User Profile Area */}
          <button 
            type="button"
            onClick={() => {
              sounds.playPop();
              onSelectMode('profile');
            }}
            className="h-10 flex items-center gap-2.5 pl-3 pr-2 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 text-white transition-all group shrink-0 active:scale-95 cursor-pointer backdrop-blur-md"
            title="Edit Profile"
          >
            <span className="text-xs font-bold text-white max-w-[70px] xs:max-w-[95px] sm:max-w-[130px] truncate">
              {profile?.displayName || 'Profile'}
            </span>
            <div className="w-6 h-6 rounded-xl bg-emerald-500/30 border border-emerald-400/50 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
              {profile?.avatarUrl ? (
                <img src={profile.avatarUrl} alt="avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <LucideUser className="w-3.5 h-3.5 text-emerald-200" />
              )}
            </div>
          </button>
        </div>
      </header>

      {/* Primary Section Tabs: Game Decks vs Live Scores */}
      <div className="w-full flex items-center justify-center pt-3 pb-1">
        <div className="inline-flex p-1 bg-black/40 border border-white/10 rounded-2xl shadow-xl backdrop-blur-md">
          <button
            type="button"
            className="px-4 py-2 rounded-xl text-xs font-display font-black uppercase tracking-wider bg-emerald-500 text-white shadow-md shadow-emerald-500/25 flex items-center gap-2"
          >
            <Beer className="w-4 h-4" />
            <span>Game Decks</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              haptics.light();
              onSelectMode('scores');
            }}
            className="px-4 py-2 rounded-xl text-xs font-display font-black uppercase tracking-wider text-white/60 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span>Live Scores &amp; Schedule</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 py-6 md:py-10 flex flex-col justify-center gap-6 md:gap-8">
        {/* Active Game Resume Banner */}
        {hasActiveGame ? (
          <div className="w-full bg-gradient-to-r from-emerald-950/70 via-emerald-900/40 to-black/40 border border-emerald-500/40 rounded-2xl p-5 md:p-6 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-5 shadow-xl">
            <div className="flex items-center gap-4 text-left w-full md:w-auto">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <Beer className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300">Live Game In Progress</span>
                </div>
                <h2 className="text-lg md:text-xl font-display font-black text-white uppercase tracking-tight">
                  {activeCardCount} Cards Drawn · {drinkPoints} Sips Logged
                </h2>
                <p className="text-xs text-white/60">Your cards are active on the field.</p>
              </div>
            </div>
            <button
              onClick={() => {
                sounds.playPop();
                onSelectMode('solo');
              }}
              className="w-full md:w-auto px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-display font-black rounded-xl transition-all active:scale-95 text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 shrink-0"
            >
              Resume Game <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase leading-none text-center"
            >
              Watch. Draw. Sip.
            </motion.h2>
            <div className="pt-2 flex justify-center">
              <button
                onClick={() => {
                  sounds.playPackOpen();
                  onSelectPack('pro');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-500/25 transition-all active:scale-95"
              >
                <Zap className="w-4 h-4" /> QUICK KICKOFF
              </button>
            </div>
          </div>
        )}

        {/* 3 Pack Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-white/40 px-1">
            <span>{hasActiveGame ? 'Or Switch Deck Intensity' : 'Game Day Packs'}</span>
            {onOpenDrinkTips ? (
              <button 
                type="button"
                onClick={() => {
                  sounds.playPop();
                  haptics.light();
                  onOpenDrinkTips();
                }}
                className="hover:text-amber-300 text-amber-400/90 transition-colors flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase cursor-pointer"
                title="View Drink Pacing Guide"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                <span>Drink Pacing Tips</span>
              </button>
            ) : (
              <span>Tap to deal 3 cards</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {packs.map((pack) => (
              <div 
                key={pack.id}
                onClick={() => {
                  sounds.playPackOpen();
                  onSelectPack(pack.id);
                }}
                className={`group relative bg-gradient-to-b ${pack.gradient} backdrop-blur-xl border ${pack.border} p-5 rounded-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] shadow-lg flex flex-col justify-between gap-5 overflow-hidden`}
              >
                {/* Subtle stadium light sheen sweep on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

                {/* Decorative Fanned Card Deck Silhouette in the top right corner */}
                <div className="absolute -top-3 -right-3 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity">
                  <div className={`w-14 h-20 rounded-xl border ${pack.cardDeckAccent} rotate-12 translate-x-2 -translate-y-1 backdrop-blur-sm shadow-sm`} />
                  <div className={`w-14 h-20 rounded-xl border ${pack.cardDeckAccent} rotate-6 absolute top-0 right-0 shadow-sm`} />
                </div>

                <div className="relative z-10 space-y-3.5">
                  {/* Top Row: Icon emblem + Sips Pill */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner group-hover:border-white/20 transition-colors">
                      {pack.icon}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full ${pack.badge}`}>
                        {pack.sips}
                      </span>
                    </div>
                  </div>
                  
                  {/* Title & Tag */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                      <span className={`text-[10px] font-black uppercase tracking-widest ${pack.accent}`}>
                        {pack.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-black uppercase tracking-tight text-white group-hover:text-white transition-colors leading-tight">
                      {pack.title}
                    </h3>
                    <p className="text-xs text-white/60 font-medium leading-relaxed">
                      {pack.desc}
                    </p>
                  </div>

                  {/* Fun Sample Triggers Chips */}
                  <div className="pt-1">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-white/40 mb-1.5 flex items-center justify-between">
                      <span>Includes Triggers:</span>
                      <span className="text-[9px] text-white/40 font-semibold">{pack.intensity}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {pack.triggers.map((trigger, i) => (
                        <span 
                          key={i} 
                          className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/70 group-hover:text-white group-hover:border-white/20 transition-colors"
                        >
                          {trigger}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Intensity Meter + Action Button */}
                <div className="relative z-10 space-y-3 pt-2.5 border-t border-white/10">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-white/40">
                    <span>Sip Heat</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3].map((step) => (
                        <div 
                          key={step} 
                          className={`w-3.5 h-1.5 rounded-full transition-all ${
                            step <= pack.heat ? pack.meterActive : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <button 
                    type="button"
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-display font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${pack.btnBg} shadow-md group-hover:brightness-110 active:scale-[0.98]`}
                  >
                    <span>Deal 3 Cards</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="w-full pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              sounds.playPop();
              onSelectMode('onboarding');
            }}
            className="hover:text-white transition-colors flex items-center gap-1.5 text-xs font-semibold"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>How to Play</span>
          </button>

          {onOpenDrinkTips && (
            <>
              <span className="text-white/20">·</span>
              <button 
                onClick={() => {
                  sounds.playPop();
                  haptics.light();
                  onOpenDrinkTips();
                }}
                className="hover:text-amber-300 transition-colors flex items-center gap-1.5 text-xs font-semibold text-amber-400/90"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                <span>Drink Tips</span>
              </button>
            </>
          )}

          <span className="text-white/20">·</span>

          <button 
            onClick={() => {
              sounds.playPop();
              haptics.light();
              onSelectMode('scores');
            }}
            className="hover:text-emerald-300 transition-colors flex items-center gap-1.5 text-xs font-semibold text-white/70"
          >
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Scores &amp; Schedule</span>
          </button>

          <span className="text-white/20">·</span>

          <button 
            onClick={() => {
              sounds.playPop();
              onOpenResponsibleDrinking();
            }}
            className="hover:text-red-300 transition-colors flex items-center gap-1.5 text-xs font-semibold text-white/60"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            <span>Safety &amp; Limits</span>
          </button>

          <span className="text-white/20">·</span>

          <button 
            onClick={() => {
              sounds.playSweep();
              onSignOut();
            }}
            className="hover:text-white transition-colors text-xs font-semibold"
          >
            Sign Out
          </button>
        </div>

        <div className="text-[11px] text-white/30 text-center sm:text-right">
          21+ only · Non-alcoholic drinks welcome · Never drink and drive
        </div>
      </footer>
    </motion.div>
  );
}

const PACK_STYLES: Record<PackType, { border: string, leftBorder: string, accent: string, glow: string, bg: string, badge: string, cardBg: string, solidPanel: string }> = {
  rookie: {
    border: 'border-emerald-500/50',
    leftBorder: 'border-l-emerald-400',
    accent: 'text-emerald-400',
    glow: 'rgba(16, 185, 129, 0.4)',
    bg: 'bg-emerald-500/10',
    badge: 'bg-emerald-950 text-emerald-300 border border-emerald-500/40',
    cardBg: 'bg-[#062419]', // Solid deep emerald pitch green
    solidPanel: 'bg-[#031710]'
  },
  pro: {
    border: 'border-blue-500/50',
    leftBorder: 'border-l-blue-400',
    accent: 'text-blue-400',
    glow: 'rgba(59, 130, 246, 0.4)',
    bg: 'bg-blue-500/10',
    badge: 'bg-blue-950 text-blue-300 border border-blue-500/40',
    cardBg: 'bg-[#0a1e3b]', // Solid deep stadium royal navy
    solidPanel: 'bg-[#051124]'
  },
  hall_of_famer: {
    border: 'border-amber-500/50',
    leftBorder: 'border-l-amber-400',
    accent: 'text-amber-400',
    glow: 'rgba(245, 158, 11, 0.4)',
    bg: 'bg-amber-500/10',
    badge: 'bg-amber-950 text-amber-300 border border-amber-500/40',
    cardBg: 'bg-[#221706]', // Solid deep championship gold/obsidian
    solidPanel: 'bg-[#150d03]'
  }
};

function ProfileScreen({ onBack, profile, user, onSignOut, onUpdateProfile, onError }: { onBack: () => void, profile: UserProfile | null, user: User | AppUser, onSignOut: () => void, onUpdateProfile: (p: UserProfile) => void, onError: (e: string) => void }) {
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl || DEFAULT_FOOTBALL_AVATAR);
  const [activeCategory, setActiveCategory] = useState<'all' | 'players' | 'gameday' | 'trophies'>('all');
  const [saving, setSaving] = useState(false);

  // Use a ref to track if we've initialized from the profile
  const initialized = React.useRef(false);

  useEffect(() => {
    if (profile && !initialized.current) {
      setDisplayName(profile.displayName);
      setAvatarUrl(profile.avatarUrl || DEFAULT_FOOTBALL_AVATAR);
      initialized.current = true;
    }
  }, [profile]);

  const selectedAvatarItem = FOOTBALL_AVATARS.find(a => a.url === avatarUrl);

  const filteredAvatars = activeCategory === 'all'
    ? FOOTBALL_AVATARS
    : FOOTBALL_AVATARS.filter(a => a.category === activeCategory);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const isGuest = (user as AppUser).isGuest || user.uid.startsWith('guest_') || !auth.currentUser;
      if (isGuest) {
        const updatedProfile: UserProfile = {
          uid: user.uid,
          displayName: displayName.trim() || 'Gridiron QB',
          avatarUrl: avatarUrl.trim() || DEFAULT_FOOTBALL_AVATAR
        };
        localStorage.setItem('guestProfile', JSON.stringify(updatedProfile));
        onUpdateProfile(updatedProfile);
        onBack();
        return;
      }
      const trimmedDisplayName = displayName.trim() || user.displayName || 'Player';
      const trimmedAvatarUrl = avatarUrl.trim() || DEFAULT_FOOTBALL_AVATAR;
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        displayName: trimmedDisplayName,
        avatarUrl: trimmedAvatarUrl,
        updatedAt: serverTimestamp()
      }, { merge: true });
      onUpdateProfile({
        uid: user.uid,
        displayName: trimmedDisplayName,
        avatarUrl: trimmedAvatarUrl
      });
      onBack();
    } catch (e) {
      onError(reportAndParseError(e, 'update', `/users/${user.uid}`));
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-xl mx-auto py-12 md:py-16 px-4 sm:px-6 space-y-8"
    >
      <div className="flex items-center justify-between">
        <button onClick={() => {
          sounds.playPop();
          onBack();
        }} className="text-xs font-black uppercase tracking-widest text-emerald-100/40 hover:text-white flex items-center gap-2 transition-colors">
          <ArrowRight className="rotate-180 w-4 h-4" /> Back to Gridiron
        </button>
        <button 
          onClick={() => {
            sounds.playSweep();
            onSignOut();
          }}
          className="text-xs font-black uppercase tracking-widest text-red-400 hover:text-red-300 flex items-center gap-2 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="text-center space-y-6">
        <div className="relative inline-block">
          <div className="w-32 h-32 rounded-[36px] bg-gradient-to-br from-emerald-500/20 via-black/40 to-black/80 border-2 border-emerald-500/40 overflow-hidden shadow-2xl mx-auto p-1.5 backdrop-blur-md">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Preview" className="w-full h-full object-cover rounded-[30px]" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-[30px]">
                <LucideUser className="w-16 h-16 text-white" />
              </div>
            )}
          </div>
          <div className="absolute -bottom-2 -right-2 p-3 bg-emerald-500 rounded-2xl border-4 border-emerald-deep shadow-xl flex items-center justify-center">
            <Camera className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="space-y-2">
          {selectedAvatarItem ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wider shadow-inner">
              <Sparkles className="w-3 h-3 text-wc-gold" />
              <span>{selectedAvatarItem.name} • {selectedAvatarItem.role}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-[10px] font-bold uppercase tracking-wider">
              Custom Avatar Active
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl font-display font-black uppercase italic text-white tracking-tighter">Your Gridiron Profile</h1>
          <p className="text-emerald-100/50 text-xs sm:text-sm">Choose your official football game day avatar and call sign.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-emerald-100/60 ml-3">Display Name / Call Sign</label>
          <input 
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="e.g. FranchiseQB, RedZoneChief, BlitzMaster"
            className="w-full bg-white/5 backdrop-blur-md border border-white/10 h-14 rounded-2xl px-5 text-base font-bold focus:border-emerald-400 outline-none transition-all placeholder:text-white/20"
          />
        </div>

        {/* Football Themed Avatar Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between ml-2 mr-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-emerald-100/60">
              Select Football Avatar
            </label>
            <span className="text-[10px] text-emerald-400 font-black uppercase tracking-wider">
              {FOOTBALL_AVATARS.length} Gridiron Styles
            </span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10 text-[10px] font-bold">
            {([
              { key: 'all', label: 'All (12)' },
              { key: 'players', label: 'Helmets & Staff' },
              { key: 'gameday', label: 'Game Day' },
              { key: 'trophies', label: 'Championship' }
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setActiveCategory(key);
                }}
                className={`flex-1 py-1.5 px-1 rounded-lg transition-all text-center truncate ${
                  activeCategory === key
                    ? 'bg-emerald-500 text-white font-black shadow-md shadow-emerald-500/25'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Avatar Cards Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 p-3.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl max-h-[360px] overflow-y-auto">
            {filteredAvatars.map((item) => {
              const isSelected = avatarUrl === item.url;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setAvatarUrl(item.url);
                  }}
                  className={`group relative flex flex-col items-center p-2 rounded-xl border-2 transition-all text-left ${
                    isSelected
                      ? 'border-emerald-400 bg-emerald-500/20 scale-[1.03] shadow-[0_0_20px_rgba(52,211,153,0.35)] ring-1 ring-emerald-400/50'
                      : 'border-white/10 bg-black/25 hover:border-white/25 hover:bg-white/5 active:scale-95'
                  }`}
                  title={`${item.name} — ${item.role}`}
                >
                  <div className="relative aspect-square w-full rounded-lg overflow-hidden mb-1.5 shadow-md">
                    <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                    {isSelected && (
                      <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-emerald-400 flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-3 h-3 text-black stroke-[3]" />
                      </div>
                    )}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-tight truncate w-full text-center ${
                    isSelected ? 'text-emerald-300' : 'text-white/80 group-hover:text-white'
                  }`}>
                    {item.name}
                  </span>
                  <span className="text-[8px] text-white/40 truncate w-full text-center font-medium leading-tight">
                    {item.role.replace(/#/g, '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-emerald-100/60 ml-3">Custom Avatar URL</label>
          <input 
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="https://..."
            className="w-full bg-white/5 backdrop-blur-md border border-white/10 h-12 rounded-xl px-4 text-xs font-mono focus:border-emerald-400 outline-none transition-all text-white/80 placeholder:text-white/20"
          />
          <p className="text-[10px] text-emerald-100/30 ml-3 italic">Or paste an external direct image URL if you have a custom team logo.</p>
        </div>

        <button 
          disabled={saving || !displayName}
          onClick={handleSave}
          className="w-full h-14 bg-emerald-500 hover:bg-emerald-400 text-white font-display font-black text-sm uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-xl shadow-emerald-500/25 active:scale-[0.99]"
        >
          {saving ? <Activity className="animate-spin w-5 h-5" /> : <>Save Profile <Settings className="ml-1 w-4 h-4" /></>}
        </button>
      </div>
    </motion.div>
  );
}

const SPARKLE_COUNT = 20;
const SPARKLES_DATA = [...Array(SPARKLE_COUNT)].map((_, i) => ({
  x: ((i * 13) % 400) - 200,
  y: ((i * 17) % 400) - 200,
  duration: 1 + ((i * 7) % 100) / 100,
  delay: ((i * 3) % 100) / 200,
}));

function CardPackSystem({ 
  initialDrawnCards, 
  onPackOpened,
  onUpdateSips,
  cardSips = {}
}: { 
  initialDrawnCards?: DrinkingCard[] | null,
  onPackOpened?: (cards: DrinkingCard[]) => void,
  onUpdateSips?: (cardId: string, delta: number) => void,
  cardSips?: Record<string, number>
}) {
  const [displayMode, setDisplayMode] = useState<'fan' | 'list'>('fan');
  const [packType, setPackType] = useState<PackType>(() => {
    if (initialDrawnCards && initialDrawnCards.length > 0 && initialDrawnCards[0]?.pack) {
      return initialDrawnCards[0].pack;
    }
    return 'rookie';
  });
  const [viewState, setViewState] = useState<'choosing' | 'opening' | 'fanned'>(
    initialDrawnCards && initialDrawnCards.length > 0 ? 'fanned' : 'choosing'
  );
  const [drawnCards, setDrawnCards] = useState<DrinkingCard[]>(initialDrawnCards || []);
  const [lastUpdatedCardId, setLastUpdatedCardId] = useState<string | null>(null);
  const [focusedCardId, setFocusedCardId] = useState<string | null>(null);

  // Swipe gesture support for fanned cards
  const lastSwipeTime = useRef(0);
  const isDraggingCard = useRef(false);
  const isDraggingPack = useRef(false);
  const [packSlideDirection, setPackSlideDirection] = useState<'left' | 'right'>('right');

  const handleSwipeCard = (direction: 'left' | 'right') => {
    if (drawnCards.length === 0) return;
    const now = Date.now();
    if (now - lastSwipeTime.current < 160) return;
    lastSwipeTime.current = now;

    sounds.playShuffle();
    haptics.light();

    const currentIndex = drawnCards.findIndex(c => c.id === focusedCardId);
    let nextIndex: number;

    if (currentIndex === -1) {
      const centerIdx = Math.floor(drawnCards.length / 2);
      if (direction === 'left') {
        nextIndex = Math.min(drawnCards.length - 1, centerIdx + 1);
      } else {
        nextIndex = Math.max(0, centerIdx - 1);
      }
    } else {
      if (direction === 'left') {
        nextIndex = (currentIndex + 1) % drawnCards.length;
      } else {
        nextIndex = (currentIndex - 1 + drawnCards.length) % drawnCards.length;
      }
    }

    setFocusedCardId(drawnCards[nextIndex].id);
  };

  // Adjust state during render if initialDrawnCards prop changes
  const [prevInitialCards, setPrevInitialCards] = useState(initialDrawnCards);
  if (initialDrawnCards !== prevInitialCards) {
    setPrevInitialCards(initialDrawnCards);
    if (initialDrawnCards && initialDrawnCards.length > 0) {
      setDrawnCards(initialDrawnCards);
      if (initialDrawnCards[0]?.pack) {
        setPackType(initialDrawnCards[0].pack);
      }
      setViewState('fanned');
    }
  }

  const packs: { id: PackType; name: string; color: string; accent: string; sips: string; desc: string }[] = [
    { id: 'rookie', name: 'Preseason Drive', color: 'from-emerald-400 to-green-600', accent: 'text-emerald-400', sips: '1–2 Sips', desc: 'Light warm-up: 1 sip for common plays, 2 sips for rare actions.' },
    { id: 'pro', name: 'Primetime Red Zone', color: 'from-blue-400 to-indigo-600', accent: 'text-blue-400', sips: '3–5 Sips', desc: 'High tension: 3 sips for common plays, 5 sips for rare actions.' },
    { id: 'hall_of_famer', name: 'Super Bowl Drive', color: 'from-yellow-400 to-amber-600', accent: 'text-amber-400', sips: '5–8 Sips / Chug', desc: 'Championship: 5 sips for common plays, 8 sips or chug for rare actions.' },
  ];

  const activeIntensity: PackType = (drawnCards.length > 0 && drawnCards[0]?.pack) ? drawnCards[0].pack : packType;
  const currentPackMeta = packs.find(p => p.id === activeIntensity) || packs[0];
  const activeStyles = PACK_STYLES[activeIntensity] || PACK_STYLES.rookie;

  const handlePackToggle = (direction: 'left' | 'right') => {
    sounds.playPop();
    // direction: 'left' means go backward to previous pack (slide in from left)
    // direction: 'right' means go forward to next pack (slide in from right)
    setPackSlideDirection(direction === 'left' ? 'right' : 'left');
    const currentIndex = packs.findIndex(p => p.id === packType);
    let newIndex = direction === 'left' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0) newIndex = packs.length - 1;
    if (newIndex >= packs.length) newIndex = 0;
    setPackType(packs[newIndex].id);
  };

  const lastPackSwipeTime = useRef(0);

  const handlePackSwipe = (direction: 'left' | 'right') => {
    const now = Date.now();
    if (now - lastPackSwipeTime.current < 200) return;
    lastPackSwipeTime.current = now;

    sounds.playShuffle();
    haptics.light();
    // Swiping left moves finger left -> advances to next pack (slide in from right)
    // Swiping right moves finger right -> goes to previous pack (slide in from left)
    const currentIndex = packs.findIndex(p => p.id === packType);
    let newIndex = direction === 'left' ? currentIndex + 1 : currentIndex - 1;
    if (newIndex < 0) newIndex = packs.length - 1;
    if (newIndex >= packs.length) newIndex = 0;
    setPackSlideDirection(direction === 'left' ? 'left' : 'right');
    setPackType(packs[newIndex].id);
  };

  const handleOpenPack = () => {
    if (isDraggingPack.current) return;
    sounds.playSweep();
    haptics.packOpen();
    setViewState('opening');
    
    setTimeout(() => {
      sounds.playShuffle();
      sounds.playPackOpen();
      haptics.cardDraw();
      const newCards = getThreeCardsFromPack(packType);
      setDrawnCards(newCards);
      setFocusedCardId(null);
      setViewState('fanned');
      onPackOpened?.(newCards);
    }, 2000);
  };

  const packSlideVariants = {
    enter: (direction: 'left' | 'right') => ({
      x: direction === 'left' ? 160 : -160,
      opacity: 0,
      scale: 0.92,
      rotate: direction === 'left' ? 4 : -4,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 280,
        damping: 24,
        mass: 0.8,
      },
    },
    exit: (direction: 'left' | 'right') => ({
      x: direction === 'left' ? -160 : 160,
      opacity: 0,
      scale: 0.92,
      rotate: direction === 'left' ? -4 : 4,
      transition: {
        type: 'spring',
        stiffness: 280,
        damping: 24,
        mass: 0.8,
      },
    }),
  };

  const handleDrawOneMore = () => {
    if (drawnCards.length >= 6) return;
    // Strictly preserve the chosen intensity level: if cards are in hand, use their pack; otherwise use packType
    const chosenIntensity: PackType = (drawnCards.length > 0 && drawnCards[0]?.pack) 
      ? drawnCards[0].pack 
      : packType;

    // Keep packType aligned with the chosen intensity
    if (packType !== chosenIntensity) {
      setPackType(chosenIntensity);
    }

    const newCard = getOneNewCard(chosenIntensity, drawnCards.map(c => c.id));
    if (newCard) {
      sounds.playShuffle();
      haptics.cardDraw();
      const updatedCards = [...drawnCards, newCard];
      setDrawnCards(updatedCards);
      setFocusedCardId(newCard.id);
      onPackOpened?.(updatedCards);
    }
  };

  const handleRemoveCard = (cardId: string) => {
    if (drawnCards.length <= 3) return;
    sounds.playPop();
    haptics.light();
    const updatedCards = drawnCards.filter(c => c.id !== cardId);
    setDrawnCards(updatedCards);
    if (focusedCardId === cardId) {
      setFocusedCardId(null);
    }
    onPackOpened?.(updatedCards);
  };

  const internalUpdateSips = (cardId: string, delta: number) => {
    if (delta > 0) {
      haptics.sip();
    } else {
      haptics.sipMinus();
    }
    onUpdateSips?.(cardId, delta);
    setLastUpdatedCardId(cardId);
    setTimeout(() => setLastUpdatedCardId(null), 300);
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {viewState === 'fanned' && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed inset-0 bg-white z-[200] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {viewState === 'choosing' && (
        <div className="flex flex-col items-center justify-center space-y-8 py-6 select-none">
          <div className="relative w-full max-w-sm flex items-center justify-center h-[32rem] touch-pan-y">
            {/* Massive Spotlight Glow */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-80 bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />
            
            <AnimatePresence mode="popLayout" custom={packSlideDirection}>
              <motion.div
                key={packType}
                custom={packSlideDirection}
                variants={packSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                dragTransition={{ bounceStiffness: 320, bounceDamping: 25 }}
                onDragStart={() => {
                  isDraggingPack.current = true;
                }}
                onDragEnd={(_e, info) => {
                  const swipeThreshold = 35;
                  const velocityThreshold = 180;
                  if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
                    handlePackSwipe('left');
                  } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
                    handlePackSwipe('right');
                  }
                  setTimeout(() => {
                    isDraggingPack.current = false;
                  }, 120);
                }}
                whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                className="z-10 cursor-grab active:cursor-grabbing will-change-transform"
              >
                {(() => {
                  const currentPack = packs.find(p => p.id === packType) || packs[0];
                  return (
                    <PokemonFootballPack
                      packType={packType}
                      name={currentPack.name}
                      color={currentPack.color}
                      accent={currentPack.accent}
                      sips={currentPack.sips}
                      desc={currentPack.desc}
                      onClick={handleOpenPack}
                    />
                  );
                })()}
              </motion.div>
            </AnimatePresence>

            <button 
              type="button"
              onClick={() => {
                handlePackToggle('left');
              }}
              className="absolute left-0 bg-white/10 p-3.5 sm:p-4 rounded-full text-white hover:bg-white/20 transition-all z-20 active:scale-90"
              title="Previous Pack"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button 
              type="button"
              onClick={() => {
                handlePackToggle('right');
              }}
              className="absolute right-0 bg-white/10 p-3.5 sm:p-4 rounded-full text-white hover:bg-white/20 transition-all z-20 active:scale-90"
              title="Next Pack"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              {packs.map(p => (
                <button 
                  key={p.id}
                  type="button"
                  onClick={() => {
                    sounds.playShuffle();
                    haptics.light();
                    const currentIndex = packs.findIndex(item => item.id === packType);
                    const targetIndex = packs.findIndex(item => item.id === p.id);
                    setPackSlideDirection(targetIndex >= currentIndex ? 'left' : 'right');
                    setPackType(p.id);
                  }}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${p.id === packType ? 'w-8 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'w-2.5 bg-white/25 hover:bg-white/60'}`}
                  title={`${p.name} • ${p.sips}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-white/50 font-semibold tracking-wider uppercase">
              <ChevronsLeftRight className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>Swipe pack or tap arrows to switch intensity</span>
            </div>
          </div>
        </div>
      )}

      {viewState === 'opening' && (
        <div className="flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          {/* Plastic Wrapper Rip Effect */}
          <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
            {/* Top Half of Wrapper */}
            <motion.div
              initial={{ y: 0, rotate: 0 }}
              animate={{ y: -450, rotate: -25, opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: "circIn" }}
              className="absolute top-0 w-full h-[65%] flex flex-col items-center justify-end"
            >
              <div className="w-64 h-80 bg-gradient-to-br from-white/30 via-white/5 to-white/10 backdrop-blur-xl border-x border-t border-white/40 rounded-t-[2.5rem] shadow-[0_-20px_60px_rgba(255,255,255,0.1)] relative overflow-hidden">
                {/* Crinkle Effect */}
                <div className="absolute inset-0 opacity-60 bg-[url('https://www.transparenttextures.com/patterns/crinkled-paper.png')] mix-blend-overlay" />
                {/* Glossy Reflective Light */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent rotate-45 scale-150 -translate-y-full animate-[shimmer_3s_infinite]" />
                <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white/30 to-transparent blur-sm" />
                <div className="p-10 text-center">
                  <div className="w-16 h-1.5 bg-white/40 mx-auto rounded-full mb-6" />
                </div>
              </div>
            </motion.div>

            {/* Bottom Half of Wrapper */}
            <motion.div
              initial={{ y: 0, rotate: 0 }}
              animate={{ y: 450, rotate: 20, opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: "circIn" }}
              className="absolute bottom-0 w-full h-[65%] flex flex-col items-center justify-start"
            >
              <div className="w-64 h-80 bg-gradient-to-tr from-white/30 via-white/5 to-white/10 backdrop-blur-xl border-x border-b border-white/40 rounded-b-[2.5rem] shadow-[0_20px_60px_rgba(255,255,255,0.1)] relative overflow-hidden">
                {/* Crinkle Effect */}
                <div className="absolute inset-0 opacity-60 bg-[url('https://www.transparenttextures.com/patterns/crinkled-paper.png')] mix-blend-overlay" />
                {/* Rip Line (Jagged Edge) */}
                <div className="absolute top-0 left-0 w-full h-12 flex items-start overflow-hidden">
                   {[...Array(15)].map((_, i) => (
                     <div key={i} className="w-8 h-8 bg-emerald-deep/90 border border-white/10 rotate-45 -translate-y-6 shadow-inner shrink-0" />
                   ))}
                </div>
              </div>
            </motion.div>
          </div>

        {/* Shuffle Effect Elements */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{ 
                scale: [0, 1.2, 0.5], 
                opacity: [0, 1, 0],
                x: [0, (i % 2 === 0 ? 1 : -1) * (180 + i * 15), 0],
                y: [0, (i < 6 ? -1 : 1) * (120 + i * 20), 0],
                rotate: [0, i * 120, i * 240]
              }}
              transition={{ 
                duration: 2, 
                delay: i * 0.04,
                ease: "circOut"
              }}
              className="absolute w-32 h-48 bg-white/20 border border-white/40 rounded-2xl backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            />
          ))}
          
            {/* Sparkle Particles */}
            {SPARKLES_DATA.map((data, i) => (
              <motion.div
                key={`sparkle-${i}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  x: data.x,
                  y: data.y,
                }}
                transition={{ 
                  duration: data.duration, 
                  delay: data.delay,
                  repeat: Infinity 
                }}
                className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"
              />
            ))}
        </div>

        <motion.div
           initial={{ scale: 1 }}
           animate={{ 
             scale: [1, 1.2, 0.8, 1.4, 0],
             rotate: [0, -10, 10, -5, 0],
             opacity: [1, 1, 1, 1, 0],
             filter: ["blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(40px)"],
             boxShadow: [
               "0 0 40px rgba(255,255,255,0.2)",
               "0 0 80px rgba(255,255,255,0.4)",
               "0 0 120px rgba(255,255,255,0.6)",
               "0 0 200px rgba(255,255,255,0.8)",
               "0 0 300px rgba(255,255,255,1)"
             ]
           }}
           transition={{ duration: 2, ease: "anticipate" }}
           className={`w-64 h-80 rounded-[2rem] bg-gradient-to-br ${packs.find(p => p.id === packType)?.color} flex items-center justify-center relative overflow-hidden z-10 border-4 border-white/40`}
        >
          <Sparkles className="w-24 h-24 text-white animate-[spin_3s_linear_infinite]" />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.3, repeat: 6 }}
            className="absolute inset-0 bg-white"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-12 space-y-2 text-center"
        >
          <h4 className="text-2xl font-display font-black text-white uppercase tracking-widest animate-pulse italic">
            Revealing Cards...
          </h4>
          <p className="text-emerald-400/60 text-[10px] font-black uppercase tracking-[0.4em]">Preparing the stadium</p>
        </motion.div>
      </div>
      )}

      {viewState === 'fanned' && (
        <div className="flex flex-col items-center justify-center space-y-4 md:space-y-6 w-full max-w-xl mx-auto px-2 pb-12">
          
          {/* Active Intensity Level Banner */}
          <div className="flex items-center justify-between w-full max-w-xs xs:max-w-sm sm:max-w-md px-2 py-0.5">
            <div className="flex items-center gap-2">
              <div 
                className={`w-2 h-2 rounded-full ${activeStyles.accent.replace('text-', 'bg-')} animate-pulse`} 
                style={{ boxShadow: `0 0 8px ${activeStyles.glow}` }}
              />
              <span className={`text-[9px] xs:text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${activeStyles.badge}`}>
                Intensity: {currentPackMeta.name} • {currentPackMeta.sips}
              </span>
            </div>
            <button
              onClick={() => {
                sounds.playPop();
                setViewState('choosing');
              }}
              className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center gap-1 border border-white/10"
              title="Choose a different pack intensity"
            >
              <PackageOpen className="w-3 h-3" /> Change Pack
            </button>
          </div>
          
          <div className="w-full relative transition-all duration-500 flex flex-col items-center">
            {displayMode === 'fan' ? (
              <div className="w-full flex flex-col items-center">
                {/* Fan Canvas Area - optimized to fill phone screens gracefully with swipe support */}
                <motion.div 
                  onPanEnd={(_e, info) => {
                    if (isDraggingCard.current) return;
                    const swipeThreshold = 35;
                    const velocityThreshold = 180;
                    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
                      handleSwipeCard('left');
                    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
                      handleSwipeCard('right');
                    }
                  }}
                  className="relative h-[400px] xs:h-[420px] sm:h-[440px] w-full flex items-center justify-center select-none overflow-visible py-1 touch-pan-y"
                >
                  {drawnCards.map((card, idx) => {
                    const N = drawnCards.length;
                    const centerIdx = (N - 1) / 2;
                    const offsetFromCenter = idx - centerIdx;
                    const isPulsing = lastUpdatedCardId === card.id;
                    const styles = PACK_STYLES[card.pack] || PACK_STYLES.rookie;
                    
                    const focusedIndex = drawnCards.findIndex(c => c.id === focusedCardId);
                    const hasFocus = focusedIndex !== -1;
                    const isFocused = hasFocus && focusedCardId === card.id;

                    let xOffset: number;
                    let yOffset: number;
                    let rotation: number;
                    let scale: number;
                    let zIndex: number;

                    if (hasFocus) {
                      if (isFocused) {
                        xOffset = 0;
                        yOffset = -12;
                        rotation = 0;
                        scale = 1.04;
                        zIndex = 50;
                      } else {
                        const diff = idx - focusedIndex;
                        const dir = diff < 0 ? -1 : 1;
                        const absDiff = Math.abs(diff);
                        // Part out non-focused cards smoothly on phone width
                        const spreadBase = 68;
                        xOffset = dir * (spreadBase + (absDiff - 1) * 18);
                        yOffset = 16 + absDiff * 6;
                        rotation = dir * Math.min(8, 2.5 + absDiff * 1.5);
                        scale = Math.max(0.85, 0.92 - absDiff * 0.04);
                        zIndex = 30 - absDiff;
                      }
                    } else {
                      // Balanced phone-optimized arc that spans the screen gracefully without clipping
                      const maxSpread = N <= 3 ? 55 : (N === 4 ? 70 : (N === 5 ? 85 : 98));
                      const step = N > 1 ? (maxSpread * 2) / (N - 1) : 0;
                      const rotStep = N <= 3 ? 3.5 : (N === 4 ? 2.8 : 2.2);

                      xOffset = offsetFromCenter * step;
                      // Arc: center card rises up, edge cards dip slightly
                      yOffset = Math.abs(offsetFromCenter) * (N > 3 ? 6 : 8);
                      rotation = offsetFromCenter * rotStep;
                      scale = N > 4 ? 0.95 : 1;
                      // Elevated center
                      zIndex = 25 - Math.round(Math.abs(offsetFromCenter) * 2);
                    }

                    return (
                      <motion.div
                        key={`fan-${card.id}`}
                        layoutId={`fan-${card.id}`}
                        drag="x"
                        dragDirectionLock
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.35}
                        dragTransition={{ bounceStiffness: 300, bounceDamping: 25 }}
                        onDragStart={() => {
                          isDraggingCard.current = true;
                        }}
                        onDragEnd={(_e, info) => {
                          const swipeThreshold = 30;
                          const velocityThreshold = 180;
                          if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
                            handleSwipeCard('left');
                          } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
                            handleSwipeCard('right');
                          }
                          setTimeout(() => {
                            isDraggingCard.current = false;
                          }, 100);
                        }}
                        initial={{ y: 250, opacity: 0, rotate: rotation, scale: 0.6 }}
                        animate={{ 
                          y: yOffset, 
                          opacity: 1, 
                          filter: hasFocus && !isFocused ? 'brightness(0.68) contrast(0.96)' : 'brightness(1) contrast(1)',
                          rotate: rotation, 
                          x: xOffset, 
                          scale: isPulsing ? (scale * 1.05) : scale,
                          zIndex,
                          boxShadow: isFocused 
                            ? `0 0 35px ${styles.glow}, 0 25px 50px -10px rgba(0,0,0,0.95)` 
                            : (isPulsing ? `0 0 25px ${styles.glow}` : "0 22px 45px -12px rgba(0,0,0,0.95)")
                        }}
                        whileHover={{ y: yOffset - 8, scale: scale * 1.02, zIndex: 60, filter: 'brightness(1) contrast(1)' }}
                        whileTap={{ scale: scale * 0.98 }}
                        whileDrag={{ 
                          scale: scale * 1.05, 
                          zIndex: 80, 
                          cursor: 'grabbing',
                          filter: 'brightness(1) contrast(1)',
                          boxShadow: `0 25px 60px -10px rgba(0,0,0,0.95), 0 0 30px ${styles.glow}`
                        }}
                        transition={{ 
                          type: 'spring', 
                          damping: 22, 
                          stiffness: 220,
                          mass: 0.8
                        }}
                        onClick={() => {
                          if (isDraggingCard.current) return;
                          sounds.playPop();
                          setFocusedCardId(isFocused ? null : card.id);
                        }}
                        className={`absolute w-[250px] xs:w-[270px] sm:w-[290px] h-[365px] xs:h-[385px] sm:h-[405px] ${styles.cardBg} border-2 ${styles.border} ${styles.leftBorder} border-l-4 rounded-2xl p-4 sm:p-5 flex flex-col justify-between group overflow-hidden cursor-grab active:cursor-grabbing shadow-2xl transition-colors will-change-transform`}
                      >
                        {/* Animated Rising Liquid Fill Effect that rises with sip count */}
                        <CardLiquidFill 
                          sips={cardSips[card.id] || 0} 
                          pack={card.pack} 
                          className="rounded-b-2xl"
                        />

                        {/* Top Bar: Pack Intensity Badge + Rule Trigger + Remove Button */}
                        <div className="relative z-10 flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${styles.badge}`}>
                              {card.pack.replace(/_/g, ' ')}
                            </span>
                            {card.rarity === 'rare' ? (
                              <span className="text-[8px] font-black uppercase tracking-widest text-amber-300 bg-amber-500/25 px-2 py-0.5 rounded-md border border-amber-400/40 shadow-[0_0_8px_rgba(245,158,11,0.3)] flex items-center gap-0.5">
                                ★ Rare
                              </span>
                            ) : (
                              <span className="text-[8px] font-black uppercase tracking-widest text-slate-300 bg-white/10 px-2 py-0.5 rounded-md border border-white/10">
                                Common
                              </span>
                            )}
                            <span className={`text-[8px] font-black uppercase tracking-widest ${styles.accent} bg-black/60 px-2 py-0.5 rounded-md border border-white/10`}>
                              {card.trigger.replace(/_/g, ' ')}
                            </span>
                          </div>

                          {drawnCards.length > 3 && (
                            <button 
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveCard(card.id);
                              }}
                              className="p-1.5 bg-red-500/20 hover:bg-red-500/40 text-red-400 hover:text-red-300 rounded-full border border-red-500/30 transition-all active:scale-90"
                              title="Remove Card"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Card Title & Description - Solid & High Contrast */}
                        <div className="relative z-10 space-y-2 text-left my-auto">
                          <Neon3DCardTitle 
                            title={card.title} 
                            pack={card.pack} 
                            size="md" 
                          />
                          <p className="text-xs sm:text-sm text-slate-100/95 leading-relaxed font-medium line-clamp-3">
                            {card.description}
                          </p>
                        </div>
                        
                        {/* Action Requirement Banner */}
                        <div className="relative z-10 bg-black/80 backdrop-blur-md py-2 px-3 rounded-xl border border-white/20 text-center shadow-md">
                          <div className="bg-black/50 border border-white/10 rounded-lg py-1.5 px-2.5">
                            <span className={`text-xs sm:text-sm font-black ${styles.accent} uppercase tracking-tight block truncate drop-shadow-sm`}>
                              {card.action}
                            </span>
                          </div>
                        </div>

                        {/* Sips Tracker with Liquid Glow & Flip Counter */}
                        <div className="relative z-20 flex items-center justify-between bg-black/80 px-3 py-1.5 rounded-xl border border-white/20 shadow-inner mt-1 backdrop-blur-md">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[8px] font-black text-white/70 uppercase tracking-widest">Sips</span>
                            {(cardSips[card.id] || 0) > 0 && (
                              <span 
                                className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" 
                                title="Liquid Level Rising"
                              />
                            )}
                          </div>
                          
                          <div className="flex items-center gap-1.5">
                            <button 
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                internalUpdateSips(card.id, -1);
                              }}
                              className="p-1 hover:bg-white/15 rounded-lg transition-all active:scale-90 text-white/50 hover:text-white"
                              title="Decrease sips"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                            
                            <div className="flex flex-col items-center min-w-[26px]">
                              <AnimatePresence mode="popLayout">
                                <motion.span 
                                  key={cardSips[card.id] || 0}
                                  initial={{ y: 5, opacity: 0, scale: 0.6 }}
                                  animate={{ y: 0, opacity: 1, scale: 1 }}
                                  exit={{ y: -5, opacity: 0, scale: 0.6 }}
                                  className="font-mono font-black text-white text-base leading-none block drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                                >
                                  {cardSips[card.id] || 0}
                                </motion.span>
                              </AnimatePresence>
                            </div>

                            <button 
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                internalUpdateSips(card.id, 1);
                              }}
                              className="p-1 hover:bg-white/15 rounded-lg transition-all active:scale-90 text-white/80 hover:text-white"
                              title="Increase sips"
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                {/* Mobile Fan Navigator & Card Pager Bar */}
                <div className="flex flex-col items-center gap-2 mt-2 w-full">
                  <div className="flex items-center justify-between w-full max-w-xs px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/15 text-xs shadow-xl">
                    <button 
                      onClick={() => handleSwipeCard('right')}
                      className="p-1.5 hover:bg-white/15 active:scale-90 rounded-full text-white/70 hover:text-white transition-all"
                      title="Previous card"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Card Dots Indicator */}
                    <div className="flex items-center gap-2">
                      {drawnCards.map((c) => {
                        const cStyles = PACK_STYLES[c.pack] || PACK_STYLES.rookie;
                        const isThisFocused = focusedCardId === c.id;
                        return (
                          <button
                            key={`dot-${c.id}`}
                            onClick={() => {
                              sounds.playPop();
                              setFocusedCardId(isThisFocused ? null : c.id);
                            }}
                            className={`h-2 rounded-full transition-all ${
                              isThisFocused 
                                ? `w-6 ${cStyles.accent.replace('text-', 'bg-')} shadow-[0_0_8px_${cStyles.glow}]` 
                                : 'w-2 bg-white/30 hover:bg-white/60'
                            }`}
                            title={`${c.title} • ${c.pack}`}
                          />
                        );
                      })}
                    </div>

                    <button 
                      onClick={() => handleSwipeCard('left')}
                      className="p-1.5 hover:bg-white/15 active:scale-90 rounded-full text-white/70 hover:text-white transition-all"
                      title="Next card"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Swipe Indicator */}
                  <div className="flex items-center gap-1.5 text-[10px] text-white/60 font-semibold tracking-wider uppercase">
                    <ChevronsLeftRight className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    <span>Swipe or tap cards to browse hand</span>
                  </div>
                </div>
              </div>
            ) : (
              /* Visually Straight List View with Full Text & Description Viewable */
              <div className="w-full max-w-xl mx-auto px-3 sm:px-4 space-y-3.5">
                {drawnCards.map((card, idx) => {
                  const styles = PACK_STYLES[card.pack] || PACK_STYLES.rookie;
                  return (
                    <motion.div
                      key={`list-card-${card.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                      className={`w-full ${styles.cardBg} border-2 ${styles.border} ${styles.leftBorder} border-l-[6px] rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden transition-all text-center flex flex-col items-center justify-between gap-3 sm:gap-4`}
                    >
                      {drawnCards.length > 3 && (
                        <button 
                          onClick={() => handleRemoveCard(card.id)}
                          className="absolute top-3 right-3 p-1.5 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all active:scale-90 border border-transparent hover:border-red-500/20 cursor-pointer z-10"
                          title="Remove Card"
                          aria-label="Remove Card"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Centered Column: Index, Badges, Full Title, Full Description */}
                      <div className="w-full flex flex-col items-center text-center space-y-2 sm:space-y-2.5">
                        {/* Header Row - Centered */}
                        <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap w-full">
                          <span className="w-5 h-5 rounded-full bg-black/60 border border-white/15 text-[10px] font-mono font-bold text-white/80 flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          {card.rarity === 'rare' ? (
                            <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/25 text-amber-300 border border-amber-400/50 shadow-[0_0_8px_rgba(245,158,11,0.35)] flex items-center gap-0.5">
                              ★ Rare
                            </span>
                          ) : (
                            <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/10 text-white/70 border border-white/10">
                              Common
                            </span>
                          )}
                          <span className={`text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${styles.badge}`}>
                            {card.trigger.replace(/_/g, ' ')}
                          </span>
                          <span className="text-[9px] text-white/50 uppercase font-bold tracking-wider">
                            • {card.pack.replace(/_/g, ' ')}
                          </span>
                        </div>

                        {/* Full Card Title - Centered */}
                        <h4 className="text-lg sm:text-2xl font-display font-black text-white uppercase tracking-tight leading-snug text-center">
                          {card.title}
                        </h4>

                        {/* Full Description - Left-aligned */}
                        <p className="text-xs sm:text-sm text-slate-100/95 font-normal leading-relaxed text-left w-full">
                          {card.description}
                        </p>
                      </div>

                      {/* Bottom Row: Sip Amount Required & Sips Counter on Same Line, Equally Spaced Apart */}
                      <div className="w-full flex items-center justify-between gap-3 pt-3 border-t border-white/10 shrink-0">
                        {/* Sip Amount Required */}
                        <div className="inline-flex items-center bg-black/80 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-xl border border-white/20 shadow-inner">
                          <span className={`text-xs sm:text-sm font-black uppercase tracking-tight ${styles.accent}`}>
                            {card.action}
                          </span>
                        </div>

                        {/* Sips Counter */}
                        <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-black/80 px-2.5 sm:px-3 py-1.5 rounded-xl border border-white/20 shadow-inner">
                          <button 
                            onClick={() => internalUpdateSips(card.id, -1)}
                            className="p-1 hover:bg-white/15 rounded-lg transition-all active:scale-90 text-white/50 hover:text-white cursor-pointer"
                            title="Decrease sips"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          <div className="flex flex-col items-center min-w-[28px] sm:min-w-[30px] text-center">
                            <AnimatePresence mode="popLayout">
                              <motion.span 
                                key={cardSips[card.id] || 0}
                                initial={{ y: 4, opacity: 0, scale: 0.6 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: -4, opacity: 0, scale: 0.6 }}
                                className="text-sm sm:text-base font-black text-white leading-none block font-mono"
                              >
                                {cardSips[card.id] || 0}
                              </motion.span>
                            </AnimatePresence>
                            <span className="text-[7px] text-white/40 uppercase font-black tracking-widest mt-0.5">Sips</span>
                          </div>
                          <button 
                            onClick={() => internalUpdateSips(card.id, 1)}
                            className="p-1 hover:bg-white/15 rounded-lg transition-all active:scale-90 text-white/70 hover:text-white cursor-pointer"
                            title="Increase sips"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action Row: Spread Cards and + Draw Card on the same line, equally spaced apart */}
          <div className="w-full max-w-md mx-auto flex items-center justify-between gap-2.5 sm:gap-3 px-1 sm:px-2">
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                setFocusedCardId(null);
                if (displayMode === 'list') {
                  setDisplayMode('fan');
                }
              }}
              className="h-10 px-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-black rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center shrink-0 cursor-pointer"
              title="Spread Cards"
              aria-label="Spread Cards"
            >
              {/* Card Spread / Fan Icon */}
              <svg 
                className="w-5 h-5 text-emerald-400" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.8" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect 
                  x="7.5" 
                  y="4.5" 
                  width="9" 
                  height="13.5" 
                  rx="1.5" 
                  transform="rotate(-24 12 18)" 
                  className="fill-emerald-500/10" 
                />
                <rect 
                  x="7.5" 
                  y="4.5" 
                  width="9" 
                  height="13.5" 
                  rx="1.5" 
                  transform="rotate(24 12 18)" 
                  className="fill-emerald-500/10" 
                />
                <rect 
                  x="7.5" 
                  y="4.5" 
                  width="9" 
                  height="13.5" 
                  rx="1.5" 
                  className="fill-black/60" 
                />
              </svg>
            </button>

            <button 
              type="button"
              onClick={handleDrawOneMore}
              disabled={drawnCards.length >= 6}
              className={`flex-1 py-2.5 px-3 font-black rounded-xl shadow-lg active:scale-95 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 ${
                drawnCards.length >= 6 
                  ? 'bg-white/5 border border-white/10 text-white/30 cursor-not-allowed'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/25 cursor-pointer'
              }`}
              title={drawnCards.length >= 6 ? 'Max 6 Cards Dealt' : 'Draw Card'}
            >
              <span>+ Draw Card</span>
            </button>

            {/* Mini View Toggle at Bottom */}
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md shrink-0">
              <button 
                type="button"
                onClick={() => setDisplayMode('fan')}
                className={`p-1.5 rounded-full transition-all ${displayMode === 'fan' ? 'bg-emerald-500 text-white shadow-lg' : 'text-white/40 hover:text-white/60'}`}
                title="Fan View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button 
                type="button"
                onClick={() => setDisplayMode('list')}
                className={`p-1.5 rounded-full transition-all ${displayMode === 'list' ? 'bg-emerald-500 text-white shadow-lg' : 'text-white/40 hover:text-white/60'}`}
                title="List View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
      </div>
    )}
    </div>
  );
}

function SoloRoom({ 
  onExit, 
  initialCard, 
  initialPendingCards, 
  onCardSelected, 
  onPackOpened,
  drinkPoints,
  onUpdateDrinkPoints,
  cardSips,
  onUpdateCardSips,
  onOpenRecap,
  onOpenDrinkTips,
  onReset
}: { 
  onExit: () => void,
  initialCard: DrinkingCard | null,
  initialPendingCards: DrinkingCard[] | null,
  onCardSelected: (card: DrinkingCard | null) => void,
  onPackOpened: (cards: DrinkingCard[] | null) => void,
  drinkPoints: number,
  onUpdateDrinkPoints: (val: number | ((prev: number) => number)) => void,
  cardSips: Record<string, number>,
  onUpdateCardSips: (val: Record<string, number> | ((prev: Record<string, number>) => Record<string, number>)) => void,
  onOpenRecap?: () => void,
  onOpenDrinkTips?: () => void,
  onReset: () => void
}) {
  const [isDrawing, setIsDrawing] = useState(initialCard === null || (initialPendingCards !== null && initialPendingCards.length > 0));
  const [isPulsing, setIsPulsing] = useState(false);
  const [sipConfettiBurst, setSipConfettiBurst] = useState(0);
  const [milestoneCelebration, setMilestoneCelebration] = useState<{ sips: number; title: string } | null>(null);

  const updateSoloSips = (cardId: string, delta: number) => {
    // Also select this card as the "active" card if it isn't already
    const selectedCard = initialPendingCards?.find(c => c.id === cardId);
    if (selectedCard) {
      onCardSelected(selectedCard);
    }

    const currentSips = cardSips[cardId] || 0;
    const nextSips = Math.max(0, currentSips + delta);

    onUpdateCardSips(prev => ({
      ...prev,
      [cardId]: nextSips
    }));
    onUpdateDrinkPoints(prev => Math.max(0, prev + delta));
    
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 300);

    // Trigger celebratory burst of confetti every 5 sips logged on a single card action (5, 10, 15, 20...)
    if (delta > 0 && nextSips > 0 && nextSips % 5 === 0) {
      setSipConfettiBurst(prev => prev + 1);
      const cardTitle = selectedCard?.title || initialCard?.title || 'Card Play';
      setMilestoneCelebration({ sips: nextSips, title: cardTitle });
      setTimeout(() => setMilestoneCelebration(null), 2500);
      sounds.playSuccess?.();
      haptics.celebrate();
    } else if (delta > 0) {
      sounds.playSuccess?.();
      haptics.sip();
    } else {
      sounds.playPop?.();
      haptics.sipMinus();
    }
  };

  const handleDrawStart = () => {
    sounds.playShuffle?.();
    haptics.cardDraw();
    setIsDrawing(true);
  };

  const handleExit = () => {
    sounds.playPop?.();
    onExit();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 relative"
    >
      {/* 5 Sips Milestone Celebration Confetti Burst */}
      <RecapConfetti triggerKey={sipConfettiBurst} count={35} onlyOnTrigger={true} />

      {/* 5 Sips Milestone Toast */}
      <AnimatePresence>
        {milestoneCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 320 }}
            className="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 z-[350] pointer-events-none w-auto max-w-[90vw]"
          >
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-black/90 border border-amber-400/60 shadow-[0_0_35px_rgba(245,158,11,0.55)] backdrop-blur-xl">
              <span className="text-2xl animate-bounce">🎉</span>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-amber-400 animate-spin" /> 5 Sips Milestone!
                </span>
                <span className="text-xs font-bold text-white leading-tight">
                  {milestoneCelebration.sips} sips logged on {milestoneCelebration.title}!
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="w-full flex items-center justify-between gap-2 flex-nowrap">
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button 
            onClick={handleExit} 
            className="h-9 w-9 rounded-full bg-white/5 border border-white/10 text-emerald-100/70 hover:bg-white/10 hover:text-white transition-all flex items-center justify-center shrink-0 active:scale-95 cursor-pointer"
            title="Home"
            aria-label="Home"
          >
            <Home className="w-4 h-4" />
          </button>
          <button 
            onClick={() => {
              sounds.playSweep?.();
              onReset();
              setIsDrawing(true);
            }} 
            className="h-9 w-9 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all flex items-center justify-center shrink-0 active:scale-95 cursor-pointer"
            title="Reset Game"
            aria-label="Reset Game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {onOpenDrinkTips && (
            <button 
              type="button"
              onClick={() => {
                sounds.playPop?.();
                haptics.light();
                onOpenDrinkTips();
              }} 
              className="h-9 w-9 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 hover:bg-amber-500/25 transition-all flex items-center justify-center shrink-0 active:scale-95 cursor-pointer shadow-sm"
              title="Drink Pacing & Pack Tips"
              aria-label="Drink Tips"
            >
              <Lightbulb className="w-4 h-4 text-amber-400" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-nowrap">
          {onOpenRecap && (
            <button 
              onClick={onOpenRecap}
              className="h-9 w-9 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition-all flex items-center justify-center shadow-sm active:scale-95 shrink-0 cursor-pointer"
              title="View Session Recap"
              aria-label="Recap"
            >
              <Award className="w-4 h-4 text-amber-400" />
            </button>
          )}

          <div className={`h-9 bg-white/10 backdrop-blur-md border border-white/20 px-3 sm:px-4 rounded-full flex items-center gap-1.5 sm:gap-2 transition-transform shrink-0 ${isPulsing ? 'scale-105' : ''}`}>
            <Flame className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-100/60">Sips</span>
            <span className="font-display font-black text-emerald-400 tabular-nums text-xs sm:text-sm">{drinkPoints}</span>
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto space-y-8 md:space-y-12 py-6 md:py-12">
        <div className="text-center space-y-2">
          <h2 className="text-4xl md:text-5xl font-display font-black uppercase italic tracking-tighter text-white">Match Day Arena</h2>
          <p className="text-emerald-100/40 text-xs md:text-sm">Active match cards &amp; in-game drinking rules</p>
        </div>

        <AnimatePresence mode="wait">
          {isDrawing ? (
            <motion.div
              key="pack-selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <CardPackSystem 
                initialDrawnCards={initialPendingCards}
                onPackOpened={onPackOpened}
                onUpdateSips={updateSoloSips}
                cardSips={cardSips}
              />
            </motion.div>
          ) : initialCard ? (() => {
            const soloCardStyles = PACK_STYLES[initialCard.pack] || PACK_STYLES.rookie;
            return (
            <motion.div 
              key={initialCard.id}
              initial={{ scale: 0.9, opacity: 0, rotateY: 90 }}
              animate={{ 
                scale: isPulsing ? 1.02 : 1, 
                opacity: 1, 
                rotateY: 0,
                boxShadow: isPulsing ? `0 0 50px ${soloCardStyles.glow}` : "0 25px 50px -12px rgb(0 0 0 / 0.85)"
              }}
              exit={{ scale: 0.9, opacity: 0, rotateY: -90 }}
              transition={{ type: 'spring', damping: 12 }}
              className={`${soloCardStyles.cardBg} border-2 ${soloCardStyles.border} ${soloCardStyles.leftBorder} border-l-8 p-6 md:p-12 rounded-3xl md:rounded-[40px] text-white shadow-2xl relative overflow-hidden flex flex-col items-center text-center`}
            >
              {/* Animated Rising Liquid Fill Effect that rises with sip count */}
              <CardLiquidFill 
                sips={cardSips[initialCard.id] || 0} 
                pack={initialCard.pack} 
                className="rounded-b-3xl md:rounded-b-[40px]"
              />

              <div className="mb-6 md:mb-8 p-4 md:p-6 bg-black/60 rounded-full border border-white/15 shadow-inner">
                <Beer className="w-10 h-10 md:w-16 md:h-16 text-yellow-400" />
              </div>
              
              <div className="relative z-10 space-y-4 md:space-y-6 w-full">
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full ${soloCardStyles.badge}`}>
                    {initialCard.pack.replace(/_/g, ' ')}
                  </span>
                  {initialCard.rarity === 'rare' ? (
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-300 bg-amber-500/25 px-3 py-1 rounded-full border border-amber-400/40 shadow-[0_0_10px_rgba(245,158,11,0.35)] flex items-center gap-1">
                      ★ Rare Action
                    </span>
                  ) : (
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
                      Common
                    </span>
                  )}
                  <span className={`text-[10px] font-black uppercase tracking-widest ${soloCardStyles.accent} bg-black/60 px-3 py-1 rounded-full border border-white/15`}>
                    Trigger: {initialCard.trigger}
                  </span>
                </div>
                <Neon3DCardTitle 
                  title={initialCard.title} 
                  pack={initialCard.pack} 
                  size="lg" 
                  className="max-w-xl mx-auto"
                />
                <p className="text-slate-100 font-normal text-base md:text-xl max-w-md mx-auto leading-relaxed">
                  {initialCard.description}
                </p>
                <div className="pt-2 md:pt-4 flex flex-col items-center gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className="bg-black/60 backdrop-blur-md px-6 py-2.5 rounded-2xl border border-white/20 shadow-inner">
                      <span className="font-black uppercase text-2xl md:text-5xl text-white drop-shadow-xl">{initialCard.action}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-2xl border border-white/5 backdrop-blur-sm mt-4">
                    <button 
                      onClick={() => updateSoloSips(initialCard.id, -1)}
                      className="p-1.5 hover:bg-white/5 rounded-xl transition-all active:scale-95"
                    >
                      <ChevronDown className="w-5 h-5 text-white/30 hover:text-white" />
                    </button>
                    
                    <div className="flex flex-col items-center relative min-w-[40px]">
                      <AnimatePresence mode="popLayout">
                        <motion.div 
                          key={cardSips[initialCard.id] || 0}
                          initial={{ y: 10, opacity: 0, scale: 0.5 }}
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          exit={{ y: -10, opacity: 0, scale: 0.5 }}
                          className="text-[24px] font-display font-black text-white/90"
                        >
                          {cardSips[initialCard.id] || 0}
                        </motion.div>
                      </AnimatePresence>
                      <div className="text-[8px] font-bold text-white/20 uppercase tracking-widest -mt-1">Sips</div>
                    </div>

                    <button 
                      onClick={() => updateSoloSips(initialCard.id, 1)}
                      className="p-1.5 hover:bg-white/10 rounded-xl transition-all active:scale-95"
                    >
                      <ChevronUp className="w-5 h-5 text-white/60 hover:text-white" />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row gap-3 md:gap-4 w-full pt-8 md:pt-12">
                  <button 
                    onClick={handleDrawStart}
                    className="flex-1 bg-white/10 border border-white/10 text-white font-black py-4 md:py-5 rounded-2xl hover:bg-white/20 transition-all text-sm uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <Dices className="w-4 h-4" /> Switch Rule
                  </button>
                </div>
              </div>
            </motion.div>
            );
          })() : (
            <div className="h-64 md:h-96 bg-white/5 backdrop-blur-md rounded-3xl md:rounded-[40px] flex flex-col items-center justify-center gap-6 text-emerald-100/30 border border-dashed border-white/20">
              <PackageOpen className="w-12 h-12 md:w-16 md:h-16 opacity-20" />
              <button onClick={handleDrawStart} className="bg-white text-emerald-900 px-8 md:px-10 py-3 md:py-4 rounded-2xl font-black uppercase tracking-tighter shadow-xl">Choose Your Pack</button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}



function Onboarding({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);

  // Immediately record tutorial as presented so it will NEVER auto-popup a second time
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('hasSeenOnboarding', 'true');
      localStorage.setItem('watch_draw_sip_tutorial_completed_v1', 'true');
    }
  }, []);
  
  const steps = [
    {
      title: "Welcome to Watch.Draw.Sip!",
      description: "Transform every football game day into an interactive experience with live gridiron triggers, card packs, and sip tracking.",
      icon: <FootballBeerLogo size={64} glow={true} />,
      color: "from-amber-500/20 to-emerald-900/40"
    },
    {
      title: "Choose Your Intensity",
      description: "Pick between Preseason Drive (1-2 sips), Primetime Red Zone (3-5 sips), or Super Bowl Drive (5+ sips or finish your drink) to suit your game day.",
      icon: <Beer className="w-16 h-16 text-yellow-400" />,
      color: "from-blue-500/20 to-blue-900/40"
    },
    {
      title: "Draw Your Game Deck",
      description: "Open packs to draw cards into your fan hand. Each card has a live Football Trigger (like a touchdown, sack, penalty, or interception) and a sip action.",
      icon: <Dices className="w-16 h-16 text-yellow-400" />,
      color: "from-yellow-500/20 to-yellow-900/40"
    },
    {
      title: "Real-Time Game Triggers",
      description: "Whenever the gridiron action happens on screen, log your sips with one tap on the card to keep score for the game.",
      icon: <Sparkles className="w-16 h-16 text-purple-400" />,
      color: "from-purple-500/20 to-purple-900/40"
    }
  ];

  const handleNext = () => {
    sounds.playPop();
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[600] bg-emerald-deep/95 backdrop-blur-2xl flex items-center justify-center p-6"
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #10b981 0%, transparent 70%)' }}></div>
      
      <motion.div 
        key={step}
        initial={{ x: 50, opacity: 0, scale: 0.95 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        exit={{ x: -50, opacity: 0, scale: 0.95 }}
        className={`max-w-md w-full bg-gradient-to-br ${steps[step].color} backdrop-blur-xl border border-white/20 rounded-[40px] p-8 sm:p-10 text-center space-y-6 sm:space-y-8 relative overflow-hidden shadow-2xl`}
      >
        {/* Dismiss Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors cursor-pointer z-10"
          title="Dismiss Tutorial"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
            className="h-full bg-emerald-400"
          />
        </div>

        <div className="flex justify-center pt-2">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 10 }}
            className="p-5 sm:p-6 bg-white/10 rounded-[32px] border border-white/20 shadow-inner"
          >
            {steps[step].icon}
          </motion.div>
        </div>

        <div className="space-y-3 sm:space-y-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-black uppercase italic text-white tracking-tighter leading-none text-center">
            {steps[step].title}
          </h2>
          <p className="text-emerald-100/70 text-xs sm:text-sm leading-relaxed text-center">
            {steps[step].description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:gap-4">
          <button 
            onClick={handleNext}
            className="w-full h-14 sm:h-16 bg-white text-emerald-900 font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-emerald-100 transition-all active:scale-95 shadow-xl cursor-pointer"
          >
            <span className="text-sm uppercase tracking-wider">{step < steps.length - 1 ? "Next Step" : "Get Started"}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          {step < steps.length - 1 && (
            <button 
              onClick={onClose}
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all cursor-pointer py-1"
            >
              Skip Tutorial
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ResponsibleDrinkingModal({ onAgree }: { onAgree: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[500] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ type: "spring", damping: 25, stiffness: 320 }}
        className="relative z-10 w-full max-w-sm bg-[#0e071c] border border-red-500/30 rounded-3xl p-5 sm:p-6 text-center space-y-4 shadow-[0_0_40px_rgba(239,68,68,0.2)] overflow-hidden"
      >
        {/* Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-amber-400 to-red-500" />

        {/* Close / Dismiss button */}
        <button
          type="button"
          onClick={onAgree}
          className="absolute top-3 right-3 p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title="Dismiss"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-black uppercase tracking-wider">
            <ShieldAlert className="w-3 h-3" />
            <span>Safety Pledge</span>
          </div>

          <h2 className="text-xl font-display font-black uppercase tracking-tight text-white leading-tight">
            Drink Responsibly &amp; <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-300">
              Never Drink &amp; Drive
            </span>
          </h2>
        </div>

        {/* Short & Direct Points */}
        <div className="space-y-2 text-left">
          <div className="p-2.5 rounded-xl bg-red-950/30 border border-red-500/20 flex items-center gap-2.5">
            <div className="p-1.5 bg-red-500/20 rounded-lg text-red-400 shrink-0">
              <Car className="w-3.5 h-3.5" />
            </div>
            <p className="text-white/90 text-xs leading-snug">
              <strong className="text-red-300 font-bold uppercase tracking-wide">Never Drive:</strong> Use a designated driver or rideshare.
            </p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5">
            <div className="p-1.5 bg-amber-500/20 rounded-lg text-amber-400 shrink-0">
              <Beer className="w-3.5 h-3.5" />
            </div>
            <p className="text-white/90 text-xs leading-snug">
              <strong className="text-amber-300 font-bold uppercase tracking-wide">Pace Yourself:</strong> Water &amp; non-alcoholic drinks welcome.
            </p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5">
            <div className="p-1.5 bg-emerald-500/20 rounded-lg text-emerald-400 shrink-0">
              <HeartHandshake className="w-3.5 h-3.5" />
            </div>
            <p className="text-white/90 text-xs leading-snug">
              <strong className="text-emerald-300 font-bold uppercase tracking-wide">21+ &amp; No Pressure:</strong> Pass anytime. Know your limits.
            </p>
          </div>
        </div>

        {/* Quick Agree Button */}
        <div className="pt-1">
          <button 
            onClick={() => {
              sounds.playChime();
              onAgree();
            }}
            id="agree-responsible-drinking-button"
            className="w-full h-11 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-emerald-950 font-black rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-emerald-500/20 text-xs uppercase tracking-wider font-display cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-950 shrink-0" />
            <span>I Agree • Let's Play</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GameRecapModal({
  drinkPoints,
  cardSips,
  onClose,
  onReset
}: {
  drinkPoints: number;
  cardSips: Record<string, number>;
  onClose: () => void;
  onReset: () => void;
}) {
  const [confettiBurst, setConfettiBurst] = useState(0);

  useEffect(() => {
    sounds.playSuccess?.();
    haptics.celebrate();
  }, []);

  const triggerCelebrate = () => {
    sounds.playSuccess?.();
    haptics.celebrate();
    setConfettiBurst(prev => prev + 1);
  };

  const activeCardsCount = Object.keys(cardSips).filter(k => (cardSips[k] || 0) > 0).length;
  const getSessionRating = () => {
    if (drinkPoints === 0) return { label: 'Kickoff Fresh 🏈', color: 'text-emerald-400' };
    if (drinkPoints >= 20 || activeCardsCount >= 6) return { label: 'Super Bowl MVP 🏆', color: 'text-amber-400' };
    if (drinkPoints >= 10 || activeCardsCount >= 3) return { label: 'Red Zone Pro 🔥', color: 'text-emerald-400' };
    return { label: 'Game Day Starter ⭐', color: 'text-blue-400' };
  };
  const rating = getSessionRating();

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
        className="relative z-10 w-full max-w-lg bg-[#0c0517] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl text-center my-auto overflow-hidden"
      >
        <RecapConfetti triggerKey={confettiBurst} />

        <div className="flex flex-col justify-center items-center gap-2">
          <button 
            type="button"
            onClick={triggerCelebrate}
            className="group relative p-3.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-2xl text-amber-400 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/10 cursor-pointer"
            title="Click for celebratory confetti! 🎉"
          >
            <Award className="w-8 h-8 group-hover:rotate-12 transition-transform" />
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-400 text-black text-[10px] font-black flex items-center justify-center shadow-md animate-bounce">
              ✨
            </div>
          </button>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/70">
            Session Complete! 🎉
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-display font-black uppercase italic tracking-tight text-white">
            Match Day Recap
          </h2>
          <p className="text-white/50 text-xs sm:text-sm">Summary of your football drinking game stats</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> Sips
            </span>
            <span className="text-2xl font-display font-black text-white mt-1 tabular-nums">{drinkPoints}</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
              Cards Hit
            </span>
            <span className="text-2xl font-display font-black text-white mt-1 tabular-nums">{activeCardsCount}</span>
          </div>
        </div>

        {/* Card Sips Distribution Breakdown Chart */}
        <SipDistributionChart cardSips={cardSips} />

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/60 font-semibold">Session Status</span>
            <span className={`font-black ${rating.color}`}>{rating.label}</span>
          </div>
          <p className="text-[11px] text-white/50 leading-relaxed">
            Remember: Know your limit, never drink and drive, and look out for your teammates!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={() => {
              sounds.playSweep?.();
              onReset();
            }}
            className="w-full sm:w-1/2 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-bold rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Stats
          </button>
          <button
            onClick={() => {
              sounds.playPop?.();
              onClose();
            }}
            className="w-full sm:w-1/2 py-3 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black rounded-xl text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
          >
            Back to Field
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
