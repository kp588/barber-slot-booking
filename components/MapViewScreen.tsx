import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { getUserLocation } from "../services/location";
import { getNearbyBarbers } from "../services/osmPlaces";
import {collection,getDocs} from "firebase/firestore";
import {db} from "../services/firebase";
export default function MapViewScreen() {

const [location,setLocation] = useState(null);
const [shops,setShops] = useState([]);

useEffect(()=>{

async function loadData(){

const loc = await getUserLocation();

if(!loc) return;

setLocation(loc);
const snapshot = await getDocs(collection(db,"shops"));

const firebaseShops = snapshot.docs.map(doc=>doc.data());
const data = await getNearbyBarbers(loc.latitude, loc.longitude);

const snapshot = await getDocs(collection(db,"shops"));
const firebaseShops = snapshot.docs.map(doc=>doc.data());

setShops([...data, ...firebaseShops]);

setShops(data);

}

loadData();

},[]);

if(!location) return null;

return (

<View style={styles.container}>

<MapView
style={styles.map}
initialRegion={{
latitude: location.latitude,
longitude: location.longitude,
longitudeDelta:0.01,
latitudeDelta:0.005,
longitudeDelta:0.005
}}
>
{shops.map((shop,index)=>(
<Marker
key={index}
coordinate={{
latitude:shop.lat,
longitude:shop.lon
}}
title={shop.name}
/>
))}

<Marker
coordinate={{
latitude: location.latitude,
longitude: location.longitude
}}
title="You are here"
/>

{shops.map((shop)=>{

const lat = shop.lat;
const lon = shop.lon;

if(!lat || !lon) return null;

return(
<Marker
key={shop.id}
coordinate={{
latitude: lat,
longitude: lon
}}
title={shop.tags?.name || "Barber Shop"}
/>
);

})}

</MapView>

</View>

);

}

const styles = StyleSheet.create({

container:{
height:300
},

map:{
flex:1
}

});
