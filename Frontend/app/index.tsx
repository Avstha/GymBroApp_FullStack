import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Logo from './components/Logo';
import BottomNav from './components/BottomNav';
import { useRouter } from 'expo-router';
import BASE_IP from '@/BASE_IP';

export default function Home() {
const router = useRouter();
const [workouts, setWorkouts] = useState([]);

useEffect(() => {
fetch(`${BASE_IP}/api/workouts/`)
.then(res => res.json())
.then(data => setWorkouts(data));
}, []);

return (
<View style={{ flex: 1, backgroundColor: 'black' }}>
    <Logo />
    <Text style={{ color: 'white', fontSize: 22, textAlign: 'center', marginBottom: 20 }}>
        Welcome back, Let's start the workout
    </Text>
    <ScrollView>
        {workouts.map(w => (
        <TouchableOpacity key={w.id} onPress={() => router.push(`/workout/${w.id}`)} style={{ padding: 20, margin: 10, backgroundColor: '#111', borderRadius: 10 }}>
        <Text style={{ color: 'white', fontSize: 20 }}>{w.title}</Text>
        </TouchableOpacity>
        ))}
    </ScrollView>
    <BottomNav />
</View>
);
}