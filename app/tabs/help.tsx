import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';

export default function HelpScreen() {
  const Colors = useColors();
  const s = createStyles(Colors);

  const faqs = [
    {
      q: 'How do I download my purchased products?',
      a: 'Go to Orders tab, find your paid order and tap the Download button. The link is valid for 1 hour.',
    },
    {
      q: 'What payment methods are accepted?',
      a: 'We accept all major credit and debit cards via Stripe. Cash App and Amazon Pay are also supported.',
    },
    {
      q: 'Can I get a refund?',
      a: 'Refunds are available within 7 days of purchase if the product is defective or not as described. Contact support.',
    },
    {
      q: 'How does the AI assistant work?',
      a: 'Our AI is powered by Groq (Llama 3.3). It knows our product catalog and can help you find the right product.',
    },
    {
      q: 'My download link expired, what do I do?',
      a: 'Go to Orders and tap Download again — a new link will be generated automatically.',
    },
    {
      q: 'How do I contact support?',
      a: 'Email us at support@digistore.com or use the button below.',
    },
  ];

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <Text style={s.title}>Help & Support</Text>
      <Text style={s.subtitle}>Frequently asked questions</Text>

      {faqs.map((faq, i) => (
        <View key={i} style={s.card}>
          <Text style={s.question}>{faq.q}</Text>
          <Text style={s.answer}>{faq.a}</Text>
        </View>
      ))}

      <TouchableOpacity style={s.contactBtn} onPress={() => Linking.openURL('mailto:dannyadebote16@gmail.com')}>
        <Text style={s.contactText}>📧 Email Support</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingTop: 60, gap: Spacing.md, paddingBottom: Spacing.xxl },
  title: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: Spacing.md },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  question: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.sm },
  answer: { color: Colors.textSecondary, lineHeight: 22, fontSize: 14 },
  contactBtn: { backgroundColor: Colors.primary, borderRadius: Radius.lg, padding: Spacing.md, alignItems: 'center', marginTop: Spacing.md },
  contactText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});