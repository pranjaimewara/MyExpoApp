import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function PaymentRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Navigate to the Payment screen in the Stack
    router.push('/screens/Payment');
  }, [router]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}

