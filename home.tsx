import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Modal, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Fonts, Radius, Shadow } from '../../constants/theme';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { useGameStore, GameType, GameMode } from '../../store/useGameStore';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { setGameConfig } = useGameStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedGame, setSelectedGame] = useState<GameType>(null);

  const openGameSelect = (game: GameType) => {
    setSelectedGame(game);
    setModalVisible(true);
  };

  const handleModeSelect = (mode: GameMode) => {
    setModalVisible(false);
    setGameConfig(selectedGame, mode);
    
    if (mode === 'multiplayer') {
      router.push('/matchmaking');
    } else {
      router.push(`/${selectedGame}`);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Avatar emoji={user?.avatar || '👤'} size={48} isOnline />
            <View style={styles.headerInfo}>
              <Text style={styles.greeting}>Hey, {user?.username}!</Text>
              <Text style={styles.rank}>Level {user?.level} • Rank #{user?.rank}</Text>
            </View>
            <View style={styles.coinBadge}>
              <Text style={styles.coinBadgeText}>🪙 {user?.coins.toLocaleString()}</Text>
            </View>
          </View>
        </View>

        {/* Banner */}
        <LinearGradient colors={['#FF8C00', '#FF5500']} style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>Pro Chess Match</Text>
            <Text style={styles.bannerSub}>Win up to 500🪙 instantly!</Text>
          </View>
          <Text style={{fontSize: 48}}>🏆</Text>
        </LinearGradient>

        {/* Games Section */}
        <Text style={styles.sectionTitle}>Quick Play</Text>
        
        <TouchableOpacity activeOpacity={0.8} onPress={() => openGameSelect('chess')} style={styles.gameCard}>
          <LinearGradient colors={['#1a1040', '#2a1560']} style={styles.gameCardGradient}>
            <Text style={styles.gameIcon}>♟️</Text>
            <View>
              <Text style={styles.gameTitle}>Chess</Text>
              <Text style={styles.gameDesc}>Strategy & Skill</Text>
            </View>
            <View style={styles.playBtn}><Text style={styles.playBtnText}>Play</Text></View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          activeOpacity={0.8} 
          onPress={() => {}} // Ludo deferred for v2
          style={[styles.gameCard, { opacity: 0.5 }]}
        >
          <LinearGradient colors={['#0a2a1a', '#0a3060']} style={styles.gameCardGradient}>
            <Text style={styles.gameIcon}>🎲</Text>
            <View>
              <Text style={styles.gameTitle}>Ludo</Text>
              <Text style={styles.gameDesc}>Coming Soon (v2)</Text>
            </View>
            <View style={styles.playBtn}><Text style={styles.playBtnText}>Wait</Text></View>
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>

      {/* Game Mode Modal */}
      <Modal transparent visible={modalVisible} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose Mode</Text>
            <Text style={styles.modalSub}>Select how you want to play {selectedGame === 'chess' ? '♟️ Chess' : 'Ludo'}</Text>
            
            <Button title="Play with Real Player" size="lg" onPress={() => handleModeSelect('multiplayer')} style={{marginBottom: 16}} />
            
            <View style={{flexDirection: 'row', gap: 12}}>
              <Button title="Bot (Easy)" variant="secondary" style={{flex:1}} onPress={() => handleModeSelect('bot-easy')} />
              <Button title="Bot (Hard)" variant="secondary" style={{flex:1}} onPress={() => handleModeSelect('bot-hard')} />
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 20, paddingTop: 60, paddingBottom: 100 },
  header: { marginBottom: 24 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerInfo: { flex: 1 },
  greeting: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 20 },
  rank: { color: Colors.gold, fontFamily: Fonts.medium, fontSize: 13 },
  coinBadge: { backgroundColor: 'rgba(255,215,0,0.15)', borderWidth: 1, borderColor: Colors.gold, borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 6 },
  coinBadgeText: { color: Colors.gold, fontFamily: Fonts.bold, fontSize: 14 },
  
  banner: { padding: 20, borderRadius: Radius.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 },
  bannerTitle: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 20, marginBottom: 4 },
  bannerSub: { color: 'rgba(255,255,255,0.8)', fontFamily: Fonts.medium, fontSize: 13 },

  sectionTitle: { color: Colors.white, fontFamily: Fonts.semiBold, fontSize: 18, marginBottom: 16 },
  gameCard: { borderRadius: Radius.lg, overflow: 'hidden', marginBottom: 16, ...Shadow.card, borderWidth: 1, borderColor: Colors.border },
  gameCardGradient: { padding: 20, flexDirection: 'row', alignItems: 'center', gap: 16 },
  gameIcon: { fontSize: 40 },
  gameTitle: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 20 },
  gameDesc: { color: Colors.muted, fontFamily: Fonts.medium, fontSize: 13 },
  playBtn: { marginLeft: 'auto', backgroundColor: Colors.saffron, paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full },
  playBtnText: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 14 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: Colors.bg2, borderTopLeftRadius: Radius.lg, borderTopRightRadius: Radius.lg, padding: 24, paddingBottom: 40, borderWidth: 1, borderColor: Colors.border },
  modalTitle: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 24, marginBottom: 8, textAlign: 'center' },
  modalSub: { color: Colors.muted, fontFamily: Fonts.medium, fontSize: 15, marginBottom: 24, textAlign: 'center' },
  closeBtn: { marginTop: 24, padding: 16, alignItems: 'center' },
  closeBtnText: { color: Colors.muted, fontFamily: Fonts.semiBold, fontSize: 16 },
});
