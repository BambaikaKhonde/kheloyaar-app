import { create } from 'zustand';

export type GameMode = 'multiplayer' | 'bot-easy' | 'bot-medium' | 'bot-hard' | null;
export type GameType = 'chess' | 'ludo' | null;

interface Opponent {
  uid: string;
  username: string;
  avatar: string;
  isBot?: boolean;
}

interface GameState {
  gameId: string | null;
  gameType: GameType;
  gameMode: GameMode;
  opponent: Opponent | null;
  isHost: boolean;
  playerColor: 'w' | 'b' | null;
  status: 'idle' | 'matching' | 'playing' | 'gameOver';
  
  setGameConfig: (type: GameType, mode: GameMode) => void;
  setMatchFound: (gameId: string, opponent: Opponent, isHost: boolean, color: 'w'|'b') => void;
  setGameOver: () => void;
  quitGame: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  gameId: null,
  gameType: null,
  gameMode: null,
  opponent: null,
  isHost: false,
  playerColor: null,
  status: 'idle',

  setGameConfig: (gameType, gameMode) => set({ gameType, gameMode, status: 'idle' }),
  
  setMatchFound: (gameId, opponent, isHost, color) => set({ 
    gameId, opponent, isHost, playerColor: color, status: 'playing' 
  }),
  
  setGameOver: () => set({ status: 'gameOver' }),
  
  quitGame: () => set({ 
    gameId: null, gameType: null, gameMode: null, opponent: null, 
    isHost: false, playerColor: null, status: 'idle' 
  }),
}));
