import { ref, push, set, onValue, get, child, update, remove, onDisconnect } from 'firebase/database';
import { rtdb } from './firebase';
import { useAuthStore } from '../store/useAuthStore';
import { useGameStore } from '../store/useGameStore';

export const startMatchmaking = (gameType: string) => {
  const user = useAuthStore.getState().user;
  if (!user) return;

  const queueRef = ref(rtdb, `queue/${gameType}`);
  useGameStore.setState({ status: 'matching' });

  // 1. Try to find waiting player
  get(queueRef).then((snapshot) => {
    if (snapshot.exists()) {
      const queue = snapshot.val();
      const waitingPlayerId = Object.keys(queue)[0];
      const waitingPlayer = queue[waitingPlayerId];
      
      // Found someone. I join them.
      const gameId = waitingPlayer.gameId;
      
      // Remove from queue
      remove(child(queueRef, waitingPlayerId));
      
      // Join the game
      joinGame(gameId, waitingPlayer);
    } else {
      // 2. No one waiting. Create a new game and wait in queue.
      hostGame(gameType, user);
    }
  });
};

const hostGame = (gameType: string, user: any) => {
  const newGameRef = push(ref(rtdb, `games`));
  const gameId = newGameRef.key;
  
  // Create game doc
  set(newGameRef, {
    type: gameType,
    status: 'waiting',
    players: {
      player1: { uid: user.uid, username: user.username, avatar: user.avatar, color: 'w' }
    },
    createdAt: Date.now()
  });

  // Add to queue
  const queueEntryRef = push(ref(rtdb, `queue/${gameType}`));
  set(queueEntryRef, {
    uid: user.uid,
    username: user.username,
    avatar: user.avatar,
    gameId: gameId
  });

  // Remove from queue on disconnect
  onDisconnect(queueEntryRef).remove();

  // Listen for player 2 to join
  const gameRef = ref(rtdb, `games/${gameId}`);
  const unsubscribe = onValue(gameRef, (snapshot) => {
    const game = snapshot.val();
    if (game && game.status === 'playing' && game.players.player2) {
      useGameStore.getState().setMatchFound(
        gameId!, 
        game.players.player2, 
        true, // isHost = true
        'w'
      );
      unsubscribe();
    }
  });

  // Simulate timeout fallback to bot for MVP
  setTimeout(() => {
    const state = useGameStore.getState();
    if (state.status === 'matching') {
      unsubscribe();
      remove(queueEntryRef);
      remove(newGameRef);
      
      // Fallback to bot
      useGameStore.getState().setMatchFound(
        'bot-game-' + Date.now(),
        { uid: 'bot_m', username: 'Bot (Medium)', avatar: '🤖', isBot: true },
        true,
        'w'
      );
    }
  }, 10000); // 10s timeout
};

const joinGame = (gameId: string, hostPlayer: any) => {
  const user = useAuthStore.getState().user;
  const gameRef = ref(rtdb, `games/${gameId}`);
  
  update(gameRef, {
    status: 'playing',
    'players/player2': { uid: user?.uid, username: user?.username, avatar: user?.avatar, color: 'b' }
  });

  useGameStore.getState().setMatchFound(
    gameId,
    hostPlayer,
    false, // isHost = false
    'b'
  );
};

export const cancelMatchmaking = () => {
  useGameStore.setState({ status: 'idle' });
  // In a full app, we would cleanup the queue / host entry here
};
