import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../store/authStore';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';
import { useThemeStore } from '../../store/themeStore';

export default function ProfileScreen() {
 const Colors = useColors();
const s = createStyles(Colors);
const { isDark, toggle } = useThemeStore();
  const { user, logout } = useAuthStore();
  const handleLogout = () => Alert.alert('Logout', 'Are you sure?', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Logout', style: 'destructive', onPress: async () => { await logout(); router.replace('/auth/login'); } },
  ]);
  return (
   <ScrollView style={s.container} contentContainerStyle={{ flexGrow: 1 }}>
      <LinearGradient colors={[Colors.surface, Colors.background]} style={s.header}>
        <LinearGradient colors={[Colors.primary, Colors.accent]} style={s.avatar}>
          <Text style={s.avatarText}>{user?.first_name?.[0]}{user?.last_name?.[0]}</Text>
        </LinearGradient>
        <Text style={s.name}>{user?.first_name} {user?.last_name}</Text>
        <Text style={s.email}>{user?.email}</Text>
        {user?.is_verified && <View style={s.verified}><Text style={s.verifiedText}>✓ Verified</Text></View>}
      </LinearGradient>
      <View style={s.menu}>
        {[
          { icon: '📦', label: 'My Orders', onPress: () => router.push('/tabs/orders') },
          { icon: '💬', label: 'AI Assistant', onPress: () => router.push('/ai/chat') },
          { icon: isDark ? '☀️' : '🌙', label: isDark ? 'Light Mode' : 'Dark Mode', onPress: toggle },
          { icon: '🔔', label: 'Notifications', onPress: () => Alert.alert('Coming Soon', 'Push notifications will be available in the next update.') },
          { icon: '🔒', label: 'Privacy & Security', onPress: () => router.push('/tabs/privacy') },
          { icon: '❓', label: 'Help & Support', onPress: () => router.push('/tabs/help') },
        ].map((item) => (
          <TouchableOpacity key={item.label} style={s.menuItem} onPress={item.onPress}>
            <Text style={s.menuIcon}>{item.icon}</Text><Text style={s.menuLabel}>{item.label}</Text><Text style={s.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
        <Text style={s.logoutText}>Sign Out</Text>
      </TouchableOpacity>
</ScrollView>
  );
}
const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { alignItems: 'center', padding: Spacing.xl, paddingTop: 80 },
  avatar: { width: 88, height: 88, borderRadius: 44, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.md },
  avatarText: { fontSize: 32, fontWeight: '800', color: '#fff' },
  name: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary }, email: { color: Colors.textSecondary, marginTop: 4 },
  verified: { marginTop: 8, backgroundColor: `${Colors.success}20`, borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 4 },
  verifiedText: { color: Colors.success, fontSize: 12, fontWeight: '700' },
  menu: { margin: Spacing.lg, backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  menuIcon: { fontSize: 20, width: 32 }, menuLabel: { flex: 1, color: Colors.textPrimary, fontSize: 16 }, arrow: { color: Colors.textMuted, fontSize: 22 },
  logoutBtn: { margin: Spacing.lg, backgroundColor: `${Colors.error}20`, borderRadius: Radius.md, padding: Spacing.md, alignItems: 'center', borderWidth: 1, borderColor: `${Colors.error}40` },
  logoutText: { color: Colors.error, fontWeight: '700', fontSize: 16 },
});
