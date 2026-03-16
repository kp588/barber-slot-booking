import React,{useState} from "react";
import {View,Text,TextInput,Button,StyleSheet} from "react-native";
import * as Location from "expo-location";
import {collection,addDoc} from "firebase/firestore";
import {db} from "../services/firebase";

export default function AddShop(){

const [name,setName] = useState("");
const [phone,setPhone] = useState("");

async function saveShop(){

const loc = await Location.getCurrentPositionAsync({});

await addDoc(collection(db,"shops"),{
name:name,
phone:phone,
lat:loc.coords.latitude,
lon:loc.coords.longitude
});

alert("Shop Added Successfully");

}

return(

<View style={styles.container}>

<Text style={styles.title}>Add Barber Shop</Text>

<TextInput
placeholder="Shop Name"
value={name}
onChangeText={setName}
style={styles.input}
/>

<TextInput
placeholder="Phone Number"
value={phone}
onChangeText={setPhone}
style={styles.input}
/>

<Button title="Save Shop" onPress={saveShop}/>

</View>

)

}

const styles = StyleSheet.create({
container:{padding:20},
title:{fontSize:22,fontWeight:"bold"},
input:{
borderWidth:1,
padding:10,
marginVertical:10
}
});
