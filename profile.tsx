import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Fonts, Radius } from '../../constants/theme';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { Card } from '../../components/ui/Card';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { user, setUser } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    setUser(null);
    router.replace('/(auth)');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
      <View style={styles.header}>
        <Avatar emoji={user?.avatar || '👤'} size={80} />
        <Text style={styles.name}>{user?.username}</Text>
        <Text style={styles.subtitle}>Level {user?.level} • Rank #{user?.rank}</Text>
      </View>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{user?.wins}</Text>
          <Text style={styles.statLabel}>Wins</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{user?.losses}</Text>
          <Text style={styles.statLabel}>Losses</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </Card>
      </View>

      <Card title="Account Settings" style={{ marginBottom: 24 }}>
        <TouchableOpacityItem icon="✏️" label="Edit Profile" />
        <TouchableOpacityItem icon="🔊" label="Audio Settings" />
        <TouchableOpacityItem icon="🌐" label="Language: English" />
        <TouchableOpacityItem icon="📜" label="Terms & Privacy" />
      </Card>

      <Button title="Logout" variant="danger" onPress={handleLogout} />

    </ScrollView>
  );
}

const TouchableOpacityItem = ({ icon, label }: { icon: string, label: string }) => (
  <View style={styles.item}>
    <Text style={styles.itemIcon}>{icon}</Text>
    <Text style={styles.itemLabel}>{label}</Text>
    <Text style={styles.itemChevron}>›</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  header: { alignItems: 'center', marginBottom: 32 },
  name: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 24, marginTop: 16 },
  subtitle: { color: Colors.gold, fontFamily: Fonts.medium, fontSize: 15 },
  
  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 32 },
  statCard: { flex: 1, alignItems: 'center', padding: 16 },
  statValue: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 24, marginBottom: 4 },
  statLabel: { color: Colors.muted, fontFamily: Fonts.medium, fontSize: 13 },

  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: Colors.border },
  itemIcon: { fontSize: 20, marginRight: 16 },
  itemLabel: { flex: 1, color: Colors.white, fontFamily: Fonts.semiBold, fontSize: 16 },
  itemChevron: { color: Colors.muted, fontSize: 24 },
});
