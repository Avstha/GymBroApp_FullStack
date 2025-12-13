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
<View style={{ flex: 1, display:'flex', flexDirection:'column', justifyContent:'space-between', backgroundColor: 'black', padding: 10}}>
    <Logo />
    <Text style={{ color: 'white', fontSize: 40, textAlign: 'center', marginVertical: 40 }}>{format(seconds)}</Text>

    <View style={{ display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'center', gap:8 }}>
        <TouchableOpacity onPress={start} style={{display:'flex', backgroundColor: 'green', padding: 10, borderRadius: 10 }}>
            <Text style={{ textAlign: 'center', fontSize: 20 }}>Start</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={pause} style={{display:'flex', backgroundColor: 'yellow', padding: 9, borderRadius: 10 }}>
            <Text style={{ textAlign: 'center', fontSize: 20 }}>Pause</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={reset} style={{display:'flex', backgroundColor: 'red', padding: 9, borderRadius: 10 }}>
            <Text style={{ textAlign: 'center', fontSize: 20 }}>Reset</Text>
        </TouchableOpacity>
    </View>

    <BottomNav />
</View>
);
}