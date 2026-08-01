import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { useCartStore } from '../../store/cartStore';

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={s.icon}>
      <Text style={[s.emoji, focused && s.active]}>{emoji}</Text>
      <Text style={[s.label, focused && s.activeLabel]}>{label}</Text>
    </View>
  );
}

function CartIcon({ focused }: { focused: boolean }) {
  const count = useCartStore((s) => s.itemCount());
  return (
    <View style={s.icon}>
      <View>
        <Text style={[s.emoji, focused && s.active]}>🛒</Text>
        {count > 0 && <View style={s.badge}><Text style={s.badgeText}>{count}</Text></View>}
      </View>
      <Text style={[s.label, focused && s.activeLabel]}>Cart</Text>
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: Colors.surface,
        borderTopColor: Colors.border,
        borderTopWidth: 1,
        height: 60 + insets.bottom,
        paddingBottom: insets.bottom,
        paddingTop: 8,
      },
      tabBarShowLabel: false,
      tabBarItemStyle: { justifyContent: 'center', alignItems: 'center' },
    }}>
      <Tabs.Screen name="index" options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Home" focused={focused} /> }} />
      <Tabs.Screen name="explore" options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🔍" label="Explore" focused={focused} /> }} />
      <Tabs.Screen name="cart" options={{ tabBarIcon: ({ focused }) => <CartIcon focused={focused} /> }} />
      <Tabs.Screen name="orders" options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📦" label="Orders" focused={focused} /> }} />
      <Tabs.Screen name="profile" options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" label="Profile" focused={focused} /> }} />
      <Tabs.Screen name="notifications" options={{ href: null }} />
      <Tabs.Screen name="privacy" options={{ href: null }} />
      <Tabs.Screen name="help" options={{ href: null }} />
    </Tabs>
  );
}

const s = StyleSheet.create({
  icon: { alignItems: 'center', justifyContent: 'center', gap: 2 },
  emoji: { fontSize: 22, opacity: 0.5 },
  active: { opacity: 1 },
  label: { fontSize: 10, color: Colors.textMuted },
  activeLabel: { color: Colors.primary },
  badge: {
    position: 'absolute', top: -4, right: -8,
    backgroundColor: Colors.error, borderRadius: 10,
    width: 18, height: 18, justifyContent: 'center', alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
});