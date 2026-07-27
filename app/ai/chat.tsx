import { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, Keyboard } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { sendChatMessage, ChatMessage } from '../../services/aiService';
import { Spacing, Radius } from '../../constants/theme';
import { useColors } from '../../hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AIChatScreen() {
  const Colors = useColors();
  const s = createStyles(Colors);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hi! I'm your DigiStore AI assistant powered by Gemini. I can help you find products, answer questions, and give personalized recommendations. What are you looking for? 🛍️" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList>(null);
  const insets = useSafeAreaInsets();

  const send = async () => {
    if (!input.trim() || loading) return;
    Keyboard.dismiss();
    if (!input.trim() || loading) return;
    const userMsg: ChatMessage = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages); setInput(''); setLoading(true);
    try {
      const res = await sendChatMessage(newMessages);
      setMessages([...newMessages, { role: 'assistant', content: res.message }]);
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: 'Sorry, I had trouble connecting. Please try again.' }]);
    } finally {
      setLoading(false);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={80}>
      <LinearGradient colors={[Colors.surface, Colors.background]} style={s.header}>
        <TouchableOpacity onPress={() => router.back()}><Text style={s.back}>←</Text></TouchableOpacity>
        <View style={s.headerCenter}>
          <LinearGradient colors={[Colors.primary, Colors.accent]} style={s.avatar}><Text style={{ fontSize: 18 }}>✨</Text></LinearGradient>
          <View><Text style={s.headerTitle}>AI Assistant</Text><Text style={s.headerSub}>Powered by Gemini</Text></View>
        </View>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <FlatList ref={listRef} data={messages} keyExtractor={(_, i) => String(i)} contentContainerStyle={s.msgList}
        onContentSizeChange={() => listRef.current?.scrollToEnd()}
        renderItem={({ item }) => (
          <View style={[s.bubble, item.role === 'user' ? s.userBubble : s.aiBubble]}>
            {item.role === 'assistant' && <LinearGradient colors={[Colors.primary, Colors.accent]} style={s.miniAvatar}><Text style={{ fontSize: 10 }}>✨</Text></LinearGradient>}
            <View style={[s.bubbleContent, item.role === 'user' ? s.userContent : s.aiContent]}>
              <Text style={s.bubbleText}>{item.content}</Text>
            </View>
          </View>
        )} />

      {loading && <View style={s.typing}><ActivityIndicator size="small" color={Colors.primary} /><Text style={s.typingText}>AI is thinking...</Text></View>}

  <View style={[s.inputRow, { paddingBottom: insets.bottom + 10 }]}>
  <TextInput 
    style={s.input} 
    placeholder="Ask me anything..." 
    placeholderTextColor={Colors.textMuted} 
    value={input} 
    onChangeText={setInput} 
    multiline 
    maxLength={500}
    blurOnSubmit={true}
    onSubmitEditing={() => { send(); Keyboard.dismiss(); }}
  />
  <TouchableOpacity onPress={() => { send(); Keyboard.dismiss(); }} disabled={!input.trim() || loading}>
    <LinearGradient colors={input.trim() ? [Colors.primary, Colors.accent] : [Colors.border, Colors.border]} style={s.sendBtn}>
      <Text style={s.sendIcon}>↑</Text>
    </LinearGradient>
  </TouchableOpacity>
</View>
    </KeyboardAvoidingView>
  );
}
const createStyles = (Colors: any) => StyleSheet.create({
container: { flex: 1, backgroundColor: Colors.background, paddingBottom: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.lg, paddingTop: 60 },
  back: { color: Colors.primary, fontSize: 24, fontWeight: '700', width: 40 },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  avatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: Colors.textPrimary, fontWeight: '700', fontSize: 16 }, headerSub: { color: Colors.textMuted, fontSize: 11 },
  msgList: { padding: Spacing.md, gap: Spacing.md, paddingBottom: Spacing.lg },
  bubble: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  userBubble: { justifyContent: 'flex-end' }, aiBubble: { justifyContent: 'flex-start' },
  miniAvatar: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  bubbleContent: { maxWidth: '78%', borderRadius: Radius.lg, padding: Spacing.md },
  userContent: { backgroundColor: Colors.primary }, aiContent: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
  bubbleText: { color: Colors.textPrimary, fontSize: 15, lineHeight: 22 },
  typing: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: Spacing.lg, paddingBottom: 8 },
  typingText: { color: Colors.textMuted, fontSize: 12 },
inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.sm, padding: Spacing.md, paddingBottom: 40, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.surface },
  input: { flex: 1, backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg, padding: Spacing.md, color: Colors.textPrimary, fontSize: 15, maxHeight: 120 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  sendIcon: { color: '#fff', fontSize: 20, fontWeight: '700' },
});
