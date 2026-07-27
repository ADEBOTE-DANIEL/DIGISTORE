import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useAuthStore } from '../../store/authStore';
import { getFeatured, getCategories, getProducts, Product, Category } from '../../services/productService';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';

export default function HomeScreen() {
 const Colors = useColors();
const s = createStyles(Colors);
  const user = useAuthStore((s) => s.user);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const [feat, cats, prods] = await Promise.all([getFeatured(), getCategories(), getProducts()]);
      setFeatured(feat); setCategories(cats); setProducts(prods.results);
    } finally { setLoading(false); setRefreshing(false); }
  };
  useEffect(() => { load(); }, []);

  if (loading) return <View style={s.centered}><ActivityIndicator size="large" color={Colors.primary} /></View>;

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor={Colors.primary} />}>
      <LinearGradient colors={[Colors.surface, Colors.background]} style={s.header}>
        <View><Text style={s.greeting}>Good day, {user?.first_name} 👋</Text><Text style={s.subtitle}>Discover premium digital products</Text></View>
        <TouchableOpacity style={s.aiBtn} onPress={() => router.push('/ai/chat')}>
          <LinearGradient colors={[Colors.primary, Colors.accent]} style={s.aiBtnGrad}><Text style={s.aiBtnText}>✨ AI</Text></LinearGradient>
        </TouchableOpacity>
      </LinearGradient>

      <Text style={s.sectionTitle}>⭐ Featured</Text>
      <FlatList data={featured} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.lg }}
        keyExtractor={(i) => String(i.id)} renderItem={({ item }) => (
          <TouchableOpacity style={s.featCard} onPress={() => router.push(`/product/${item.id}`)}>
            <Image source={{ uri: item.thumbnail }} style={s.featImage} contentFit="cover" />
            <LinearGradient colors={['transparent', '#000']} style={s.featOverlay}>
              <Text style={s.featTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={s.featPrice}>${item.price}</Text>
            </LinearGradient>
          </TouchableOpacity>
        )} />

      <Text style={s.sectionTitle}>📁 Categories</Text>
      <FlatList data={categories} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.lg }}
        keyExtractor={(i) => String(i.id)} renderItem={({ item }) => (
          <TouchableOpacity style={s.catChip}><Text>{item.icon}</Text><Text style={s.catName}>{item.name}</Text></TouchableOpacity>
        )} />

      <Text style={s.sectionTitle}>🛍 All Products</Text>
      <View style={s.grid}>
        {products.map((p) => (
          <TouchableOpacity key={p.id} style={s.card} onPress={() => router.push(`/product/${p.id}`)}>
            <Image source={{ uri: p.thumbnail }} style={s.cardImg} contentFit="cover" />
            <View style={s.cardInfo}>
              <Text style={s.cardTitle} numberOfLines={2}>{p.title}</Text>
              <View style={s.cardFooter}><Text style={s.cardPrice}>${p.price}</Text><Text style={s.cardRating}>⭐ {p.rating}</Text></View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.lg, paddingTop: 60 },
  greeting: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary },
  subtitle: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  aiBtn: { borderRadius: Radius.full, overflow: 'hidden' },
  aiBtnGrad: { paddingHorizontal: 16, paddingVertical: 10 },
  aiBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, paddingHorizontal: Spacing.lg, marginTop: Spacing.lg, marginBottom: Spacing.sm },
  featCard: { width: 220, height: 150, borderRadius: Radius.lg, overflow: 'hidden', marginRight: Spacing.md },
  featImage: { width: '100%', height: '100%' },
  featOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.sm },
  featTitle: { color: '#fff', fontWeight: '700', fontSize: 13 },
  featPrice: { color: Colors.accentLight, fontWeight: '800', fontSize: 14 },
  catChip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.full, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8 },
  catName: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.md, gap: 12 },
  card: { width: '47%', backgroundColor: Colors.surface, borderRadius: Radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  cardImg: { width: '100%', height: 120 },
  cardInfo: { padding: Spacing.sm },
  cardTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  cardPrice: { color: Colors.primary, fontWeight: '800', fontSize: 13 },
  cardRating: { color: Colors.textMuted, fontSize: 11 },
});
