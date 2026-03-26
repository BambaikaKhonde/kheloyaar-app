import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Chess } from 'chess.js';
import { Colors, Fonts, Gradients, Radius } from '../constants/theme';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { ChessBoard } from '../components/chess/ChessBoard';
import { getBotMove } from '../components/chess/ChessAI';
import { VoiceOverlay } from '../components/VoiceOverlay';
import { useAuthStore } from '../store/useAuthStore';
import { useGameStore } from '../store/useGameStore';
import { useChatStore } from '../store/useChatStore';
import { subscribeToGame, sendMove, recordMatchResult } from '../lib/gameSession';
import { LinearGradient } from 'expo-linear-gradient';

export default function ChessScreen() {
  const router = useRouter();
  const { user, addCoins } = useAuthStore();
  const { gameId, gameMode, opponent, playerColor, status, quitGame } = useGameStore();
  const { joinChat, isActive } = useChatStore();
  
  const [chess] = useState(new Chess());
  const [fen, setFen] = useState(chess.fen());
  const [gameStatus, setGameStatus] = useState<'active'|'checkmate'|'stalemate'|'draw'>('active');

  const isBotGame = gameMode?.startsWith('bot-');

  // Multi-player Realtime DB Sync
  useEffect(() => {
    if (!gameId || isBotGame) return;

    const unsubscribe = subscribeToGame(gameId, (moveNotation) => {
      try {
        chess.move(moveNotation);
        setFen(chess.fen());
        checkGameOver();
      } catch (e) {
        console.log("Invalid incoming move sync", moveNotation);
      }
    });
    
    return () => unsubscribe();
  }, [gameId, isBotGame]);

  // Bot Logic
  useEffect(() => {
    if (isBotGame && gameStatus === 'active') {
      const isBotTurn = chess.turn() !== playerColor;
      if (isBotTurn) {
        const difficulty = gameMode.split('-')[1] as 'easy'|'medium'|'hard';
        setTimeout(() => {
          const move = getBotMove(fen, difficulty);
          if (move) {
            chess.move(move);
            setFen(chess.fen());
            checkGameOver();
          }
        }, 800); // Artificial bot thinking delay
      }
    }
  }, [fen, isBotGame, gameStatus]);

  const onPlayerMoveLocal = (moveNotation: string) => {
    // ChessBoard component already validated the move, but we need to update our internal engine
    try {
      chess.move(moveNotation);
      setFen(chess.fen());
      checkGameOver();
    } catch (e) { }
  };

  const checkGameOver = () => {
    if (chess.isCheckmate()) {
      setGameStatus('checkmate');
      handleGameEnd(chess.turn() === 'w' ? 'b' : 'w');
    } else if (chess.isDraw() || chess.isStalemate() || chess.isThreefoldRepetition()) {
      setGameStatus('draw');
      handleGameEnd('draw');
    }
  };

  const handleGameEnd = (winnerColor: 'w'|'b'|'draw') => {
    let resultMsg = "Game Over!";
    if (winnerColor === 'draw') {
      resultMsg = "It's a Draw! 🤝 (+50 🪙)";
      addCoins(50);
    } else if (winnerColor === playerColor) {
      resultMsg = "You Won! 🏆 (+150 🪙)";
      addCoins(150);
      if (gameId && !isBotGame) recordMatchResult(gameId, user!.uid);
    } else {
      resultMsg = "You Lost 😔 (+20 🪙)";
      addCoins(20);
    }

    Alert.alert("Match Ended", resultMsg, [
      { text: "Back to Home", onPress: handleQuit }
    ]);
  };

  const handleQuit = () => {
    quitGame();
    useChatStore.getState().leaveChat();
    router.replace('/(tabs)/home');
  };

  const handleDrawOffer = () => {
    Alert.alert("Offer Draw", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Offer", onPress: () => {
        if (isBotGame) {
          Alert.alert("Bot", "The bot declines your draw offer.");
        } else {
          // Send draw offer over RTDB (stubbed for MVP)
          Alert.alert("Sent", "Draw offer sent to opponent.");
        }
      }}
    ]);
  };

  const handleVoice = () => {
    if (isActive) {
      useChatStore.getState().leaveChat();
    } else {
      joinChat(gameId || 'test-channel');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar - Opponent */}
      <View style={styles.playerBar}>
        <Avatar emoji={opponent?.avatar || '👤'} size={48} />
        <View style={styles.playerInfo}>
          <Text style={styles.playerName}>{opponent?.username}</Text>
          <Text style={styles.playerSub}>Rating: 1200</Text>
        </View>
        <Text style={styles.turnIndicator}>{chess.turn() !== playerColor ? 'Thinking...' : ''}</Text>
      </View>

      {/* Board Area */}
      <View style={styles.boardArea}>
        <ChessBoard 
          fen={fen} 
          onMove={onPlayerMoveLocal} 
          gameStatus={gameStatus}
        />
      </View>

      {/* Bottom Bar - User */}
      <View style={styles.playerBar}>
        <Avatar emoji={user?.avatar || '👤'} size={48} />
        <View style={styles.playerInfo}>
          <Text style={styles.playerName}>{user?.username} (You)</Text>
          <Text style={styles.playerSub}>Rating: 1200</Text>
        </View>
        <Text style={styles.turnIndicator}>{chess.turn() === playerColor ? 'Your Turn' : ''}</Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <Button title="Offer Draw" variant="secondary" size="sm" onPress={handleDrawOffer} style={{flex:1}} />
        {!isBotGame && (
          <Button 
            title={isActive ? "End Voice" : "Voice Chat 🎤"} 
            variant="primary" size="sm" 
            onPress={handleVoice} style={{flex:1}} 
          />
        )}
        <Button title="Resign" variant="danger" size="sm" onPress={() => handleGameEnd(playerColor === 'w' ? 'b' : 'w')} style={{flex:1}} />
      </View>

      <VoiceOverlay />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg, paddingTop: 40 },
  playerBar: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: Colors.bg2, borderTopWidth: 1, borderBottomWidth: 1, borderColor: Colors.border },
  playerInfo: { marginLeft: 16, flex: 1 },
  playerName: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 16 },
  playerSub: { color: Colors.muted, fontFamily: Fonts.medium, fontSize: 13 },
  turnIndicator: { color: Colors.saffron, fontFamily: Fonts.bold, fontSize: 14 },
  
  boardArea: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.bg },
  
  controls: { flexDirection: 'row', gap: 12, padding: 20, paddingBottom: 40, backgroundColor: Colors.bg2 },
});
