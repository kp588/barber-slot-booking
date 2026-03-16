import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import MapViewScreen from "../../components/MapViewScreen";
import { useEffect, useState } from "react";
import { getNearbyBarbers } from "../../services/overpassBarbers";
import { getUserLocation } from "../../services/location";
function getDistance(lat1, lon1, lat2, lon2){

const R = 6371;

const dLat = (lat2-lat1) * Math.PI/180;
const dLon = (lon2-lon1) * Math.PI/180;

const a =
Math.sin(dLat/2) * Math.sin(dLat/2) +
Math.cos(lat1*Math.PI/180) *
Math.cos(lat2*Math.PI/180) *
Math.sin(dLon/2) * Math.sin(dLon/2);

const c = 2 * Math.atan2(Math.sqrt(a),Math.sqrt(1-a));

return (R*c).toFixed(1);
}
export default function ExploreScreen() {
const [shops,setShops] = useState([]);
useEffect(()=>{

async function loadBarbers(){

const loc = await getUserLocation();

if(!loc) return;

const data = await getNearbyBarbers(loc.latitude, loc.longitude);

setShops(data);

}

loadBarbers();

},[]);

return (

<View style={{flex:1}}>

<MapViewScreen/>

<ScrollView style={styles.container}>

<Text style={styles.title}>Nearby Barbers</Text>

{shops.map((shop)=>(
<View key={shop.id} style={styles.card}>

<Text style={styles.shopName}>{shop.tags?.name || "Barber Shop"}</Text>
<Text>⭐ Rating: {shop.rating}</Text>
<Text>
📍 Distance: {getDistance(userLat,userLon,shop.lat,shop.lon)} km
</Text>

<TouchableOpacity style={styles.button}>
<Text style={styles.buttonText}>Book Slot</Text>
</TouchableOpacity>

</View>
))}

</ScrollView>

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#fff",
padding:20
},

title:{
fontSize:26,
fontWeight:"bold",
marginBottom:20
},

card:{
backgroundColor:"#f2f2f2",
padding:15,
borderRadius:10,
marginBottom:15
},

shopName:{
fontSize:18,
fontWeight:"bold",
marginBottom:5
},

button:{
backgroundColor:"#000",
padding:10,
borderRadius:8,
marginTop:10,
alignItems:"center"
},

buttonText:{
color:"#fff",
fontWeight:"bold"
}

});
