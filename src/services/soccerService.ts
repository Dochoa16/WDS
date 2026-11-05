export interface FootballTeamInfo {
  name: string;
  city?: string;
  abbr?: string;
  record?: string;
  color?: string;
  crest?: string;
}

export interface MatchEvent {
  id?: string;
  type: 'GOAL' | 'TOUCHDOWN' | 'RED_CARD' | 'YELLOW_CARD' | 'PENALTY' | 'INTERCEPTION' | 'SACK' | string;
  minute: string;
  team: string;
  player?: string;
  description: string;
  sipAction?: string;
  timestamp?: number;
}

export interface FootballMatch {
  id: number;
  homeTeam: FootballTeamInfo;
  awayTeam: FootballTeamInfo;
  score: {
    fullTime: { home: number | null; away: number | null };
  };
  status: 'IN_PLAY' | 'FINISHED' | 'SCHEDULED' | string;
  minute?: string;
  startTime?: string;
  channel?: string;
  stadium?: string;
  situation?: string;
  spread?: string;
  quarter?: string;
  latestEvent?: MatchEvent;
}

export type SoccerMatch = FootballMatch;

export const DEFAULT_FOOTBALL_MATCHES: FootballMatch[] = [
  // Live in-play games
  { 
    id: 1, 
    homeTeam: { name: 'Chiefs', city: 'Kansas City', abbr: 'KC', record: '10-1', color: '#e31837' }, 
    awayTeam: { name: '49ers', city: 'San Francisco', abbr: 'SF', record: '8-3', color: '#aa0000' }, 
    score: { fullTime: { home: 27, away: 24 } }, 
    status: 'IN_PLAY', 
    minute: 'Q4 1:45',
    quarter: '4th Quarter',
    channel: 'NBC',
    stadium: 'Arrowhead Stadium',
    situation: 'Chiefs Ball • 1st & Goal at SF 6',
    spread: 'KC -3.0 • O/U 48.5'
  },
  { 
    id: 2, 
    homeTeam: { name: 'Eagles', city: 'Philadelphia', abbr: 'PHI', record: '9-2', color: '#004c54' }, 
    awayTeam: { name: 'Cowboys', city: 'Dallas', abbr: 'DAL', record: '7-4', color: '#003594' }, 
    score: { fullTime: { home: 31, away: 28 } }, 
    status: 'IN_PLAY', 
    minute: 'Q3 6:22',
    quarter: '3rd Quarter',
    channel: 'FOX',
    stadium: 'Lincoln Financial Field',
    situation: 'Cowboys Ball • 3rd & 4 at PHI 32',
    spread: 'PHI -2.5 • O/U 51.0'
  },
  { 
    id: 3, 
    homeTeam: { name: 'Bills', city: 'Buffalo', abbr: 'BUF', record: '9-2', color: '#00338d' }, 
    awayTeam: { name: 'Ravens', city: 'Baltimore', abbr: 'BAL', record: '8-3', color: '#241773' }, 
    score: { fullTime: { home: 24, away: 21 } }, 
    status: 'IN_PLAY', 
    minute: 'Q2 0:34',
    quarter: '2nd Quarter (2-Min Drill)',
    channel: 'CBS',
    stadium: 'Highmark Stadium',
    situation: 'Bills in Hurry-Up • 2nd & 2 at BAL 19',
    spread: 'BUF -1.5 • O/U 49.5'
  },
  { 
    id: 4, 
    homeTeam: { name: 'Texans', city: 'Houston', abbr: 'HOU', record: '7-4', color: '#03202f' }, 
    awayTeam: { name: 'Bengals', city: 'Cincinnati', abbr: 'CIN', record: '6-5', color: '#fb4f14' }, 
    score: { fullTime: { home: 23, away: 21 } }, 
    status: 'IN_PLAY', 
    minute: 'Q4 3:19',
    quarter: '4th Quarter',
    channel: 'ESPN',
    stadium: 'NRG Stadium',
    situation: 'Bengals Driving • 2nd & 8 at HOU 38',
    spread: 'HOU -3.5 • O/U 46.5'
  },

  // Upcoming games
  { 
    id: 5, 
    homeTeam: { name: 'Lions', city: 'Detroit', abbr: 'DET', record: '10-1', color: '#0076b6' }, 
    awayTeam: { name: 'Packers', city: 'Green Bay', abbr: 'GB', record: '8-3', color: '#203731' }, 
    score: { fullTime: { home: null, away: null } }, 
    status: 'SCHEDULED', 
    minute: 'Tonight 8:15 PM',
    startTime: 'Tonight • 8:15 PM ET',
    channel: 'Prime Video',
    stadium: 'Ford Field',
    situation: 'Thursday Night Football Showcase',
    spread: 'DET -3.5 • O/U 52.5'
  },
  { 
    id: 6, 
    homeTeam: { name: 'Dolphins', city: 'Miami', abbr: 'MIA', record: '5-6', color: '#008e97' }, 
    awayTeam: { name: 'Jets', city: 'New York', abbr: 'NYJ', record: '4-7', color: '#125740' }, 
    score: { fullTime: { home: null, away: null } }, 
    status: 'SCHEDULED', 
    minute: 'Sun 1:00 PM',
    startTime: 'Sunday • 1:00 PM ET',
    channel: 'CBS',
    stadium: 'Hard Rock Stadium',
    situation: 'AFC East Division Rivalry',
    spread: 'MIA -2.5 • O/U 43.0'
  },
  { 
    id: 7, 
    homeTeam: { name: 'Seahawks', city: 'Seattle', abbr: 'SEA', record: '6-5', color: '#002244' }, 
    awayTeam: { name: 'Rams', city: 'Los Angeles', abbr: 'LAR', record: '6-5', color: '#003594' }, 
    score: { fullTime: { home: null, away: null } }, 
    status: 'SCHEDULED', 
    minute: 'Sun 4:05 PM',
    startTime: 'Sunday • 4:05 PM ET',
    channel: 'FOX',
    stadium: 'Lumen Field',
    situation: 'NFC West Playoff Race',
    spread: 'PICK • O/U 45.0'
  },
  { 
    id: 8, 
    homeTeam: { name: 'Steelers', city: 'Pittsburgh', abbr: 'PIT', record: '8-3', color: '#ffb612' }, 
    awayTeam: { name: 'Browns', city: 'Cleveland', abbr: 'CLE', record: '3-8', color: '#311d00' }, 
    score: { fullTime: { home: null, away: null } }, 
    status: 'SCHEDULED', 
    minute: 'Mon 8:15 PM',
    startTime: 'Monday • 8:15 PM ET',
    channel: 'ESPN / ABC',
    stadium: 'Acrisure Stadium',
    situation: 'Monday Night Football',
    spread: 'PIT -4.0 • O/U 38.5'
  },

  // Final Finished Games
  { 
    id: 9, 
    homeTeam: { name: 'Vikings', city: 'Minnesota', abbr: 'MIN', record: '9-2', color: '#4f2683' }, 
    awayTeam: { name: 'Bears', city: 'Chicago', abbr: 'CHI', record: '4-7', color: '#0b162a' }, 
    score: { fullTime: { home: 30, away: 27 } }, 
    status: 'FINISHED', 
    minute: 'FINAL (OT)',
    quarter: 'Overtime Walkoff FG',
    channel: 'FOX',
    stadium: 'U.S. Bank Stadium',
    situation: 'Vikings win on 44-yard field goal in OT',
    spread: 'Final • Covered MIN'
  },
  { 
    id: 10, 
    homeTeam: { name: 'Buccaneers', city: 'Tampa Bay', abbr: 'TB', record: '6-6', color: '#d3bc8d' }, 
    awayTeam: { name: 'Falcons', city: 'Atlanta', abbr: 'ATL', record: '6-6', color: '#a71930' }, 
    score: { fullTime: { home: 28, away: 17 } }, 
    status: 'FINISHED', 
    minute: 'FINAL',
    quarter: 'Final Score',
    channel: 'CBS',
    stadium: 'Raymond James Stadium',
    situation: 'Buccaneers seal division lead with late TD',
    spread: 'Final • Covered TB'
  }
];

export async function fetchLiveMatches(): Promise<FootballMatch[]> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const response = await fetch('/api/football/live', {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    }).catch(() => null);

    clearTimeout(timeoutId);

    if (!response || !response.ok) {
      return DEFAULT_FOOTBALL_MATCHES;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return DEFAULT_FOOTBALL_MATCHES;
    }

    const text = await response.text();
    if (!text || text.trim().startsWith('<')) {
      return DEFAULT_FOOTBALL_MATCHES;
    }

    const data = JSON.parse(text);
    if (Array.isArray(data?.matches) && data.matches.length > 0) {
      return data.matches;
    }
    return DEFAULT_FOOTBALL_MATCHES;
  } catch {
    // Graceful fallback to default football matches without logging to console.error
    return DEFAULT_FOOTBALL_MATCHES;
  }
}
