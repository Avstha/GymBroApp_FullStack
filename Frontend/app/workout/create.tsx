import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Logo from '../components/Logo';
import BottomNav from '../components/BottomNav';
import BASE_IP from '@/BASE_IP';

export default function CreateWorkout() {
const router = useRouter();
const [title, setTitle] = useState('');
const [details, setDetails] = useState('');


const createWorkout = () => {
fetch(`${BASE_IP}/api/workouts/`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ title, details })
}).then(() => router.push('/'));
};


return (
<View style={{ flex: 1, backgroundColor: 'black', padding: 20,  display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
<Logo />
<TextInput placeholder="Enter Title" value={title} onChangeText={setTitle} placeholderTextColor="#777" style={{ backgroundColor: '#111', color: 'white', padding: 15, borderRadius: 10, marginBottom: 20 }} />
<TextInput placeholder="Enter Details" value={details} onChangeText={setDetails} placeholderTextColor="#777" multiline style={{ backgroundColor: '#111', color: 'white', padding: 15, borderRadius: 10, height: 150 }} />
<TouchableOpacity onPress={createWorkout} style={{ backgroundColor: 'yellow', padding: 15, borderRadius: 10, marginTop: 20 }}>
<Text style={{ color: 'black', fontSize: 18, textAlign: 'center' }}>Save</Text>
</TouchableOpacity>
<BottomNav />
</View>
);
}