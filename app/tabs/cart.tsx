import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useCartStore } from '../../store/cartStore';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';

export default function CartScreen() {
  const Colors = useColors();
const s = createStyles(Colors);
  const { items, removeItem, total, clearCart } = useCartStore();
  if (items.length === 0) return (
    <View style={s.empty}>
      <Text style={{ fontSize: 64 }}>🛒</Text>
      <Text style={s.emptyTitle}>Your cart is empty</Text>
      <TouchableOpacity style={s.browseBtn} onPress={() => router.push('/tabs')}><Text style={s.browseBtnText}>Browse Products</Text></TouchableOpacity>
    </View>
  );
  return (
    <View style={s.container}>
      <View style={s.header}><Text style={s.title}>My Cart</Text><TouchableOpacity onPress={clearCart}><Text style={s.clear}>Clear all</Text></TouchableOpacity></View>
      <FlatList data={items} keyExtractor={(i) => String(i.product.id)} contentContainerStyle={s.list}
        renderItem={({ item }) => (
          <View style={s.item}>
            <Image source={{ uri: item.product.thumbnail }} style={s.thumb} contentFit="cover" />
            <View style={s.info}><Text style={s.itemTitle} numberOfLines={2}>{item.product.title}</Text><Text style={s.itemType}>{item.product.file_type}</Text><Text style={s.itemPrice}>${item.product.price}</Text></View>
            <TouchableOpacity onPress={() => removeItem(item.product.id)}><Text style={s.remove}>✕</Text></TouchableOpacity>
          </View>
        )} />
      <View style={s.summary}>
        <View style={s.row}><Text style={s.lbl}>Subtotal</Text><Text style={s.val}>${total().toFixed(2)}</Text></View>
        <View style={[s.row, s.totalRow]}><Text style={s.totalLbl}>Total</Text><Text style={s.totalVal}>${total().toFixed(2)}</Text></View>
        <TouchableOpacity onPress={() => router.push('/checkout')} style={s.checkoutBtn}>
          <LinearGradient colors={[Colors.primary, Colors.accent]} style={s.checkoutGrad}><Text style={s.checkoutText}>Proceed to Checkout</Text></LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  empty: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center', padding: Spacing.lg },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary, marginTop: Spacing.md },
  browseBtn: { marginTop: Spacing.xl, backgroundColor: Colors.primary, borderRadius: Radius.md, paddingHorizontal: 24, paddingVertical: 12 },
  browseBtnText: { color: '#fff', fontWeight: '700' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.lg, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary }, clear: { color: Colors.error, fontWeight: '600' },
  list: { padding: Spacing.lg, gap: Spacing.md },
  item: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.md, gap: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  thumb: { width: 80, height: 80, borderRadius: Radius.md },
  info: { flex: 1 }, itemTitle: { color: Colors.textPrimary, fontWeight: '600', fontSize: 14 },
  itemType: { color: Colors.textMuted, fontSize: 12, marginTop: 4 },
  itemPrice: { color: Colors.primary, fontWeight: '800', fontSize: 16, marginTop: 8 },
  remove: { color: Colors.textMuted, fontSize: 18, padding: 4 },
  summary: { backgroundColor: Colors.surface, padding: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.sm },
  lbl: { color: Colors.textSecondary }, val: { color: Colors.textPrimary, fontWeight: '600' },
  totalRow: { borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: Spacing.sm, marginTop: Spacing.sm },
  totalLbl: { color: Colors.textPrimary, fontWeight: '800', fontSize: 18 },
  totalVal: { color: Colors.primary, fontWeight: '800', fontSize: 18 },
  checkoutBtn: { borderRadius: Radius.md, overflow: 'hidden', marginTop: Spacing.md },
  checkoutGrad: { padding: Spacing.md, alignItems: 'center' },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
