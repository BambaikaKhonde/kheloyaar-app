import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Fonts, Radius } from '../../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  style?: ViewStyle;
  variant?: 'default' | 'gradient';
  gradientColors?: readonly [string, string, ...string[]];
}

export const Card = ({ children, title, style, variant = 'default', gradientColors }: CardProps) => {
  if (variant === 'gradient' && gradientColors) {
    return (
      <LinearGradient colors={gradientColors} start={{x:0, y:0}} end={{x:1, y:1}} style={[styles.card, styles.border, style]}>
        {title && <Text style={styles.title}>{title}</Text>}
        {children}
      </LinearGradient>
    );
  }

  return (
    <View style={[styles.card, styles.default, styles.border, style]}>
      {title && <Text style={styles.title}>{title}</Text>}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: 16,
    width: '100%',
  },
  default: {
    backgroundColor: Colors.card,
  },
  border: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
  title: {
    fontFamily: Fonts.bold,
    fontSize: 16,
    color: Colors.text,
    marginBottom: 12,
  }
});
