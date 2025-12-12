import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Logo from './components/Logo';
import BottomNav from './components/BottomNav';
export default function Timer() {
const [seconds, setSeconds] = useState(0);
const interval = useRef(null);


const start = () => {
if (interval.current) return;
interval.current = setInterval(() => setSeconds(s => s + 1), 1000);
};


const pause = () => {
clearInterval(interval.current);
interval.current = null;
};


const reset = () => {
pause();
setSeconds(0);
};


const format = (s) => {
const h = Math.floor(s / 3600);
const m = Math.floor((s % 3600) / 60);
const sec = s % 60;
return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
};


return (
<View style={{ flex: 1, backgroundColor: 'black', padding: 20 }}>
<Logo />
<Text style={{ color: 'white', fontSize: 40, textAlign: 'center', marginVertical: 40 }}>{format(seconds)}</Text>


<TouchableOpacity onPress={start} style={{ backgroundColor: 'white', padding: 15, marginBottom: 10, borderRadius: 10 }}>
<Text style={{ textAlign: 'center', fontSize: 20 }}>Start</Text>
</TouchableOpacity>
<TouchableOpacity onPress={pause} style={{ backgroundColor: 'white', padding: 15, marginBottom: 10, borderRadius: 10 }}>
<Text style={{ textAlign: 'center', fontSize: 20 }}>Pause</Text>
</TouchableOpacity>
<TouchableOpacity onPress={reset} style={{ backgroundColor: 'white', padding: 15, borderRadius: 10 }}>
<Text style={{ textAlign: 'center', fontSize: 20 }}>Reset</Text>
</TouchableOpacity>


<BottomNav />
</View>
);
}