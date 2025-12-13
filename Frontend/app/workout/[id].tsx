import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Logo from '../components/Logo';
import BottomNav from '../components/BottomNav';
import BASE_IP from '@/BASE_IP';
export default function ViewWorkout() {
const { id } = useLocalSearchParams();
const router = useRouter();
const [workout, setWorkout] = useState(null);


useEffect(() => {
fetch(`${BASE_IP}/api/workouts/${id}/`)
.then(res => res.json())
.then(data => setWorkout(data));
}, []);


if (!workout) {
return <Text style={{ color: 'white' }}>Loading...</Text>;
}


return (
<View style={{ flex: 1, backgroundColor: 'black',  display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
<Logo />
<View style={{ padding: 20 }}>
<Text style={{ color: 'white', fontSize: 26, marginBottom: 10 }}>{workout.title}</Text>
<Text style={{ color: 'white', fontSize: 18 }}>{workout.details}</Text>


<TouchableOpacity
onPress={() => router.push(`/workout/edit/${id}`)}
style={{ backgroundColor: 'white', padding: 15, borderRadius: 10, marginTop: 30 }}>
<Text style={{ color: 'black', fontSize: 18, textAlign: 'center' }}>Edit Workout</Text>
</TouchableOpacity>
</View>
<BottomNav />
</View>
);
}