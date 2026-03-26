import { create } from 'zustand';

interface ChatState {
  isActive: boolean;
  isMuted: boolean;
  isSpeakerOn: boolean;
  channelName: string | null;
  
  joinChat: (channel: string) => void;
  leaveChat: () => void;
  toggleMute: () => void;
  toggleSpeaker: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  isActive: false,
  isMuted: true,
  isSpeakerOn: true,
  channelName: null,

  joinChat: (channel) => set({ isActive: true, channelName: channel, isMuted: true }),
  leaveChat: () => set({ isActive: false, channelName: null }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  toggleSpeaker: () => set((state) => ({ isSpeakerOn: !state.isSpeakerOn })),
}));
