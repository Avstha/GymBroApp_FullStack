import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
export default function BottomNav() {
const router = useRouter();
return (
<View style={{ flexDirection: 'row', justifyContent: 'space-around', padding: 15, backgroundColor: '#000' }}>
<TouchableOpacity onPress={() => router.push('/timer')}>
<Text style={{ color: 'white', fontSize: 18 }}>Timer</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => router.push('/') }>
<Text style={{ color: 'white', fontSize: 18 }}>Home</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => router.push('/workout/create')}>
<Text style={{ color: 'white', fontSize: 18 }}>Add</Text>
</TouchableOpacity>
</View>
);
}