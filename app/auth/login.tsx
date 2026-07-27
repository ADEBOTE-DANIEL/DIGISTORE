import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useAuthStore } from '../../store/authStore';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';
import { GOOGLE_WEB_CLIENT_ID } from '../../constants/config';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
const Colors = useColors();
const styles = createStyles(Colors);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, googleLogin, isLoading, error } = useAuthStore();
 const [, , promptAsync] = Google.useAuthRequest({
  webClientId: GOOGLE_WEB_CLIENT_ID,
  androidClientId: '301132111523-6ahqu8tl29mbg26prdjcgd28ep159j4s.apps.googleusercontent.com',
  redirectUri: 'https://auth.expo.io/@adebote-daniel/digistore',
});
const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Error', 'Please fill in all fields');
    try { await login({ email, password }); router.replace('/tabs'); } 
    catch (e: any) { Alert.alert('Error', JSON.stringify(e?.response?.data || e?.message || 'Unknown error')); }
  };

  const handleGoogle = async () => {
    try {
      const result = await promptAsync();
      if (result.type === 'success') {
        await googleLogin(result.authentication!.idToken!);
        router.replace('/tabs');
      }
    } catch { Alert.alert('Error', 'Google login failed'); }
  };

  return (
    <LinearGradient colors={[Colors.background, '#0F0F1E']} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.logoContainer}>
            <LinearGradient colors={[Colors.primary, Colors.accent]} style={styles.logoBadge}>
              <Text style={styles.logoText}>DS</Text>
            </LinearGradient>
            <Text style={styles.brandName}>DigiStore</Text>
            <Text style={styles.tagline}>Premium Digital Products</Text>
          </View>
          {error && <View style={styles.errorBanner}><Text style={styles.errorText}>{error}</Text></View>}
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="you@example.com" placeholderTextColor={Colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <Text style={styles.label}>Password</Text>
          <TextInput style={styles.input} placeholder="••••••••" placeholderTextColor={Colors.textMuted} value={password} onChangeText={setPassword} secureTextEntry />
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={isLoading}>
            <LinearGradient colors={[Colors.primary, Colors.accent]} style={styles.btnGradient}>
              <Text style={styles.btnText}>{isLoading ? 'Signing in...' : 'Sign In'}</Text>
            </LinearGradient>
          </TouchableOpacity>
          <View style={styles.divider}><View style={styles.dividerLine}/><Text style={styles.dividerText}>or</Text><View style={styles.dividerLine}/></View>
          <TouchableOpacity style={styles.googleBtn} onPress={handleGoogle}>
            <Text style={styles.googleBtnText}>🔵  Continue with Google</Text>
          </TouchableOpacity>
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Link href="/auth/register" asChild><TouchableOpacity><Text style={styles.footerLink}>Sign Up</Text></TouchableOpacity></Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1 }, scroll: { padding: Spacing.lg, paddingTop: 80 },
  logoContainer: { alignItems: 'center', marginBottom: Spacing.xxl },
  logoBadge: { width: 72, height: 72, borderRadius: Radius.xl, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.sm },
  logoText: { fontSize: 28, fontWeight: '800', color: '#fff' },
  brandName: { fontSize: 32, fontWeight: '800', color: Colors.textPrimary, letterSpacing: -1 },
  tagline: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  errorBanner: { backgroundColor: '#FF444420', borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.md },
  errorText: { color: Colors.error, textAlign: 'center' },
  label: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 4 },
  input: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, color: Colors.textPrimary, fontSize: 16, marginBottom: Spacing.md },
  loginBtn: { borderRadius: Radius.md, overflow: 'hidden', marginTop: Spacing.sm },
  btnGradient: { padding: Spacing.md, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginVertical: Spacing.md },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { color: Colors.textMuted },
  googleBtn: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, alignItems: 'center' },
  googleBtnText: { color: Colors.textPrimary, fontSize: 15, fontWeight: '600' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.xl },
  footerText: { color: Colors.textSecondary }, footerLink: { color: Colors.primary, fontWeight: '700' },
});
