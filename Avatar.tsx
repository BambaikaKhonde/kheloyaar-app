import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Shadow } from '../../constants/theme';

interface AvatarProps {
  emoji: string;
  size?: number;
  isOnline?: boolean;
}

export const Avatar = ({ emoji, size = 64, isOnline = false }: AvatarProps) => {
  const containerSize = { width: size, height: size, borderRadius: size / 2 };
  const fontSize = size * 0.55;

  return (
    <View>
      <View style={[styles.container, containerSize]}>
        <Text style={{ fontSize }}>{emoji}</Text>
      </View>
      {isOnline && (
        <View style={[
          styles.onlineIndicator, 
          { width: size*0.25, height: size*0.25, right: size*0.05, bottom: size*0.05 }
        ]} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg3,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  onlineIndicator: {
    position: 'absolute',
    backgroundColor: Colors.green,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: Colors.bg,
  }
});
