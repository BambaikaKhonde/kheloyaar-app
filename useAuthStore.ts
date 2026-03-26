import { create } from 'zustand';

interface UserData {
  uid: string;
  phoneNumber?: string;
  username: string;
  avatar: string;
  coins: number;
  rank: number;
  level: number;
  language: string;
  wins: number;
  losses: number;
}

interface AuthState {
  user: UserData | null;
  isLoading: boolean;
  setUser: (user: UserData | null) => void;
  setLoading: (isLoading: boolean) => void;
  updateUser: (updates: Partial<UserData>) => void;
  addCoins: (amount: number) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  updateUser: (updates) => set((state) => ({ 
    user: state.user ? { ...state.user, ...updates } : null 
  })),
  addCoins: (amount) => set((state) => ({
    user: state.user ? { ...state.user, coins: state.user.coins + amount } : null
  })),
}));
