/**
 * Mobile Haptic Vibration Feedback Utility
 * Provides tactical physical feedback using the Web Vibration API for:
 * - Logging sips (+ / -)
 * - Drinking water
 * - Drawing / dealing cards
 * - Pack opening & celebrations
 */

let hapticsEnabled = true;
if (typeof window !== 'undefined') {
  const stored = localStorage.getItem('haptics_enabled');
  if (stored !== null) {
    hapticsEnabled = stored === 'true';
  }
}

function safeVibrate(pattern: VibratePattern): void {
  if (!hapticsEnabled) return;
  if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Intentionally silent fallback on devices or browsers restricting vibration
    }
  }
}

export const haptics = {
  isSupported: (): boolean => {
    return typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator;
  },

  isEnabled: (): boolean => {
    return hapticsEnabled;
  },

  setEnabled: (enabled: boolean): void => {
    hapticsEnabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('haptics_enabled', enabled ? 'true' : 'false');
    }
  },

  // Subtle tap for minor clicks
  light: () => {
    safeVibrate(12);
  },

  // Moderate tap
  medium: () => {
    safeVibrate(24);
  },

  // Strong tap
  heavy: () => {
    safeVibrate(40);
  },

  // Tactical click when logging a sip
  sip: () => {
    safeVibrate([20, 30, 25]);
  },

  // Softer click when decrementing a sip
  sipMinus: () => {
    safeVibrate(15);
  },

  // Flowing double-pulse for hydrating / water break
  water: () => {
    safeVibrate([15, 40, 20, 30, 25]);
  },

  // Distinct card snap / flutter when dealing or selecting a new card
  cardDraw: () => {
    safeVibrate([25, 35, 40]);
  },

  // Multi-pulse for pack opening
  packOpen: () => {
    safeVibrate([30, 50, 40, 50, 60]);
  },

  // Celebratory victory pattern for match recap / confetti
  celebrate: () => {
    safeVibrate([40, 50, 40, 50, 60, 50, 80]);
  }
};
