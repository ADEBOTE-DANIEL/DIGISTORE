import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { getProduct, Product } from '../../services/productService';
import { useCartStore } from '../../store/cartStore';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';

export default function ProductDetailScreen() {
const Colors = useColors();
const s = createStyles(Colors);
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addItem, items } = useCartStore();
  const inCart = items.some((i) => i.product.id === Number(id));

  useEffect(() => { getProduct(Number(id)).then(setProduct).finally(() => setLoading(false)); }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    if (inCart) { router.push('/tabs/cart'); return; }
    addItem(product);
    Alert.alert('Added!', `${product.title} added to cart.`, [
      { text: 'Continue', style: 'cancel' },
      { text: 'View Cart', onPress: () => router.push('/tabs/cart') },
    ]);
  };

  if (loading) return <View style={s.centered}><ActivityIndicator size="large" color={Colors.primary} /></View>;
  if (!product) return <View style={s.centered}><Text style={s.errorText}>Product not found</Text></View>;

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.hero}>
          <Image source={{ uri: product.thumbnail }} style={s.heroImg} contentFit="cover" />
          <LinearGradient colors={['transparent', Colors.background]} style={s.heroGrad} />
          <TouchableOpacity style={s.back} onPress={() => router.back()}><Text style={s.backText}>←</Text></TouchableOpacity>
        </View>
        <View style={s.content}>
          <View style={s.catBadge}><Text style={s.catText}>{product.category?.name}</Text></View>
          <Text style={s.title}>{product.title}</Text>
          <View style={s.stats}>
            <View style={s.stat}><Text style={s.statVal}>⭐ {product.rating}</Text><Text style={s.statLbl}>{product.review_count} reviews</Text></View>
            <View style={s.statDivider} />
            <View style={s.stat}><Text style={s.statVal}>📁 {product.file_type}</Text><Text style={s.statLbl}>{product.file_size}</Text></View>
            <View style={s.statDivider} />
            <View style={s.stat}><Text style={s.statVal}>💰 ${product.price}</Text><Text style={s.statLbl}>One-time</Text></View>
          </View>
          <Text style={s.sectionTitle}>About this product</Text>
          <Text style={s.desc}>{product.description}</Text>
          {product.tags?.length > 0 && (
            <><Text style={s.sectionTitle}>Tags</Text>
            <View style={s.tags}>{product.tags.map((t) => <View key={t} style={s.tag}><Text style={s.tagText}>{t}</Text></View>)}</View></>
          )}
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>
      <View style={s.buyBar}>
        <View><Text style={s.priceLabel}>Price</Text><Text style={s.price}>${product.price}</Text></View>
        <TouchableOpacity style={s.buyBtn} onPress={handleAddToCart}>
          <LinearGradient colors={inCart ? [Colors.success, Colors.success] : [Colors.primary, Colors.accent]} style={s.buyGrad}>
            <Text style={s.buyText}>{inCart ? '✓ Go to Cart' : '🛒 Add to Cart'}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: Colors.textSecondary, fontSize: 16 },
  hero: { height: 280, position: 'relative' }, heroImg: { width: '100%', height: '100%' },
  heroGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 120 },
  back: { position: 'absolute', top: 50, left: Spacing.lg, backgroundColor: 'rgba(0,0,0,0.5)', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  backText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  content: { padding: Spacing.lg },
  catBadge: { alignSelf: 'flex-start', backgroundColor: `${Colors.primary}20`, borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 4, marginBottom: Spacing.sm, borderWidth: 1, borderColor: `${Colors.primary}40` },
  catText: { color: Colors.primary, fontSize: 12, fontWeight: '700' },
  title: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary, marginBottom: Spacing.lg, lineHeight: 32 },
  stats: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.lg, borderWidth: 1, borderColor: Colors.border },
  stat: { flex: 1, alignItems: 'center' }, statVal: { color: Colors.textPrimary, fontWeight: '700', fontSize: 14 }, statLbl: { color: Colors.textMuted, fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: Colors.border },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.sm, marginTop: Spacing.md },
  desc: { color: Colors.textSecondary, lineHeight: 24, fontSize: 15 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: Colors.surfaceElevated, borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: Colors.border },
  tagText: { color: Colors.textSecondary, fontSize: 12 },
  buyBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.surface, padding: Spacing.md, paddingBottom: 30, borderTopWidth: 1, borderTopColor: Colors.border },
  priceLabel: { color: Colors.textMuted, fontSize: 12 }, price: { color: Colors.primary, fontSize: 24, fontWeight: '800' },
  buyBtn: { flex: 2, borderRadius: Radius.md, overflow: 'hidden' }, buyGrad: { padding: Spacing.md, alignItems: 'center' },
  buyText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
