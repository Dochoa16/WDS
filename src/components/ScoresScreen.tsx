import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  RotateCw, 
  Search, 
  Calendar, 
  Play, 
  Tv, 
  Zap, 
  CheckCircle2, 
  Clock, 
  MapPin,
  Beer
} from 'lucide-react';
import { FootballMatch, fetchLiveMatches, DEFAULT_FOOTBALL_MATCHES } from '../services/soccerService';
import { sounds } from '../lib/sounds';
import { haptics } from '../lib/haptics';
import { PackType } from '../types';

interface ScoresScreenProps {
  onBack: () => void;
  onSelectPack: (pack: PackType) => void;
}

export function ScoresScreen({ onBack, onSelectPack }: ScoresScreenProps) {
  const [matches, setMatches] = useState<FootballMatch[]>(() => DEFAULT_FOOTBALL_MATCHES);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'live' | 'upcoming' | 'final'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastRefreshed, setLastRefreshed] = useState<Date>(() => new Date());

  const handleManualRefresh = async () => {
    setRefreshing(true);
    sounds.playPop();
    haptics.light();
    try {
      const data = await fetchLiveMatches();
      setMatches(data);
    } finally {
      setRefreshing(false);
      setLastRefreshed(new Date());
    }
  };

  useEffect(() => {
    let isMounted = true;
    // Initial fetch in background
    fetchLiveMatches().then((data) => {
      if (isMounted && data && data.length > 0) {
        setMatches(data);
        setLastRefreshed(new Date());
      }
    });

    // Periodic 30-second poll
    const interval = setInterval(() => {
      fetchLiveMatches().then((data) => {
        if (isMounted && data && data.length > 0) {
          setMatches(data);
          setLastRefreshed(new Date());
        }
      });
    }, 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const liveMatches = matches.filter(m => m.status === 'IN_PLAY');
  const upcomingMatches = matches.filter(m => m.status === 'SCHEDULED');
  const finishedMatches = matches.filter(m => m.status === 'FINISHED');

  const filteredMatches = matches
    .filter(m => {
      if (activeTab === 'live') return m.status === 'IN_PLAY';
      if (activeTab === 'upcoming') return m.status === 'SCHEDULED';
      if (activeTab === 'final') return m.status === 'FINISHED';
      return true;
    })
    .filter(m => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        m.homeTeam.name.toLowerCase().includes(q) ||
        (m.homeTeam.city && m.homeTeam.city.toLowerCase().includes(q)) ||
        (m.homeTeam.abbr && m.homeTeam.abbr.toLowerCase().includes(q)) ||
        m.awayTeam.name.toLowerCase().includes(q) ||
        (m.awayTeam.city && m.awayTeam.city.toLowerCase().includes(q)) ||
        (m.awayTeam.abbr && m.awayTeam.abbr.toLowerCase().includes(q)) ||
        (m.stadium && m.stadium.toLowerCase().includes(q))
      );
    });

  const handleStartGame = () => {
    sounds.playPackOpen();
    haptics.cardDraw();
    onSelectPack('pro');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="min-h-screen max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6 relative z-10"
    >
      {/* Top Header Navigation */}
      {/* Top Header Navigation */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pb-4 border-b border-white/10 relative">
        <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-start shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onBack();
              }}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white transition-all active:scale-95"
              title="Back to Game Deck"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-display font-black uppercase italic tracking-tight text-white leading-none">
                  Football Game Center
                </h1>
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/40 text-[9px] font-black uppercase tracking-wider text-red-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  Live Scores
                </span>
              </div>
              <p className="text-xs text-white/50 font-medium">Real-time NFL match day scores, quarters &amp; upcoming games</p>
            </div>
          </div>
        </div>

        {/* Top Tab Switcher & Manual Refresh */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full lg:flex-1 lg:justify-end">
          <div className="inline-flex p-1 bg-black/40 border border-white/10 rounded-xl shadow-inner backdrop-blur-md mx-auto self-center justify-center lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2 z-20">
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                haptics.light();
                onBack();
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-display font-black uppercase tracking-wider text-white/60 hover:text-white hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Beer className="w-3.5 h-3.5" />
              <span>Game Decks</span>
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg text-xs font-display font-black uppercase tracking-wider bg-red-500 text-white shadow-md shadow-red-500/25 flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>Live Scores</span>
            </button>
          </div>

          <div className="flex items-center gap-2 lg:ml-auto z-10 self-center">
            <span className="text-[10px] text-white/40 font-mono hidden sm:inline">
              Updated {lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button
              onClick={handleManualRefresh}
              disabled={refreshing}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer disabled:opacity-50"
              title="Refresh Scores"
            >
              <RotateCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-emerald-400' : ''}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10 text-xs font-bold overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              haptics.light();
              setActiveTab('all');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-emerald-500 text-white font-black shadow-md shadow-emerald-500/25'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            All Games ({matches.length})
          </button>
          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              haptics.light();
              setActiveTab('live');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'live'
                ? 'bg-red-500 text-white font-black shadow-md shadow-red-500/25'
                : 'text-red-400/90 hover:text-red-300 hover:bg-white/5'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
            Live Now ({liveMatches.length})
          </button>
          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              haptics.light();
              setActiveTab('upcoming');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 whitespace-nowrap ${
              activeTab === 'upcoming'
                ? 'bg-blue-600 text-white font-black shadow-md shadow-blue-500/25'
                : 'text-blue-300/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <Clock className="w-3 h-3" />
            Upcoming ({upcomingMatches.length})
          </button>
          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              haptics.light();
              setActiveTab('final');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 whitespace-nowrap ${
              activeTab === 'final'
                ? 'bg-white/20 text-white font-black shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            Final ({finishedMatches.length})
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[200px] sm:w-64">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search teams or stadiums..."
            className="w-full bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-white/10 focus:border-emerald-400/60 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/30 outline-none transition-all"
          />
        </div>
      </div>

      {/* Main Content: Match Cards Grid */}
      {filteredMatches.length === 0 ? (
        <div className="py-20 bg-white/[0.02] border border-white/10 rounded-3xl p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-white/40">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-display font-black uppercase text-white">No Matches Found</h3>
          <p className="text-xs text-white/50 max-w-sm mx-auto">
            {searchQuery ? `No games matching "${searchQuery}". Try searching for another team.` : 'No games currently scheduled in this category.'}
          </p>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold text-white transition-all"
            >
              Clear Filter
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredMatches.map((match) => {
              const isLive = match.status === 'IN_PLAY';
              const isFinished = match.status === 'FINISHED';
              const isScheduled = match.status === 'SCHEDULED';
              const homeScore = match.score.fullTime.home;
              const awayScore = match.score.fullTime.away;
              const homeWinning = (homeScore ?? -1) > (awayScore ?? -1);
              const awayWinning = (awayScore ?? -1) > (homeScore ?? -1);

              return (
                <motion.div
                  key={match.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`group relative rounded-2xl p-4 sm:p-5 transition-all duration-200 border flex flex-col justify-between gap-4 backdrop-blur-xl ${
                    isLive 
                      ? 'bg-gradient-to-br from-red-950/30 via-black/40 to-black/60 border-red-500/30 hover:border-red-400/60 shadow-[0_4px_25px_rgba(239,68,68,0.15)]'
                      : isScheduled
                      ? 'bg-gradient-to-br from-blue-950/25 via-black/40 to-black/60 border-blue-500/20 hover:border-blue-400/50'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Card Header: Status Badge + Network Broadcast */}
                  <div className="flex items-center justify-between text-xs pb-1">
                    <div className="flex items-center gap-2">
                      {isLive && (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 font-black text-[10px] tracking-wider uppercase shadow-inner">
                          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                          <span>{match.minute || 'LIVE'}</span>
                        </div>
                      )}
                      {isScheduled && (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-bold text-[10px] tracking-wider uppercase">
                          <Clock className="w-3 h-3 text-blue-400" />
                          <span>{match.minute || match.startTime || 'UPCOMING'}</span>
                        </div>
                      )}
                      {isFinished && (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/60 font-black text-[10px] tracking-wider uppercase">
                          <span>{match.minute || 'FINAL'}</span>
                        </div>
                      )}

                      {match.channel && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] font-black uppercase text-white/60">
                          <Tv className="w-2.5 h-2.5 text-white/40" />
                          {match.channel}
                        </span>
                      )}
                    </div>

                    {match.spread && (
                      <span className="text-[10px] font-bold text-white/40 tracking-tight">
                        {match.spread}
                      </span>
                    )}
                  </div>

                  {/* Matchup Center: Teams & Big Score Display */}
                  <div className="space-y-3 py-1">
                    {/* Home Team */}
                    <div className={`flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                      homeWinning && isLive
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-white'
                        : 'bg-black/30 border-white/5 text-white/90'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-black text-xs text-white border border-white/20 shadow-sm"
                          style={{ backgroundColor: match.homeTeam.color || '#059669' }}
                        >
                          {match.homeTeam.abbr || match.homeTeam.name.substring(0, 3).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-display font-black text-sm uppercase tracking-tight text-white">
                              {match.homeTeam.name}
                            </span>
                            {match.homeTeam.city && (
                              <span className="text-[10px] text-white/40 font-medium hidden sm:inline">
                                ({match.homeTeam.city})
                              </span>
                            )}
                          </div>
                          {match.homeTeam.record && (
                            <span className="text-[9px] text-white/40 font-bold">{match.homeTeam.record}</span>
                          )}
                        </div>
                      </div>

                      <div className="font-display font-black text-2xl tabular-nums">
                        {homeScore !== null ? (
                          <span className={homeWinning ? 'text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]' : 'text-white/70'}>
                            {homeScore}
                          </span>
                        ) : (
                          <span className="text-white/20 text-lg">-</span>
                        )}
                      </div>
                    </div>

                    {/* Away Team */}
                    <div className={`flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                      awayWinning && isLive
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-white'
                        : 'bg-black/30 border-white/5 text-white/90'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-black text-xs text-white border border-white/20 shadow-sm"
                          style={{ backgroundColor: match.awayTeam.color || '#2563eb' }}
                        >
                          {match.awayTeam.abbr || match.awayTeam.name.substring(0, 3).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-display font-black text-sm uppercase tracking-tight text-white">
                              {match.awayTeam.name}
                            </span>
                            {match.awayTeam.city && (
                              <span className="text-[10px] text-white/40 font-medium hidden sm:inline">
                                ({match.awayTeam.city})
                              </span>
                            )}
                          </div>
                          {match.awayTeam.record && (
                            <span className="text-[9px] text-white/40 font-bold">{match.awayTeam.record}</span>
                          )}
                        </div>
                      </div>

                      <div className="font-display font-black text-2xl tabular-nums">
                        {awayScore !== null ? (
                          <span className={awayWinning ? 'text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]' : 'text-white/70'}>
                            {awayScore}
                          </span>
                        ) : (
                          <span className="text-white/20 text-lg">-</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Situation & Location Bar */}
                  <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                    <div className="space-y-0.5">
                      {match.situation && (
                        <div className="text-[11px] font-bold text-emerald-300/90 flex items-center gap-1.5">
                          <Zap className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="truncate">{match.situation}</span>
                        </div>
                      )}
                      {match.stadium && (
                        <div className="text-[10px] text-white/40 flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-white/30" />
                          <span>{match.stadium}</span>
                        </div>
                      )}
                    </div>

                    {/* Drink & Watch Action Button */}
                    <button
                      onClick={handleStartGame}
                      className="w-full sm:w-auto px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-display font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-500/20 active:scale-95 shrink-0"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Drink Along</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Match Day Drinking Tip Footer Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-black/40 to-emerald-500/10 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/20 rounded-xl text-amber-300 shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-display font-black uppercase tracking-wide text-white">
              Sync Your Game Day
            </h4>
            <p className="text-[11px] text-white/50">
              Pick your pack intensity, watch the live broadcast, and tap to log sips whenever on-field events happen!
            </p>
          </div>
        </div>
        <button
          onClick={handleStartGame}
          className="px-4 py-2 bg-white text-emerald-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-emerald-100 transition-all shrink-0 active:scale-95"
        >
          Quick Kickoff
        </button>
      </div>
    </motion.div>
  );
}
