import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';


const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';


export default function BottomNav() {
const router = useRouter();
return (
<View style={{ flexDirection: 'row', justifyContent: 'space-around', padding: 15, backgroundColor: '#000' }}>

    <TouchableOpacity onPress={() => router.push('/timer')}>
        <Image source={require('../../assets/timer.svg')} style={{ width: 30, height: 30, marginTop: 10 }} />
    </TouchableOpacity>

    <TouchableOpacity onPress={() => router.push('/') }>
        <Image source={require('../../assets/home.svg')} style={{ width: 30, height: 30, marginTop: 10 }} />
    </TouchableOpacity>

    <TouchableOpacity onPress={() => router.push('/workout/create')}>
        <Image source={require('../../assets/add.svg')} style={{ width: 30, height: 30, marginTop: 10 }} />
    </TouchableOpacity>

</View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0553',
  },
});