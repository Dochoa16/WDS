export interface NFLTeam {
  id: string; // e.g. 'KC'
  name: string; // 'Chiefs'
  city: string; // 'Kansas City'
  fullName: string; // 'Kansas City Chiefs'
  abbr: string; // 'KC'
  conference: 'AFC' | 'NFC';
  division: 'East' | 'North' | 'South' | 'West';
  primaryColor: string;
  secondaryColor: string;
  logo: string;
}

export const NFL_TEAMS: NFLTeam[] = [
  // AFC EAST
  {
    id: 'BUF',
    name: 'Bills',
    city: 'Buffalo',
    fullName: 'Buffalo Bills',
    abbr: 'BUF',
    conference: 'AFC',
    division: 'East',
    primaryColor: '#00338D',
    secondaryColor: '#C60C30',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/buf.png'
  },
  {
    id: 'MIA',
    name: 'Dolphins',
    city: 'Miami',
    fullName: 'Miami Dolphins',
    abbr: 'MIA',
    conference: 'AFC',
    division: 'East',
    primaryColor: '#008E97',
    secondaryColor: '#FC4C02',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/mia.png'
  },
  {
    id: 'NE',
    name: 'Patriots',
    city: 'New England',
    fullName: 'New England Patriots',
    abbr: 'NE',
    conference: 'AFC',
    division: 'East',
    primaryColor: '#002244',
    secondaryColor: '#C60C30',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/ne.png'
  },
  {
    id: 'NYJ',
    name: 'Jets',
    city: 'New York',
    fullName: 'New York Jets',
    abbr: 'NYJ',
    conference: 'AFC',
    division: 'East',
    primaryColor: '#125740',
    secondaryColor: '#000000',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/nyj.png'
  },

  // AFC NORTH
  {
    id: 'BAL',
    name: 'Ravens',
    city: 'Baltimore',
    fullName: 'Baltimore Ravens',
    abbr: 'BAL',
    conference: 'AFC',
    division: 'North',
    primaryColor: '#241773',
    secondaryColor: '#9E7C0C',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/bal.png'
  },
  {
    id: 'CIN',
    name: 'Bengals',
    city: 'Cincinnati',
    fullName: 'Cincinnati Bengals',
    abbr: 'CIN',
    conference: 'AFC',
    division: 'North',
    primaryColor: '#FB4F14',
    secondaryColor: '#000000',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/cin.png'
  },
  {
    id: 'CLE',
    name: 'Browns',
    city: 'Cleveland',
    fullName: 'Cleveland Browns',
    abbr: 'CLE',
    conference: 'AFC',
    division: 'North',
    primaryColor: '#311D00',
    secondaryColor: '#FF3C00',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/cle.png'
  },
  {
    id: 'PIT',
    name: 'Steelers',
    city: 'Pittsburgh',
    fullName: 'Pittsburgh Steelers',
    abbr: 'PIT',
    conference: 'AFC',
    division: 'North',
    primaryColor: '#FFB612',
    secondaryColor: '#101820',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/pit.png'
  },

  // AFC SOUTH
  {
    id: 'HOU',
    name: 'Texans',
    city: 'Houston',
    fullName: 'Houston Texans',
    abbr: 'HOU',
    conference: 'AFC',
    division: 'South',
    primaryColor: '#03202F',
    secondaryColor: '#A71930',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/hou.png'
  },
  {
    id: 'IND',
    name: 'Colts',
    city: 'Indianapolis',
    fullName: 'Indianapolis Colts',
    abbr: 'IND',
    conference: 'AFC',
    division: 'South',
    primaryColor: '#002C5F',
    secondaryColor: '#A2AAAD',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/ind.png'
  },
  {
    id: 'JAX',
    name: 'Jaguars',
    city: 'Jacksonville',
    fullName: 'Jacksonville Jaguars',
    abbr: 'JAX',
    conference: 'AFC',
    division: 'South',
    primaryColor: '#006778',
    secondaryColor: '#D7A22A',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/jax.png'
  },
  {
    id: 'TEN',
    name: 'Titans',
    city: 'Tennessee',
    fullName: 'Tennessee Titans',
    abbr: 'TEN',
    conference: 'AFC',
    division: 'South',
    primaryColor: '#0C2340',
    secondaryColor: '#4B92DB',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/ten.png'
  },

  // AFC WEST
  {
    id: 'DEN',
    name: 'Broncos',
    city: 'Denver',
    fullName: 'Denver Broncos',
    abbr: 'DEN',
    conference: 'AFC',
    division: 'West',
    primaryColor: '#FB4F14',
    secondaryColor: '#002244',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/den.png'
  },
  {
    id: 'KC',
    name: 'Chiefs',
    city: 'Kansas City',
    fullName: 'Kansas City Chiefs',
    abbr: 'KC',
    conference: 'AFC',
    division: 'West',
    primaryColor: '#E31837',
    secondaryColor: '#FFB81C',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/kc.png'
  },
  {
    id: 'LV',
    name: 'Raiders',
    city: 'Las Vegas',
    fullName: 'Las Vegas Raiders',
    abbr: 'LV',
    conference: 'AFC',
    division: 'West',
    primaryColor: '#000000',
    secondaryColor: '#A5ACAF',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/lv.png'
  },
  {
    id: 'LAC',
    name: 'Chargers',
    city: 'Los Angeles',
    fullName: 'Los Angeles Chargers',
    abbr: 'LAC',
    conference: 'AFC',
    division: 'West',
    primaryColor: '#0080C6',
    secondaryColor: '#FFC20E',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/lac.png'
  },

  // NFC EAST
  {
    id: 'DAL',
    name: 'Cowboys',
    city: 'Dallas',
    fullName: 'Dallas Cowboys',
    abbr: 'DAL',
    conference: 'NFC',
    division: 'East',
    primaryColor: '#003594',
    secondaryColor: '#041E42',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/dal.png'
  },
  {
    id: 'NYG',
    name: 'Giants',
    city: 'New York',
    fullName: 'New York Giants',
    abbr: 'NYG',
    conference: 'NFC',
    division: 'East',
    primaryColor: '#0B2265',
    secondaryColor: '#A71930',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/nyg.png'
  },
  {
    id: 'PHI',
    name: 'Eagles',
    city: 'Philadelphia',
    fullName: 'Philadelphia Eagles',
    abbr: 'PHI',
    conference: 'NFC',
    division: 'East',
    primaryColor: '#004C54',
    secondaryColor: '#A5ACAF',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/phi.png'
  },
  {
    id: 'WSH',
    name: 'Commanders',
    city: 'Washington',
    fullName: 'Washington Commanders',
    abbr: 'WSH',
    conference: 'NFC',
    division: 'East',
    primaryColor: '#5A1414',
    secondaryColor: '#FFB612',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/wsh.png'
  },

  // NFC NORTH
  {
    id: 'CHI',
    name: 'Bears',
    city: 'Chicago',
    fullName: 'Chicago Bears',
    abbr: 'CHI',
    conference: 'NFC',
    division: 'North',
    primaryColor: '#0B162A',
    secondaryColor: '#C83803',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/chi.png'
  },
  {
    id: 'DET',
    name: 'Lions',
    city: 'Detroit',
    fullName: 'Detroit Lions',
    abbr: 'DET',
    conference: 'NFC',
    division: 'North',
    primaryColor: '#0076B6',
    secondaryColor: '#B0B7BC',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/det.png'
  },
  {
    id: 'GB',
    name: 'Packers',
    city: 'Green Bay',
    fullName: 'Green Bay Packers',
    abbr: 'GB',
    conference: 'NFC',
    division: 'North',
    primaryColor: '#203731',
    secondaryColor: '#FFB612',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/gb.png'
  },
  {
    id: 'MIN',
    name: 'Vikings',
    city: 'Minnesota',
    fullName: 'Minnesota Vikings',
    abbr: 'MIN',
    conference: 'NFC',
    division: 'North',
    primaryColor: '#4F2683',
    secondaryColor: '#FFC62F',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/min.png'
  },

  // NFC SOUTH
  {
    id: 'ATL',
    name: 'Falcons',
    city: 'Atlanta',
    fullName: 'Atlanta Falcons',
    abbr: 'ATL',
    conference: 'NFC',
    division: 'South',
    primaryColor: '#A71930',
    secondaryColor: '#000000',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/atl.png'
  },
  {
    id: 'CAR',
    name: 'Panthers',
    city: 'Carolina',
    fullName: 'Carolina Panthers',
    abbr: 'CAR',
    conference: 'NFC',
    division: 'South',
    primaryColor: '#0085CA',
    secondaryColor: '#101820',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/car.png'
  },
  {
    id: 'NO',
    name: 'Saints',
    city: 'New Orleans',
    fullName: 'New Orleans Saints',
    abbr: 'NO',
    conference: 'NFC',
    division: 'South',
    primaryColor: '#D3BC8D',
    secondaryColor: '#101820',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/no.png'
  },
  {
    id: 'TB',
    name: 'Buccaneers',
    city: 'Tampa Bay',
    fullName: 'Tampa Bay Buccaneers',
    abbr: 'TB',
    conference: 'NFC',
    division: 'South',
    primaryColor: '#D50A0A',
    secondaryColor: '#34302B',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/tb.png'
  },

  // NFC WEST
  {
    id: 'ARI',
    name: 'Cardinals',
    city: 'Arizona',
    fullName: 'Arizona Cardinals',
    abbr: 'ARI',
    conference: 'NFC',
    division: 'West',
    primaryColor: '#97233F',
    secondaryColor: '#000000',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/ari.png'
  },
  {
    id: 'LAR',
    name: 'Rams',
    city: 'Los Angeles',
    fullName: 'Los Angeles Rams',
    abbr: 'LAR',
    conference: 'NFC',
    division: 'West',
    primaryColor: '#003594',
    secondaryColor: '#FFA300',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/lar.png'
  },
  {
    id: 'SF',
    name: '49ers',
    city: 'San Francisco',
    fullName: 'San Francisco 49ers',
    abbr: 'SF',
    conference: 'NFC',
    division: 'West',
    primaryColor: '#AA0000',
    secondaryColor: '#B3995D',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/sf.png'
  },
  {
    id: 'SEA',
    name: 'Seahawks',
    city: 'Seattle',
    fullName: 'Seattle Seahawks',
    abbr: 'SEA',
    conference: 'NFC',
    division: 'West',
    primaryColor: '#002244',
    secondaryColor: '#69BE28',
    logo: 'https://a.espncdn.com/i/teamlogos/nfl/500/sea.png'
  }
];

export function getNFLTeam(idOrAbbr?: string | null): NFLTeam | null {
  if (!idOrAbbr) return null;
  const query = idOrAbbr.trim().toUpperCase();
  return NFL_TEAMS.find(t => t.id === query || t.abbr === query || t.name.toUpperCase() === query) || null;
}
