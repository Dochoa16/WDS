import React, { useState } from 'react';
import { DRINKING_CARDS } from '../constants';
import { Flame, BarChart3 } from 'lucide-react';

interface SipDistributionChartProps {
  cardSips: Record<string, number>;
}

interface ChartDataItem {
  id: string;
  shortName: string;
  fullName: string;
  trigger: string;
  pack: string;
  sips: number;
  color: string;
  gradientFrom: string;
  gradientTo: string;
}

const PACK_COLORS: Record<string, { color: string; from: string; to: string }> = {
  rookie: { color: '#10b981', from: '#10b981', to: '#059669' },       // Emerald
  pro: { color: '#3b82f6', from: '#3b82f6', to: '#1d4ed8' },          // Blue
  all_pro: { color: '#f59e0b', from: '#f59e0b', to: '#d97706' },      // Amber
  hall_of_famer: { color: '#f59e0b', from: '#fbbf24', to: '#b45309' } // Gold
};

export function SipDistributionChart({ cardSips }: SipDistributionChartProps) {
  const [hoveredItem, setHoveredItem] = useState<ChartDataItem | null>(null);

  // Map cardSips to chart data
  const chartData: ChartDataItem[] = React.useMemo(() => {
    const items: ChartDataItem[] = [];

    // Collect all card entries with sips > 0
    Object.entries(cardSips).forEach(([cardId, count]) => {
      if (count > 0) {
        // Resolve card metadata
        const cardMeta = DRINKING_CARDS.find(
          c => c.id === cardId || cardId.startsWith(c.id + '_') || cardId.startsWith(c.id)
        );

        const fullName = cardMeta?.title || cardId.replace(/_/g, ' ');
        // Generate a concise 2-3 word short name for the bar label
        let shortName = fullName;
        if (fullName.length > 14) {
          const words = fullName.split(' ');
          shortName = words.slice(0, 2).join(' ');
        }

        const pack = cardMeta?.pack || 'pro';
        const trigger = cardMeta?.trigger ? cardMeta.trigger.replace(/_/g, ' ') : 'Play';
        const palette = PACK_COLORS[pack] || PACK_COLORS.pro;

        items.push({
          id: cardId,
          shortName,
          fullName,
          trigger,
          pack,
          sips: count,
          color: palette.color,
          gradientFrom: palette.from,
          gradientTo: palette.to
        });
      }
    });

    // Sort by sips descending, cap at top 8 for clean display
    return items.sort((a, b) => b.sips - a.sips).slice(0, 8);
  }, [cardSips]);

  const totalSipsLogged = Object.values(cardSips).reduce((acc, curr) => acc + (curr || 0), 0);
  const maxSips = Math.max(...chartData.map(d => d.sips), 1);

  if (chartData.length === 0) {
    return (
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2">
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/50">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Sips Per Card Breakdown</span>
        </div>
        <p className="text-xs text-white/40 py-2">
          No card sips recorded yet this session. Draw cards &amp; tap &ldquo;+&rdquo; during live plays to see your distribution!
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3 relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-white/80">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Sips Logged By Card</span>
        </div>
        <span className="text-[11px] font-black text-amber-400 flex items-center gap-1">
          <Flame className="w-3 h-3" />
          {totalSipsLogged} total {totalSipsLogged === 1 ? 'sip' : 'sips'}
        </span>
      </div>

      {/* Active Hover Tooltip Callout */}
      {hoveredItem ? (
        <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between text-xs animate-fadeIn">
          <div className="truncate pr-2">
            <span className="text-white font-bold">{hoveredItem.fullName}</span>
            <span className="text-[10px] text-white/50 ml-1.5 uppercase font-semibold">({hoveredItem.trigger})</span>
          </div>
          <span className="font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[11px] shrink-0">
            {hoveredItem.sips} {hoveredItem.sips === 1 ? 'Sip' : 'Sips'}
          </span>
        </div>
      ) : (
        <p className="text-[10px] text-white/40 italic">
          Hover or tap any bar below for trigger &amp; card details
        </p>
      )}

      {/* Pure SVG / CSS Bar Chart */}
      <div className="pt-2 pb-1">
        <div className="flex items-end justify-between gap-2 h-36 px-1">
          {chartData.map((item) => {
            const heightPercent = Math.max(12, Math.round((item.sips / maxSips) * 100));
            const isHovered = hoveredItem?.id === item.id;

            return (
              <div
                key={item.id}
                className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => setHoveredItem(hoveredItem?.id === item.id ? null : item)}
              >
                {/* Number of sips above bar */}
                <span className={`text-[10px] font-black tabular-nums transition-transform mb-1 ${
                  isHovered ? 'text-white scale-110' : 'text-white/60'
                }`}>
                  {item.sips}
                </span>

                {/* Animated Bar */}
                <div className="w-full max-w-[36px] bg-white/5 rounded-t-lg overflow-hidden flex items-end h-full">
                  <div
                    className="w-full rounded-t-lg transition-all duration-500 ease-out shadow-sm"
                    style={{
                      height: `${heightPercent}%`,
                      background: `linear-gradient(to top, ${item.gradientTo}, ${item.gradientFrom})`,
                      boxShadow: isHovered ? `0 0 12px ${item.color}80` : undefined,
                      transform: isHovered ? 'scaleY(1.02)' : 'scaleY(1)'
                    }}
                  />
                </div>

                {/* Truncated label below bar */}
                <span 
                  className={`text-[9px] font-bold truncate max-w-[50px] mt-1.5 transition-colors ${
                    isHovered ? 'text-white' : 'text-white/50'
                  }`}
                  title={item.fullName}
                >
                  {item.shortName}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
