import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";

export default function MapViewScreen() {

const [location, setLocation] = useState(null);

useEffect(() => {

(async () => {

let { status } = await Location.requestForegroundPermissionsAsync();

if (status !== "granted") {
return;
}

let loc = await Location.getCurrentPositionAsync({});
setLocation(loc.coords);

})();

}, []);

if (!location) {
return null;
}

return (

<View style={styles.container}>

<MapView
style={styles.map}
initialRegion={{
latitude: location.latitude,
longitude: location.longitude,
latitudeDelta: 0.01,
longitudeDelta: 0.01
}}
>

<Marker
coordinate={{
latitude: location.latitude,
longitude: location.longitude
}}
title="You are here"
/>

</MapView>

</View>

);
}

const styles = StyleSheet.create({

container:{
flex:1
},

map:{
width:"100%",
height:"100%"
}

});
