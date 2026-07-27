import { View, ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { useColors } from '../hooks/useColors';

export default function Index() {
  const Colors = useColors();
  const { isAuthenticated, isLoading } = useAuthStore();
  if (isLoading) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background }}>
      <ActivityIndicator color={Colors.primary} size="large" />
    </View>
  );
  return isAuthenticated ? <Redirect href="/tabs" /> : <Redirect href="/auth/login" />;
}
