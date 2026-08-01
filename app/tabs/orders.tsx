import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, Linking } from 'react-native';
import { Image } from 'expo-image';
import { getMyOrders, getDownloadUrl, Order } from '../../services/orderService';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';



export default function OrdersScreen() {
  const Colors = useColors();
const s = createStyles(Colors);
const STATUS_COLORS: Record<string, string> = { 
  paid: Colors.success, 
  pending: Colors.warning, 
  failed: Colors.error, 
  refunded: Colors.textMuted 
};
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { 
  getMyOrders()
    .then((data) => { console.log('Orders:', JSON.stringify(data)); setOrders(data); })
    .catch((e) => console.log('Orders error:', e?.message))
    .finally(() => setLoading(false)); 
}, []);

  const handleDownload = async (id: number) => {
    try { const { url } = await getDownloadUrl(id); await Linking.openURL(url); }
    catch { Alert.alert('Error', 'Could not get download link.'); }
  };

  if (loading) return <View style={s.centered}><ActivityIndicator size="large" color={Colors.primary} /></View>;

  return (
    <View style={s.container}>
      <Text style={s.title}>My Orders</Text>
      {orders.length === 0
        ? <View style={s.empty}><Text style={{ fontSize: 64 }}>📦</Text><Text style={s.emptyText}>No orders yet</Text></View>
        : <FlatList data={orders} keyExtractor={(o) => String(o.id)} contentContainerStyle={s.list}
            renderItem={({ item }) => (
              <View style={s.card}>
                <View style={s.cardHeader}>
                  <Text style={s.orderId}>Order #{item.id}</Text>
                  <View style={[s.badge, { backgroundColor: `${STATUS_COLORS[item.status]}20` }]}>
                    <Text style={[s.badgeText, { color: STATUS_COLORS[item.status] }]}>{item.status.toUpperCase()}</Text>
                  </View>
                </View>
                <Text style={s.date}>{new Date(item.created_at).toLocaleDateString()}</Text>
                {item.items.map((oi) => (
                  <View key={oi.id} style={s.item}>
                    <Image source={{ uri: oi.product.thumbnail }} style={s.thumb} contentFit="cover" />
                    <View style={{ flex: 1 }}><Text style={s.itemTitle} numberOfLines={1}>{oi.product.title}</Text><Text style={s.itemPrice}>${oi.price}</Text></View>
                  </View>
                ))}
                <View style={s.footer}>
                  <Text style={s.total}>Total: ${item.total}</Text>
                  {item.status === 'paid' && <TouchableOpacity style={s.dlBtn} onPress={() => handleDownload(item.id)}><Text style={s.dlText}>⬇ Download</Text></TouchableOpacity>}
                </View>
              </View>
            )} />}
    </View>
  );
}
const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary, padding: Spacing.lg, paddingTop: 60 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' }, emptyText: { color: Colors.textSecondary, fontSize: 18, marginTop: Spacing.md },
  list: { padding: Spacing.lg, gap: Spacing.md },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  orderId: { color: Colors.textPrimary, fontWeight: '700', fontSize: 16 },
  badge: { borderRadius: Radius.full, paddingHorizontal: 10, paddingVertical: 4 }, badgeText: { fontSize: 11, fontWeight: '700' },
  date: { color: Colors.textMuted, fontSize: 12, marginBottom: Spacing.sm },
  item: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: 8 },
  thumb: { width: 50, height: 50, borderRadius: Radius.sm }, itemTitle: { color: Colors.textPrimary, fontSize: 13 }, itemPrice: { color: Colors.primary, fontWeight: '700', fontSize: 13 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.sm, paddingTop: Spacing.sm, borderTopWidth: 1, borderTopColor: Colors.border },
  total: { color: Colors.textPrimary, fontWeight: '800', fontSize: 16 },
  dlBtn: { backgroundColor: Colors.primary, borderRadius: Radius.full, paddingHorizontal: 16, paddingVertical: 8 }, dlText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
