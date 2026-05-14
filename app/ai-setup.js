import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function AISetup() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20 }}>
        Meet your AI companion
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 40 }}>
        Luma will help you build habits, plan your days, and stay on track.
      </Text>

      <TouchableOpacity
        onPress={() => router.push('/')}
        style={{
          backgroundColor: '#4A90E2',
          paddingVertical: 14,
          borderRadius: 10,
          alignItems: 'center'
        }}
      >
        <Text style={{ color: 'white', fontSize: 18 }}>Finish Setup</Text>
      </TouchableOpacity>
    </View>
  );
}
