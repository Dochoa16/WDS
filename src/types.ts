import { Timestamp } from 'firebase/firestore';

export type MatchStatus = 'waiting' | 'live' | 'finished';

export type GameEventType = 
  | 'touchdown' 
  | 'field_goal' 
  | 'interception' 
  | 'sack' 
  | 'fumble' 
  | 'penalty' 
  | 'safety' 
  | 'turnover_on_downs'
  | 'goal' 
  | 'yellow_card' 
  | 'red_card' 
  | 'foul' 
  | 'var' 
  | 'corner' 
  | 'offside';

export interface GameEvent {
  id: string;
  type: GameEventType;
  message: string;
  timestamp: Timestamp; // Firestore timestamp
  team?: string;
  player?: string;
}

export type PackType = 'rookie' | 'pro' | 'hall_of_famer';
export type CardRarity = 'common' | 'rare';

export interface DrinkingCard {
  id: string;
  title: string;
  description: string;
  trigger: GameEventType | 'any' | string;
  action: string;
  pack: PackType;
  chugDuration?: number;
  rarity?: CardRarity;
}

export interface Player {
  uid: string;
  displayName: string;
  avatarUrl?: string;
  drinkPoints: number;
  currentCard: DrinkingCard | null;
  isReady: boolean;
  pendingDrawnCards: DrinkingCard[] | null;
  cardSips?: Record<string, number>;
}

export interface AppUser {
  uid: string;
  displayName: string | null;
  photoURL?: string | null;
  email?: string | null;
  isGuest?: boolean;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  avatarUrl?: string;
  favoriteTeam?: string | null;
  updatedAt?: Timestamp;
}

export interface ChatMessage {
  id: string;
  uid: string;
  displayName: string;
  text: string;
  timestamp: Timestamp;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  adminId: string;
  createdAt: Timestamp;
}
