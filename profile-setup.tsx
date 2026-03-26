import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Fonts, Gradients, Radius } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { LinearGradient } from 'expo-linear-gradient';

const AVATARS = ['🦁','🐯','🦝','🦊','🐸','🐼','🦄','🐔'];
const LANGS = [{id:'en',label:'English'}, {id:'hi',label:'हिंदी'}, {id:'ta',label:'தமிழ்'}];

export default function ProfileSetupScreen() {
  const router = useRouter();
  const { user, updateUser } = useAuthStore();
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('🦁');
  const [language, setLanguage] = useState('hi');

  const handleSave = () => {
    if (!username.trim()) return;
    updateUser({ username, avatar, language });
    router.replace('/(tabs)/home');
  };

  return (
    <LinearGradient colors={Gradients.bg} style={styles.container}>
      <Text style={styles.title}>Create Profile</Text>
      <Text style={styles.sub}>Choose your persona 🎮</Text>

      <Text style={styles.label}>Avatar</Text>
      <View style={styles.grid}>
        {AVATARS.map(a => (
          <TouchableOpacity 
            key={a} 
            activeOpacity={0.7}
            style={[styles.avatarBox, avatar === a && styles.avatarSelected]}
            onPress={() => setAvatar(a)}
          >
            <Text style={styles.avatarEmoji}>{a}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter a cool name..."
        placeholderTextColor={Colors.dim}
        value={username}
        onChangeText={setUsername}
        maxLength={15}
      />

      <Text style={styles.label}>Language Preference</Text>
      <View style={{flexDirection: 'row', gap: 12, marginBottom: 40}}>
        {LANGS.map(l => (
          <TouchableOpacity 
            key={l.id} 
            activeOpacity={0.7}
            style={[styles.langBtn, language === l.id && styles.langSelected]}
            onPress={() => setLanguage(l.id)}
          >
            <Text style={[styles.langText, language === l.id && {color: Colors.white}]}>{l.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button 
        title="Start Playing ✨" 
        size="lg"
        disabled={!username.trim()}
        onPress={handleSave}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  title: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 32, marginBottom: 4 },
  sub: { color: Colors.gold, fontFamily: Fonts.medium, fontSize: 16, marginBottom: 32 },
  label: { color: Colors.white, fontFamily: Fonts.semiBold, fontSize: 16, marginBottom: 12, marginTop: 24 },
  
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  avatarBox: { 
    width: 60, height: 60, 
    borderRadius: Radius.md, 
    backgroundColor: Colors.card,
    borderWidth: 2, borderColor: 'transparent',
    alignItems: 'center', justifyContent: 'center'
  },
  avatarSelected: { borderColor: Colors.saffron, backgroundColor: 'rgba(255,140,0,0.1)' },
  avatarEmoji: { fontSize: 32 },

  input: {
    backgroundColor: Colors.card,
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 16,
    color: Colors.white,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },

  langBtn: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: Colors.card,
    borderRadius: Radius.full,
    borderWidth: 1, borderColor: Colors.border,
    alignItems: 'center'
  },
  langSelected: { backgroundColor: Colors.purple, borderColor: Colors.purpleDark },
  langText: { color: Colors.muted, fontFamily: Fonts.medium, fontSize: 14 }
});
