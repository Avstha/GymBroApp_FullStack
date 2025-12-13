import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Logo from '../../components/Logo';
import BottomNav from '../../components/BottomNav';
import BASE_IP from '@/BASE_IP';
export default function EditWorkout() {
const { id } = useLocalSearchParams();
const router = useRouter();
const [title, setTitle] = useState('');
const [details, setDetails] = useState('');


useEffect(() => {
fetch(`${BASE_IP}/api/workouts/${id}/`)
.then(res => res.json())
.then(data => {
setTitle(data.title);
setDetails(data.details);
});
}, []);


const updateWorkout = () => {
fetch(`${BASE_IP}/api/workouts/${id}/`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ title, details })
}).then(() => router.push(`/workout/${id}`));
};


return (
<View style={{ flex: 1, backgroundColor: 'black', padding: 20, display:'flex', flexDirection:'column', justifyContent:'space-between',  }}>
<Logo />
<TextInput value={title} onChangeText={setTitle} placeholder="Enter Title" placeholderTextColor="#777" style={{ backgroundColor: '#111', color: 'white', padding: 15, borderRadius: 10, marginBottom: 20 }} />
<TextInput value={details} onChangeText={setDetails} placeholder="Enter Details" placeholderTextColor="#777" multiline style={{ backgroundColor: '#111', color: 'white', padding: 15, borderRadius: 10, height: 150 }} />
<TouchableOpacity onPress={updateWorkout} style={{ backgroundColor: 'white', padding: 15, borderRadius: 10, marginTop: 20 }}>
<Text style={{ color: 'black', fontSize: 18, textAlign: 'center' }}>Save</Text>
</TouchableOpacity>
<BottomNav />
</View>
);
}