import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../constants/theme';
import { Avatar } from '../../components/ui/Avatar';

// MVP Stub for Friends/Social Screen
export default function SocialScreen() {
  const friends = [
    { id: 1, name: 'Rahul99', avatar: '🐯', online: true, status: 'Playing Chess' },
    { id: 2, name: 'Priya_G', avatar: '🐱', online: false, status: 'Offline' },
    { id: 3, name: 'Arjun_C', avatar: '🦁', online: true, status: 'Looking for match' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Friends</Text>
      
      {friends.map(f => (
        <View key={f.id} style={styles.row}>
          <Avatar emoji={f.avatar} size={48} isOnline={f.online} />
          <View style={styles.info}>
            <Text style={styles.name}>{f.name}</Text>
            <Text style={[styles.status, { color: f.online ? Colors.green : Colors.muted }]}>{f.status}</Text>
          </View>
          <View style={styles.actions}>
            <Text style={styles.actionIcon}>🎮</Text>
            <Text style={styles.actionIcon}>💬</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg, padding: 20, paddingTop: 60 },
  title: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 28, marginBottom: 24 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: Colors.border },
  info: { flex: 1, marginLeft: 16 },
  name: { color: Colors.white, fontFamily: Fonts.semiBold, fontSize: 16 },
  status: { fontFamily: Fonts.medium, fontSize: 13 },
  actions: { flexDirection: 'row', gap: 16 },
  actionIcon: { fontSize: 24 },
});
