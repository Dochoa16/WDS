import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Check, Shield, Sparkles } from 'lucide-react';
import { NFL_TEAMS, NFLTeam } from '../data/nflTeams';
import { sounds } from '../lib/sounds';
import { haptics } from '../lib/haptics';

interface FavoriteTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTeamId?: string | null;
  onSelectTeam: (teamId: string | null) => void;
}

export function FavoriteTeamModal({
  isOpen,
  onClose,
  selectedTeamId,
  onSelectTeam
}: FavoriteTeamModalProps) {
  const [search, setSearch] = useState('');
  const [conferenceTab, setConferenceTab] = useState<'ALL' | 'AFC' | 'NFC'>('ALL');

  const filteredTeams = useMemo(() => {
    return NFL_TEAMS.filter((team) => {
      const matchesConf = conferenceTab === 'ALL' || team.conference === conferenceTab;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        team.fullName.toLowerCase().includes(query) ||
        team.name.toLowerCase().includes(query) ||
        team.city.toLowerCase().includes(query) ||
        team.abbr.toLowerCase().includes(query);
      return matchesConf && matchesSearch;
    });
  }, [search, conferenceTab]);

  if (!isOpen) return null;

  const handleSelect = (team: NFLTeam) => {
    sounds.playChime?.();
    haptics.light();
    onSelectTeam(team.id);
    onClose();
  };

  const handleClear = () => {
    sounds.playPop?.();
    haptics.light();
    onSelectTeam(null);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[300] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-zinc-950/95 border border-white/20 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] z-10"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 pb-3 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-sm">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-white flex items-center gap-2">
                  Select Favorite NFL Team
                </h2>
                <p className="text-xs text-white/50">
                  Display your squad badge on the home screen &amp; highlight their games
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/60 hover:text-white transition-all active:scale-95"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Conference Filter Tabs */}
          <div className="p-4 sm:p-5 pb-3 space-y-3 shrink-0 bg-white/[0.02] border-b border-white/5">
            <div className="relative">
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by city, mascot, or code (e.g. Chiefs, KC, 49ers)..."
                className="w-full bg-white/5 border border-white/15 focus:border-emerald-500/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Conference Tabs */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 p-1 bg-black/50 border border-white/10 rounded-xl">
                {(['ALL', 'AFC', 'NFC'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      sounds.playPop?.();
                      setConferenceTab(tab);
                    }}
                    className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                      conferenceTab === tab
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab === 'ALL' ? 'All 32 Teams' : tab}
                  </button>
                ))}
              </div>

              {selectedTeamId && (
                <button
                  onClick={handleClear}
                  className="text-[10px] font-bold text-red-400 hover:text-red-300 underline underline-offset-2 px-2 py-1 transition-colors"
                >
                  Clear Selection
                </button>
              )}
            </div>
          </div>

          {/* Teams Grid */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 scrollbar-thin scrollbar-thumb-white/10">
            {filteredTeams.length === 0 ? (
              <div className="py-12 text-center text-white/40 text-xs">
                No teams matched "{search}".
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
                {filteredTeams.map((team) => {
                  const isSelected = selectedTeamId === team.id;
                  return (
                    <button
                      key={team.id}
                      type="button"
                      onClick={() => handleSelect(team)}
                      className={`group relative p-3 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between gap-2.5 cursor-pointer active:scale-95 ${
                        isSelected
                          ? 'bg-emerald-500/20 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)] ring-1 ring-emerald-400'
                          : 'bg-black/40 hover:bg-white/[0.08] border-white/10 hover:border-white/25 shadow-sm'
                      }`}
                    >
                      {/* Top Row: Team Logo + Abbr */}
                      <div className="flex items-center justify-between w-full">
                        <div 
                          className="w-12 h-12 rounded-xl p-1 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                          style={{ borderColor: `${team.primaryColor}55` }}
                        >
                          <img
                            src={team.logo}
                            alt={team.fullName}
                            className="w-10 h-10 object-contain drop-shadow-md"
                            loading="lazy"
                            onError={(e) => {
                              // Fallback if image load fails
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>

                        {isSelected ? (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        ) : (
                          <span 
                            className="text-[10px] font-mono font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 text-white/60"
                          >
                            {team.abbr}
                          </span>
                        )}
                      </div>

                      {/* Team Details */}
                      <div>
                        <div className="text-[10px] text-white/50 font-medium truncate">
                          {team.city}
                        </div>
                        <div className="text-xs font-black uppercase tracking-tight text-white group-hover:text-emerald-300 transition-colors truncate">
                          {team.name}
                        </div>
                        <div className="text-[9px] text-white/40 font-semibold tracking-wider uppercase mt-0.5">
                          {team.conference} • {team.division}
                        </div>
                      </div>

                      {/* Accent Color Indicator Bar */}
                      <div 
                        className="w-full h-1 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{ background: `linear-gradient(90deg, ${team.primaryColor}, ${team.secondaryColor})` }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="p-3 sm:p-4 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-xs text-white/40 shrink-0">
            <span className="flex items-center gap-1.5 text-[11px]">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> 
              Selected team badge displays on Home &amp; live cards
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all active:scale-95"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
