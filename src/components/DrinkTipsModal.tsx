import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, Beer, Wine, Sparkles, X, Droplets } from 'lucide-react';
import { sounds } from '../lib/sounds';

interface DrinkTipsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DrinkTipsModal({ isOpen, onClose }: DrinkTipsModalProps) {
  if (!isOpen) return null;

  const handleClose = () => {
    sounds.playPop?.();
    onClose();
  };

  const drinkGuides = [
    {
      id: 'beer',
      name: 'Beer',
      conversion: '1 Beer = 12 Sips',
      recommendedPack: 'Any of the 3 packs',
      rule: 'Use any of the 3 packs depending on how much you want to drink.',
      icon: <Beer className="w-4 h-4 text-amber-400" />,
      borderAccent: 'border-l-amber-400',
      iconBg: 'bg-amber-500/15 border-amber-500/30',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
      conversionTag: 'text-amber-300/90 bg-amber-500/10 border-amber-500/20',
      glowHover: 'hover:border-amber-500/30'
    },
    {
      id: 'cocktails',
      name: 'Cocktails',
      conversion: '1 Cocktail = 10 Sips',
      recommendedPack: 'Preseason Drive or Primetime Red Zone',
      rule: 'Use ‘Preseason Drive’ or ‘Primetime Red Zone’.',
      icon: <Sparkles className="w-4 h-4 text-sky-400" />,
      borderAccent: 'border-l-sky-400',
      iconBg: 'bg-sky-500/15 border-sky-500/30',
      badge: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
      conversionTag: 'text-sky-300/90 bg-sky-500/10 border-sky-500/20',
      glowHover: 'hover:border-sky-500/30'
    },
    {
      id: 'wine',
      name: 'Wine',
      conversion: '1 Wine Glass = 8 Sips',
      recommendedPack: 'Preseason Drive',
      rule: 'Use ‘Preseason Drive’.',
      icon: <Wine className="w-4 h-4 text-rose-400" />,
      borderAccent: 'border-l-rose-400',
      iconBg: 'bg-rose-500/15 border-rose-500/30',
      badge: 'bg-rose-500/10 text-rose-300 border-rose-500/25',
      conversionTag: 'text-rose-300/90 bg-rose-500/10 border-rose-500/20',
      glowHover: 'hover:border-rose-500/30'
    }
  ];

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[500] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 320 }}
          className="relative z-10 w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xl text-left overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Subtle Ambient Top Glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-32 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

          {/* Header */}
          <div className="relative flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                <Lightbulb className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  Drink Pacing Tips
                </h2>
                <p className="text-xs text-zinc-400">
                  Recommended pack intensity based on what you are drinking
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              title="Close"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Uniform List of Guides with Sleek Color Accents */}
          <div className="space-y-2.5 relative">
            {drinkGuides.map((guide) => (
              <div
                key={guide.id}
                className={`p-3.5 rounded-2xl bg-zinc-900/60 border border-white/10 border-l-[3px] ${guide.borderAccent} ${guide.glowHover} transition-all duration-200 space-y-2`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-lg ${guide.iconBg} border flex items-center justify-center shrink-0`}>
                      {guide.icon}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-white">
                        {guide.name}
                      </span>
                      <span className={`text-[11px] font-mono px-2 py-0.5 rounded-md border font-medium ${guide.conversionTag}`}>
                        {guide.conversion}
                      </span>
                    </div>
                  </div>

                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border ${guide.badge}`}>
                    {guide.recommendedPack}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed pl-9">
                  {guide.rule}
                </p>
              </div>
            ))}
          </div>

          {/* Clean Water & Non-Alcoholic Reminder */}
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 flex items-center gap-2.5 text-xs text-emerald-200/90">
            <Droplets className="w-4 h-4 text-emerald-400 shrink-0" />
            <p className="leading-snug">
              <strong className="text-emerald-300 font-semibold">Hydration note:</strong> Drink water between quarters. Non-alcoholic beers and mocktails work with all cards.
            </p>
          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={handleClose}
            className="w-full h-11 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 active:scale-[0.99] cursor-pointer"
          >
            Got It
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
