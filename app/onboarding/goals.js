import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const GOALS = [
  "Build better habits",
  "Plan my days",
  "Improve my health",
  "Reduce stress",
  "Stay organized"
];

export default function GoalsScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState([]);

  function toggleGoal(goal) {
    if (selected.includes(goal)) {
      setSelected(selected.filter(g => g !== goal));
    } else {
      setSelected([...selected, goal]);
    }
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20 }}>
        What are your goals?
      </Text>

      {GOALS.map(goal => (
        <TouchableOpacity
          key={goal}
          onPress={() => toggleGoal(goal)}
          style={{
            padding: 14,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: selected.includes(goal) ? '#4A90E2' : '#ccc',
            backgroundColor: selected.includes(goal) ? '#4A90E2' : 'white',
            marginBottom: 12
          }}
        >
          <Text style={{ fontSize: 18, color: selected.includes(goal) ? 'white' : 'black' }}>
            {goal}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        onPress={() => router.push('/onboarding/ai-setup')}
        disabled={selected.length === 0}
        style={{
          backgroundColor: selected.length > 0 ? '#4A90E2' : '#999',
          paddingVertical: 14,
          borderRadius: 10,
          alignItems: 'center',
          marginTop: 30
        }}
      >
        <Text style={{ color: 'white', fontSize: 18 }}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
