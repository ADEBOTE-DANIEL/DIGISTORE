import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useCartStore } from '../../store/cartStore';
import { createPaymentIntent, confirmPaymentBackend } from '../../services/paymentService';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';
import { useStripe } from '@stripe/stripe-react-native';

export default function CheckoutScreen() {
  const Colors = useColors();
const s = createStyles(Colors);
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const { items, total, clearCart } = useCartStore();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

 useEffect(() => {
    (async () => {
      try {
        const orderItems = items.map((i) => ({ product_id: i.product.id, quantity: i.quantity }));
        const data = await createPaymentIntent(orderItems);
        setClientSecret(data.client_secret);
        setPaymentIntentId(data.payment_intent_id);

        await initPaymentSheet({
          merchantDisplayName: 'DigiStore',
          paymentIntentClientSecret: data.client_secret,
          defaultBillingDetails: { name: '' },
        });
      } catch {
        Alert.alert('Error', 'Could not initialize payment.');
        router.back();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handlePay = async () => {
    if (!clientSecret || !paymentIntentId) return;
    setPaying(true);
    try {
      const { error } = await presentPaymentSheet();
      if (error) {
        Alert.alert('Payment Failed', error.message);
        return;
      }
      await confirmPaymentBackend({ payment_intent_id: paymentIntentId, order_id: 0 });
      clearCart();
      Alert.alert('🎉 Success!', 'Your products are ready to download.', [
        { text: 'View Orders', onPress: () => router.replace('/tabs/orders') },
      ]);
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Payment processing failed.');
    } finally {
      setPaying(false);
    }
  };

  if (loading) return <View style={s.centered}><ActivityIndicator size="large" color={Colors.primary} /><Text style={s.loadingText}>Preparing checkout...</Text></View>;

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()}><Text style={s.back}>← Back</Text></TouchableOpacity>
        <Text style={s.title}>Checkout</Text>
        <View style={{ width: 60 }} />
      </View>
      <View style={s.section}>
        <Text style={s.sectionTitle}>Order Summary</Text>
        {items.map((item) => (
          <View key={item.product.id} style={s.orderItem}>
            <Text style={s.itemName} numberOfLines={1}>{item.product.title}</Text>
            <Text style={s.itemPrice}>${item.product.price}</Text>
          </View>
        ))}
      </View>
      <View style={s.totalRow}><Text style={s.totalLabel}>Total</Text><Text style={s.totalAmt}>${total().toFixed(2)}</Text></View>
      <View style={s.secureNote}><Text style={s.secureText}>🔒 Payments secured by Stripe. Card details never stored on our servers.</Text></View>
      <TouchableOpacity onPress={handlePay} disabled={paying} style={s.payBtn}>
        <LinearGradient colors={[Colors.primary, Colors.accent]} style={s.payGrad}>
          {paying ? <ActivityIndicator color="#fff" /> : <Text style={s.payText}>Pay ${total().toFixed(2)}</Text>}
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}
const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: Spacing.lg, paddingTop: 60 },
  centered: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center', gap: 12 },
  loadingText: { color: Colors.textSecondary },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xl },
  back: { color: Colors.primary, fontSize: 16, fontWeight: '600' }, title: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary },
  section: { backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.sm },
  orderItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  itemName: { color: Colors.textSecondary, flex: 1, marginRight: 8 }, itemPrice: { color: Colors.textPrimary, fontWeight: '700' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', padding: Spacing.md, marginBottom: Spacing.md },
  totalLabel: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary }, totalAmt: { fontSize: 24, fontWeight: '800', color: Colors.primary },
  secureNote: { backgroundColor: '#06B6D410', borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.xl },
  secureText: { color: Colors.accent, fontSize: 12, textAlign: 'center' },
  payBtn: { borderRadius: Radius.lg, overflow: 'hidden' }, payGrad: { padding: Spacing.lg, alignItems: 'center' },
  payText: { color: '#fff', fontSize: 18, fontWeight: '800' },
});
