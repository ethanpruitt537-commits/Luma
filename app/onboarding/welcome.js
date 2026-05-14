import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 20 }}>
        Welcome to Luma
      </Text>

      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 40 }}>
        Your personal AI companion for habits, planning, and growth.
      </Text>

      <TouchableOpacity
        onPress={() => router.push('/onboarding/name')}
        style={{
          backgroundColor: '#4A90E2',
          paddingVertical: 14,
          paddingHorizontal: 30,
          borderRadius: 10
        }}
      >
        <Text style={{ color: 'white', fontSize: 18 }}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
