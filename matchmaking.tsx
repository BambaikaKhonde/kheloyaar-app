import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Fonts, Gradients } from '../constants/theme';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/useAuthStore';
import { useGameStore } from '../store/useGameStore';
import { startMatchmaking, cancelMatchmaking } from '../lib/matchmaking';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing, interpolate } from 'react-native-reanimated';

export default function MatchmakingScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { gameType, status, opponent } = useGameStore();
  
  const [seconds, setSeconds] = useState(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    // Start radar animation
    pulse.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1, false
    );

    // Boot real-time matchmaking logic
    startMatchmaking(gameType || 'chess');

    const interval = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Watch for match found -> redirect to game
    if (status === 'playing' && opponent) {
      setTimeout(() => {
        router.replace(`/${gameType}`);
      }, 1500); // Small delay to show "Match Found!"
    }
  }, [status, opponent]);

  const handleCancel = () => {
    cancelMatchmaking();
    router.replace('/(tabs)/home');
  };

  const radarStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pulse.value, [0, 1], [0.8, 2.5]) }],
    opacity: interpolate(pulse.value, [0, 0.8, 1], [0.8, 0, 0])
  }));

  const gameLabel = gameType === 'chess' ? '♟️ Chess' : '🎲 Ludo';

  return (
    <LinearGradient colors={Gradients.bg} style={styles.container}>
      <View style={styles.radarContainer}>
        {status === 'matching' && <Animated.View style={[styles.radarRing, radarStyle]} />}
        
        {status === 'matching' ? (
          <Avatar emoji={user?.avatar || '👤'} size={90} />
        ) : (
          <View style={styles.vsContainer}>
            <Avatar emoji={user?.avatar || '👤'} size={80} />
            <Text style={styles.vsText}>VS</Text>
            <Avatar emoji={opponent?.avatar || '🤖'} size={80} />
          </View>
        )}
      </View>

      <View style={styles.info}>
        {status === 'matching' ? (
          <>
            <Text style={styles.title}>Finding Player...</Text>
            <Text style={styles.sub}>Searching for {gameLabel} match</Text>
            <Text style={styles.timer}>00:{seconds.toString().padStart(2, '0')}</Text>
          </>
        ) : (
          <>
            <Text style={[styles.title, { color: Colors.green }]}>Match Found! 🎉</Text>
            <Text style={styles.sub}>Playing against {opponent?.username}</Text>
          </>
        )}
      </View>

      <View style={styles.footer}>
        {status === 'matching' && (
          <Button title="Cancel Search" variant="secondary" onPress={handleCancel} />
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  radarContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  radarRing: {
    position: 'absolute',
    width: 200, height: 200, borderRadius: 100,
    borderWidth: 2, borderColor: Colors.saffron,
    backgroundColor: 'rgba(255, 140, 0, 0.1)'
  },
  vsContainer: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  vsText: { color: Colors.white, fontFamily: Fonts.extraBold, fontSize: 24, fontStyle: 'italic' },
  info: { alignItems: 'center', paddingVertical: 40 },
  title: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 28, marginBottom: 8 },
  sub: { color: Colors.muted, fontFamily: Fonts.medium, fontSize: 16, marginBottom: 16 },
  timer: { color: Colors.saffron, fontFamily: Fonts.bold, fontSize: 36, fontVariant: ['tabular-nums'] },
  footer: { paddingBottom: 40 },
});
