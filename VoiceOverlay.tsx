import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts, Radius, Shadow } from '../constants/theme';
import { useChatStore } from '../store/useChatStore';
import { useGameStore } from '../store/useGameStore';
import { Avatar } from './ui/Avatar';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence, Easing } from 'react-native-reanimated';

// NOTE: For MVP, this is a UI stub for Agora.
// Full implementation requires 'react-native-agora' and 'createAgoraRtcEngine'
export const VoiceOverlay = () => {
  const { isActive, isMuted, isSpeakerOn, toggleMute, toggleSpeaker, leaveChat } = useChatStore();
  const { opponent } = useGameStore();

  const wave1 = useSharedValue(0.4);
  const wave2 = useSharedValue(0.4);
  const wave3 = useSharedValue(0.4);

  useEffect(() => {
    if (isActive) {
      const animate = (v: Animated.SharedValue<number>, d: number) => {
        v.value = withRepeat(
          withSequence(
            withTiming(1, { duration: d, easing: Easing.inOut(Easing.ease) }),
            withTiming(0.4, { duration: d, easing: Easing.inOut(Easing.ease) })
          ),
          -1,
          true
        );
      };
      animate(wave1, 600);
      animate(wave2, 800);
      animate(wave3, 500);
    } else {
      wave1.value = 0.4;
      wave2.value = 0.4;
      wave3.value = 0.4;
    }
  }, [isActive]);

  const s1 = useAnimatedStyle(() => ({ transform: [{ scaleY: wave1.value }] }));
  const s2 = useAnimatedStyle(() => ({ transform: [{ scaleY: wave2.value }] }));
  const s3 = useAnimatedStyle(() => ({ transform: [{ scaleY: wave3.value }] }));

  if (!isActive) return null;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Avatar emoji={opponent?.avatar || '🤖'} size={60} />
        
        <View style={styles.waves}>
          <Animated.View style={[styles.wave, { height: 16 }, s1]} />
          <Animated.View style={[styles.wave, { height: 24 }, s2]} />
          <Animated.View style={[styles.wave, { height: 16 }, s3]} />
        </View>

        <Text style={styles.name}>{opponent?.username || 'Opponent'}</Text>
        <Text style={styles.status}>{isMuted ? 'Muted' : 'Voice Active'}</Text>

        <View style={styles.actions}>
          <TouchableOpacity 
            style={[styles.btn, isMuted && styles.btnMuted]} 
            onPress={toggleMute}
          >
            <Text style={styles.btnIcon}>{isMuted ? '🔇' : '🎤'}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.btn, styles.btnEnd]} 
            onPress={leaveChat}
          >
            <Text style={styles.btnIcon}>📵</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.btn, !isSpeakerOn && styles.btnMuted]} 
            onPress={toggleSpeaker}
          >
            <Text style={styles.btnIcon}>{isSpeakerOn ? '🔊' : '🔈'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 90,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(20,5,50,0.95)',
    borderWidth: 1,
    borderColor: Colors.teal,
    borderRadius: Radius.lg,
    padding: 24,
    ...Shadow.card,
    zIndex: 100,
  },
  content: {
    alignItems: 'center',
  },
  waves: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 30,
    gap: 6,
    marginVertical: 12,
  },
  wave: {
    width: 6,
    backgroundColor: Colors.teal,
    borderRadius: 3,
  },
  name: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: 16,
    marginBottom: 4,
  },
  status: {
    color: Colors.teal,
    fontFamily: Fonts.medium,
    fontSize: 12,
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 20,
  },
  btn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnMuted: {
    opacity: 0.5,
  },
  btnEnd: {
    backgroundColor: 'rgba(244,63,94,0.2)',
    borderColor: Colors.rose,
  },
  btnIcon: {
    fontSize: 24,
  }
});
