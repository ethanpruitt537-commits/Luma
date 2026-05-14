import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function NameScreen() {
  const router = useRouter();
  const [name, setName] = useState('');

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20 }}>
        What's your name?
      </Text>

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 12,
          borderRadius: 10,
          fontSize: 18,
          marginBottom: 30
        }}
      />

      <TouchableOpacity
        onPress={() => router.push('/onboarding/goals')}
        disabled={!name}
        style={{
          backgroundColor: name ? '#4A90E2' : '#999',
          paddingVertical: 14,
          borderRadius: 10,
          alignItems: 'center'
        }}
      >
        <Text style={{ color: 'white', fontSize: 18 }}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
