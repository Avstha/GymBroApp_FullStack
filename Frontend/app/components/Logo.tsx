import React from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';


export default function Logo() {
return (
<View style={{ padding: 20, alignItems: 'center' }}>
<Image source={require('../../assets/gymbro.png')} style={{ width: 100, height: 100, marginTop: 10 }} /> 
</View>
);
}
