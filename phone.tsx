import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Fonts, Gradients, Radius } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { LinearGradient } from 'expo-linear-gradient';

export default function PhoneAuthScreen() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = () => {
    if (phone.length < 10) return;
    setLoading(true);
    // Simulate API call for Firebase OTP
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleVerify = () => {
    if (otp.length < 6) return;
    setLoading(true);
    // Simulate verification success
    setTimeout(() => {
      setLoading(false);
      setUser({
        uid: 'user_' + Math.floor(Math.random() * 10000),
        phoneNumber: phone,
        username: '', // Needs profile setup
        avatar: '👤',
        coins: 500,
        rank: 120,
        level: 1,
        language: 'en',
        wins: 0,
        losses: 0
      });
      router.replace('/(auth)/profile-setup');
    }, 1500);
  };

  return (
    <LinearGradient colors={Gradients.bg} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        
        <Text style={styles.title}>{step === 1 ? 'Enter your number' : 'Verify OTP'}</Text>
        <Text style={styles.sub}>{step === 1 ? 'We will send a 6-digit code' : `Sent to +91 ${phone}`}</Text>

        {step === 1 ? (
          <View style={styles.inputRow}>
            <View style={styles.prefix}><Text style={styles.prefixText}>+91</Text></View>
            <TextInput
              style={styles.input}
              placeholder="00000 00000"
              placeholderTextColor={Colors.dim}
              keyboardType="phone-pad"
              maxLength={10}
              value={phone}
              onChangeText={setPhone}
              autoFocus
            />
          </View>
        ) : (
          <TextInput
            style={[styles.input, { textAlign: 'center', letterSpacing: 8, fontSize: 24 }]}
            placeholder="• • • • • •"
            placeholderTextColor={Colors.dim}
            keyboardType="number-pad"
            maxLength={6}
            value={otp}
            onChangeText={setOtp}
            autoFocus
          />
        )}

        <Button 
          title={step === 1 ? 'Get OTP 🚀' : 'Verify ✨'} 
          size="lg"
          style={{ marginTop: 24 }}
          disabled={step === 1 ? phone.length < 10 : otp.length < 6}
          loading={loading}
          onPress={step === 1 ? handleSendOTP : handleVerify}
        />

        {step === 1 && (
          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View>
        )}

        {step === 1 && (
          <Button 
            title="Continue with Google" 
            variant="secondary"
            size="lg"
            icon={<Text style={{fontSize: 20}}>G</Text>}
            onPress={() => {
              // Stub Google Auth -> skip directly to profile setup
              setUser({
                uid: 'google_user_' + Date.now(),
                username: '',
                avatar: '🦁',
                coins: 1000, rank: 50, level: 3, language: 'en', wins: 5, losses: 2
              });
              router.replace('/(auth)/profile-setup');
            }}
          />
        )}

      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  content: { flex: 1, justifyContent: 'center' },
  title: { color: Colors.white, fontFamily: Fonts.bold, fontSize: 32, marginBottom: 8 },
  sub: { color: Colors.muted, fontFamily: Fonts.regular, fontSize: 16, marginBottom: 32 },
  inputRow: { flexDirection: 'row', gap: 12 },
  prefix: { 
    backgroundColor: Colors.card, 
    borderRadius: Radius.md, 
    paddingHorizontal: 16, 
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  prefixText: { color: Colors.white, fontFamily: Fonts.semiBold, fontSize: 18 },
  input: {
    flex: 1,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 16,
    color: Colors.white,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
  },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 32, gap: 16 },
  line: { flex: 1, height: 1, backgroundColor: Colors.border },
  orText: { color: Colors.muted, fontFamily: Fonts.medium },
});
