import React, { useState } from 'react';
import { Shield, ChevronRight } from 'lucide-react';
import { getNFLTeam } from '../data/nflTeams';

interface FavoriteTeamBadgeProps {
  teamId?: string | null;
  onClick?: () => void;
  size?: 'sm' | 'md';
  showLabel?: boolean;
  className?: string;
}

export function FavoriteTeamBadge({
  teamId,
  onClick,
  size = 'md',
  showLabel = true,
  className = ''
}: FavoriteTeamBadgeProps) {
  const [failedTeamId, setFailedTeamId] = useState<string | null>(null);
  const team = getNFLTeam(teamId);
  const imgError = team ? failedTeamId === team.id : false;
  const isSmall = size === 'sm';
  const sizeClasses = isSmall ? 'h-9 px-2 sm:px-2.5 rounded-xl text-[11px]' : 'h-10 px-2.5 sm:px-3 rounded-2xl text-xs';

  if (!team) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center justify-center gap-1.5 ${sizeClasses} bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 hover:text-white font-bold active:scale-95 cursor-pointer shadow-sm shrink-0 transition-all backdrop-blur-md ${className}`}
        title="Select your favorite NFL team"
      >
        <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span className={showLabel ? 'inline' : 'hidden sm:inline'}>Pick Team</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex items-center gap-2 ${sizeClasses} border transition-all duration-300 cursor-pointer active:scale-95 shadow-sm hover:shadow-md shrink-0 backdrop-blur-md ${className}`}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderColor: `${team.primaryColor}88`,
        boxShadow: `0 0 12px ${team.primaryColor}25`
      }}
      title={`Favorite Team: ${team.fullName} • Tap to change`}
    >
      {/* Team Logo Badge */}
      <div 
        className="w-6 h-6 rounded-lg flex items-center justify-center overflow-hidden shrink-0 bg-white/10 border p-0.5"
        style={{ borderColor: team.secondaryColor }}
      >
        {!imgError ? (
          <img
            src={team.logo}
            alt={team.name}
            className="w-full h-full object-contain"
            onError={() => setFailedTeamId(team.id)}
          />
        ) : (
          <span className="font-black text-[9px] text-white font-mono">{team.abbr}</span>
        )}
      </div>

      {/* Team Label */}
      <div className={`items-center gap-1 ${showLabel ? 'flex' : 'hidden sm:flex'}`}>
        <span className="font-display font-black uppercase tracking-tight text-white group-hover:text-amber-300 transition-colors text-xs leading-none">
          {team.name}
        </span>
        <ChevronRight className="w-3.5 h-3.5 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
      </div>
    </button>
  );
}
