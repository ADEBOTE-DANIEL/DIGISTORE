import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';

export default function PrivacyScreen() {
  const Colors = useColors();
  const s = createStyles(Colors);

  const sections = [
    {
      title: '🔒 Data We Collect',
      content: 'We collect your email address, name, and purchase history to provide our services. We never sell your personal data to third parties.',
    },
    {
      title: '💳 Payment Security',
      content: 'All payments are processed securely by Stripe. We never store your card details on our servers. Stripe is PCI-DSS compliant.',
    },
    {
      title: '🤖 AI & Your Data',
      content: 'Our AI assistant (powered by Groq) uses your purchase history only to improve recommendations. Conversations are not stored permanently.',
    },
    {
      title: '📦 Your Downloads',
      content: 'Download links are time-limited and signed. Only you can access your purchased products. Links expire after 1 hour for security.',
    },
    {
      title: '🗑 Delete Your Data',
      content: 'You can request deletion of your account and all associated data at any time by contacting our support team.',
    },
  ];

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <Text style={s.title}>Privacy & Security</Text>
      <Text style={s.subtitle}>How we protect your data</Text>

      {sections.map((section) => (
        <View key={section.title} style={s.card}>
          <Text style={s.cardTitle}>{section.title}</Text>
          <Text style={s.cardContent}>{section.content}</Text>
        </View>
      ))}

      <View style={s.footer}>
        <Text style={s.footerText}>Last updated: August 2026</Text>
        <Text style={s.footerText}>Contact: dannyadebote16@gmail.com</Text>
      </View>
    </ScrollView>
  );
}

const createStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingTop: 60, gap: Spacing.md },
  title: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: Spacing.md },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.sm },
  cardContent: { color: Colors.textSecondary, lineHeight: 22, fontSize: 14 },
  footer: { marginTop: Spacing.md, gap: 4, paddingBottom: Spacing.xl },
  footerText: { color: Colors.textMuted, fontSize: 12, textAlign: 'center' },
});