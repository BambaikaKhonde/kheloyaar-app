import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts, Gradients } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence, Easing } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

export default function WelcomeScreen() {
  const router = useRouter();
  const orb1Y = useSharedValue(0);
  const orb1X = useSharedValue(0);

  useEffect(() => {
    orb1Y.value = withRepeat(withSequence(withTiming(-20, {duration:3000, easing: Easing.inOut(Easing.ease)}), withTiming(0, {duration:3000, easing: Easing.inOut(Easing.ease)})), -1, true);
    orb1X.value = withRepeat(withSequence(withTiming(20, {duration:4000, easing: Easing.inOut(Easing.ease)}), withTiming(0, {duration:4000, easing: Easing.inOut(Easing.ease)})), -1, true);
  }, []);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: orb1X.value }, { translateY: orb1Y.value }]
  }));

  return (
    <LinearGradient colors={Gradients.bg} style={styles.container}>
      <Animated.View style={[styles.orb, { backgroundColor: Colors.saffron, top: -100, right: -50 }, orbStyle]} />
      <Animated.View style={[styles.orb, { backgroundColor: Colors.purple, bottom: 0, left: -60 }, orbStyle]} />
      
      <View style={styles.content}>
        <Text style={styles.icon}>🎮</Text>
        <Text style={styles.title}>KheloYaar</Text>
        <Text style={styles.tagline}>खेलो • जुड़ो • जीतो</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.sub}>India ka Gaming Hub</Text>
        <Text style={styles.desc}>Play Chess. Make friends. Talk in your language.</Text>
        <Button 
          title="Get Started →" 
          size="lg" 
          onPress={() => router.push('/(auth)/phone')} 
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', padding: 24, overflow: 'hidden' },
  orb: { position: 'absolute', width: 300, height: 300, borderRadius: 150, opacity: 0.3, filter: 'blur(40px)' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  icon: { fontSize: 72, marginBottom: 16 },
  title: {
    fontFamily: Fonts.brand,
    fontSize: 52,
    color: Colors.white,
    textShadowColor: Colors.saffron,
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 20,
    lineHeight: 60,
  },
  tagline: { fontFamily: Fonts.medium, fontSize: 16, color: Colors.gold, letterSpacing: 2, marginTop: 4 },
  footer: { paddingBottom: 40, alignItems: 'center' },
  sub: { fontFamily: Fonts.bold, fontSize: 24, color: Colors.white, marginBottom: 8 },
  desc: { fontFamily: Fonts.regular, fontSize: 15, color: Colors.muted, textAlign: 'center', marginBottom: 32 },
});
