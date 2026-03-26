import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { Colors, Fonts, Radius } from '../../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
  icon
}: ButtonProps) => {

  const getContainerStyle = (): ViewStyle => {
    const base: ViewStyle = { opacity: disabled ? 0.6 : 1 };
    if (variant === 'secondary') return { ...base, backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border };
    if (variant === 'ghost') return { ...base, backgroundColor: 'transparent' };
    return base; // primary and danger use LinearGradient wrapper
  };

  const getTextStyle = (): TextStyle => {
    if (variant === 'primary' || variant === 'danger') return { color: Colors.white, fontFamily: Fonts.semiBold };
    if (variant === 'secondary') return { color: Colors.text, fontFamily: Fonts.medium };
    return { color: Colors.muted, fontFamily: Fonts.medium };
  };

  const content = (
    <>
      {loading ? <ActivityIndicator color={variant === 'ghost' ? Colors.saffron : Colors.white} /> : icon}
      <Text style={[styles.text, getTextStyle(), size === 'sm' && styles.textSm, size === 'lg' && styles.textLg, textStyle]}>
        {title}
      </Text>
    </>
  );

  const containerStyle = [
    styles.container,
    size === 'sm' && styles.sm,
    size === 'lg' && styles.lg,
    getContainerStyle(),
    style
  ];

  if (variant === 'primary' || variant === 'danger') {
    return (
      <TouchableOpacity onPress={onPress} disabled={disabled || loading} activeOpacity={0.8} style={style}>
        <LinearGradient
          colors={variant === 'primary' ? [Colors.saffron, '#FF5500'] : [Colors.rose, '#be123c']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={containerStyle}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={disabled || loading} 
      activeOpacity={0.7}
      style={containerStyle}
    >
      {content}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: Radius.full,
    gap: 8,
  },
  sm: { paddingVertical: 8, paddingHorizontal: 16 },
  lg: { paddingVertical: 18, paddingHorizontal: 32, width: '100%' },
  text: { fontSize: 16, textAlign: 'center' },
  textSm: { fontSize: 13 },
  textLg: { fontSize: 18 },
});
