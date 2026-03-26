import { ref, onValue, set, push, serverTimestamp, update, get } from 'firebase/database';
import { rtdb } from './firebase';
import { useGameStore } from '../store/useGameStore';

export const subscribeToGame = (gameId: string, onMoveReceived: (move: string) => void) => {
  const movesRef = ref(rtdb, `games/${gameId}/moves`);
  let isInitialLoad = true;
  
  const unsubscribe = onValue(movesRef, (snapshot) => {
    if (!snapshot.exists()) return;
    
    const movesList = snapshot.val();
    const moveIds = Object.keys(movesList);
    
    // Simplistic: grab the most recent move
    // In a real app you'd iterate through them to sync the full state
    const latestMoveId = moveIds[moveIds.length - 1];
    const latestMove = movesList[latestMoveId].notation;
    
    // Ignore updates that we just sent ourselves via local state changes
    // (A more robust way checks senderId, but this works for MVP sync)
    // For now we just pass it to the component.
    
    if (!isInitialLoad) {
       onMoveReceived(latestMove);
    }
    isInitialLoad = false;
  });

  return unsubscribe;
};

export const sendMove = (gameId: string, notation: string, senderId: string) => {
  const isBotGame = gameId.startsWith('bot-game');
  if (isBotGame) return; // Ignore DB for bot games

  const movesRef = ref(rtdb, `games/${gameId}/moves`);
  push(movesRef, {
    notation,
    senderId,
    timestamp: serverTimestamp()
  });
};

export const recordMatchResult = async (gameId: string, winnerUid: string) => {
  const isBotGame = gameId.startsWith('bot-game');
  useGameStore.getState().setGameOver();
  
  if (!isBotGame && gameId) {
    update(ref(rtdb, `games/${gameId}`), { status: 'finished', winner: winnerUid });
  }
};
