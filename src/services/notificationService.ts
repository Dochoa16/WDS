/**
 * Live Match Notification Service
 * Manages push notification permissions and alerts users when tracked live matches
 * reach pivotal moments (Goals, Red Cards, Touchdowns, Turnovers, Lead Changes).
 */

import { FootballMatch, MatchEvent } from './soccerService';
import { sounds } from '../lib/sounds';
import { haptics } from '../lib/haptics';

const TRACKED_MATCHES_KEY = 'tracked_football_matches';

export const notificationService = {
  // Check if browser notifications are supported
  isSupported(): boolean {
    return typeof window !== 'undefined' && 'Notification' in window;
  },

  // Get current permission status
  getPermission(): NotificationPermission {
    if (!this.isSupported()) return 'denied';
    return Notification.permission;
  },

  // Request browser notification permission
  async requestPermission(): Promise<NotificationPermission> {
    if (!this.isSupported()) return 'denied';
    try {
      const permission = await Notification.requestPermission();
      return permission;
    } catch {
      return 'denied';
    }
  },

  // Get list of tracked match IDs
  getTrackedMatchIds(): number[] {
    if (typeof window === 'undefined') return [1, 2]; // default to tracking top live games
    try {
      const stored = localStorage.getItem(TRACKED_MATCHES_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore
    }
    return [1, 2]; // By default track the top 2 live marquee games
  },

  // Save tracked match IDs
  setTrackedMatchIds(ids: number[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(TRACKED_MATCHES_KEY, JSON.stringify(ids));
    } catch {
      // ignore
    }
  },

  // Toggle tracking for a specific match
  toggleTrackMatch(matchId: number): boolean {
    const current = this.getTrackedMatchIds();
    const isNowTracked = !current.includes(matchId);
    const updated = isNowTracked
      ? [...current, matchId]
      : current.filter(id => id !== matchId);
    this.setTrackedMatchIds(updated);
    return isNowTracked;
  },

  // Check if live match push notifications are enabled (not muted)
  isEnabled(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      const stored = localStorage.getItem('live_match_notifications_enabled');
      if (stored !== null) {
        return stored === 'true';
      }
    } catch {
      // ignore
    }
    return this.getPermission() === 'granted';
  },

  // Set live match push notification enabled/muted state
  setEnabled(enabled: boolean): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('live_match_notifications_enabled', String(enabled));
      window.dispatchEvent(new CustomEvent('match-notifications-changed', { detail: { enabled } }));
    } catch {
      // ignore
    }
  },

  // Send system push notification
  sendSystemNotification(title: string, options: NotificationOptions): void {
    if (!this.isEnabled() || !this.isSupported() || this.getPermission() !== 'granted') return;

    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(reg => {
          reg.showNotification(title, options);
        }).catch(() => {
          new Notification(title, options);
        });
      } else {
        new Notification(title, options);
      }
    } catch {
      // fallback
    }
  },

  // Trigger pivotal moment alert (both system push + audio + haptics)
  triggerPivotalAlert(match: FootballMatch, event: MatchEvent): void {
    if (!this.isEnabled()) return;

    sounds.playChime?.();
    haptics.celebrate();

    const title = event.type === 'RED_CARD' 
      ? `RED CARD / EJECTION: ${event.team}!`
      : event.type === 'GOAL' || event.type === 'TOUCHDOWN'
      ? `GOAL / TOUCHDOWN: ${event.team}!`
      : `PIVOTAL MOMENT: ${event.team}!`;

    const body = `${event.description}\nScore: ${match.homeTeam.name} ${match.score.fullTime.home ?? 0} - ${match.score.fullTime.away ?? 0} ${match.awayTeam.name} (${event.minute})\nDrink Action: ${event.sipAction}`;

    this.sendSystemNotification(title, {
      body,
      tag: `live-alert-${match.id}-${event.id}`,
      requireInteraction: false,
      data: { matchId: match.id, url: '/' }
    });
  },

  // Detect pivotal changes between previous and updated match states
  detectPivotalEvents(
    prevMatches: FootballMatch[], 
    nextMatches: FootballMatch[], 
    trackedIds: number[]
  ): { match: FootballMatch; event: MatchEvent }[] {
    const alerts: { match: FootballMatch; event: MatchEvent }[] = [];

    if (!prevMatches || prevMatches.length === 0) return alerts;

    nextMatches.forEach(nextMatch => {
      // Only alert on tracked matches
      if (!trackedIds.includes(nextMatch.id)) return;

      const prevMatch = prevMatches.find(m => m.id === nextMatch.id);
      if (!prevMatch) return;

      // 1. Check for a new latestEvent that wasn't previously alerted
      if (nextMatch.latestEvent) {
        const isNewEvent = !prevMatch.latestEvent || prevMatch.latestEvent.id !== nextMatch.latestEvent.id;
        if (isNewEvent) {
          alerts.push({ match: nextMatch, event: nextMatch.latestEvent });
          return;
        }
      }

      // 2. Check for score increases (Goal / Touchdown / Points)
      const prevHomeScore = prevMatch.score.fullTime.home ?? 0;
      const nextHomeScore = nextMatch.score.fullTime.home ?? 0;
      const prevAwayScore = prevMatch.score.fullTime.away ?? 0;
      const nextAwayScore = nextMatch.score.fullTime.away ?? 0;

      if (nextHomeScore > prevHomeScore) {
        alerts.push({
          match: nextMatch,
          event: {
            id: `score-home-${nextMatch.id}-${nextHomeScore}-${Date.now()}`,
            type: 'GOAL',
            team: nextMatch.homeTeam.name,
            minute: nextMatch.minute || 'LIVE',
            description: `${nextMatch.homeTeam.name} scores! Lead is now ${nextHomeScore}-${nextAwayScore}`,
            sipAction: `${nextMatch.homeTeam.name} fans drink 2 sips!`,
            timestamp: Date.now()
          }
        });
      } else if (nextAwayScore > prevAwayScore) {
        alerts.push({
          match: nextMatch,
          event: {
            id: `score-away-${nextMatch.id}-${nextAwayScore}-${Date.now()}`,
            type: 'GOAL',
            team: nextMatch.awayTeam.name,
            minute: nextMatch.minute || 'LIVE',
            description: `${nextMatch.awayTeam.name} scores! Lead is now ${nextHomeScore}-${nextAwayScore}`,
            sipAction: `${nextMatch.awayTeam.name} fans drink 2 sips!`,
            timestamp: Date.now()
          }
        });
      }
    });

    return alerts;
  }
};
