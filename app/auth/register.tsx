import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../store/authStore';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';

export default function RegisterScreen() {
 const Colors = useColors();
const styles = createStyles(Colors);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', password: '' });
  const { register, isLoading, error } = useAuthStore();
  const handleRegister = async () => { try { await register(form); router.replace('/tabs'); } catch {} };
  const update = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <LinearGradient colors={[Colors.background, '#0F0F1E']} style={{ flex: 1 }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join DigiStore today</Text>
          {error && <View style={styles.errorBanner}><Text style={styles.errorText}>{error}</Text></View>}
          {(['first_name', 'last_name', 'email', 'password'] as const).map((field) => (
            <View key={field}>
              <Text style={styles.label}>{field.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}</Text>
              <TextInput style={styles.input} placeholder={field === 'email' ? 'you@example.com' : field === 'password' ? '••••••••' : ''}
                placeholderTextColor={Colors.textMuted} value={form[field]} onChangeText={update(field)}
                secureTextEntry={field === 'password'} keyboardType={field === 'email' ? 'email-address' : 'default'}
                autoCapitalize={field === 'email' || field === 'password' ? 'none' : 'words'} />
            </View>
          ))}
          <TouchableOpacity style={styles.btn} onPress={handleRegister} disabled={isLoading}>
            <LinearGradient colors={[Colors.primary, Colors.accent]} style={styles.btnGradient}>
              <Text style={styles.btnText}>{isLoading ? 'Creating...' : 'Create Account'}</Text>
            </LinearGradient>
          </TouchableOpacity>
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href="/auth/login" asChild><TouchableOpacity><Text style={styles.link}>Sign In</Text></TouchableOpacity></Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const createStyles = (Colors: any) => StyleSheet.create({
  scroll: { padding: Spacing.lg, paddingTop: 80 },
  title: { fontSize: 32, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: 16, color: Colors.textSecondary, marginBottom: Spacing.xl },
  errorBanner: { backgroundColor: '#FF444420', borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.md },
  errorText: { color: Colors.error, textAlign: 'center' },
  label: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 4 },
  input: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, color: Colors.textPrimary, fontSize: 16, marginBottom: Spacing.md },
  btn: { borderRadius: Radius.md, overflow: 'hidden', marginTop: Spacing.sm },
  btnGradient: { padding: Spacing.md, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.xl },
  footerText: { color: Colors.textSecondary }, link: { color: Colors.primary, fontWeight: '700' },
});
