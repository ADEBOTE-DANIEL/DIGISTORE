import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { searchProducts, Product } from '../../services/productService';
import { aiSearch } from '../../services/aiService';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';

export default function ExploreScreen() {
  const Colors = useColors();
  const s = createStyles(Colors);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'normal'|'ai'>('normal');

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try { setResults(mode === 'ai' ? await aiSearch(query) : await searchProducts(query)); }
    finally { setLoading(false); }
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Explore</Text>
      <View style={s.toggle}>
        {(['normal','ai'] as const).map((m) => (
          <TouchableOpacity key={m} style={[s.toggleBtn, mode===m && s.toggleActive]} onPress={() => setMode(m)}>
            <Text style={[s.toggleText, mode===m && s.toggleTextActive]}>{m==='normal' ? '🔍 Search' : '✨ AI Search'}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={s.bar}>
        <TextInput style={s.input} placeholder={mode==='ai' ? '"Python courses under $20"' : 'Search products...'} placeholderTextColor={Colors.textMuted} value={query} onChangeText={setQuery} onSubmitEditing={search} returnKeyType="search" />
        <TouchableOpacity style={s.searchBtn} onPress={search}><Text style={s.searchBtnText}>{mode==='ai'?'✨':'→'}</Text></TouchableOpacity>
      </View>
      {loading && <ActivityIndicator color={Colors.primary} style={{ marginTop: Spacing.xl }} />}
      <FlatList data={results} keyExtractor={(p) => String(p.id)} contentContainerStyle={s.list} numColumns={2} columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={s.card} onPress={() => router.push(`/product/${item.id}`)}>
            <Image source={{ uri: item.thumbnail }} style={s.cardImg} contentFit="cover" />
            <View style={s.cardInfo}><Text style={s.cardTitle} numberOfLines={2}>{item.title}</Text><Text style={s.cardPrice}>${item.price}</Text></View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={!loading && query ? <View style={s.empty}><Text style={s.emptyText}>No results found</Text></View> : null} />
    </View>
  );
}
const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: Spacing.lg, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary, marginBottom: Spacing.md },
  toggle: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: Radius.full, padding: 4, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  toggleBtn: { flex: 1, paddingVertical: 8, borderRadius: Radius.full, alignItems: 'center' },
  toggleActive: { backgroundColor: Colors.primary },
  toggleText: { color: Colors.textMuted, fontWeight: '600' }, toggleTextActive: { color: '#fff' },
  bar: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  input: { flex: 1, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, color: Colors.textPrimary, fontSize: 15 },
  searchBtn: { backgroundColor: Colors.primary, borderRadius: Radius.md, width: 50, justifyContent: 'center', alignItems: 'center' },
  searchBtnText: { color: '#fff', fontSize: 20 }, list: { gap: 12, paddingBottom: 20 },
  card: { flex: 1, backgroundColor: Colors.surface, borderRadius: Radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  cardImg: { width: '100%', height: 110 }, cardInfo: { padding: Spacing.sm },
  cardTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  cardPrice: { color: Colors.primary, fontWeight: '800', marginTop: 4 },
  empty: { alignItems: 'center', marginTop: Spacing.xxl }, emptyText: { color: Colors.textSecondary, fontSize: 16 },
});
