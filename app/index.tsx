import React from "react";
import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet
} from "react-native";
import { useEffect } from "react";
import { getUserLocation } from "../services/location";

export default function HomeScreen() {
useEffect(() => {

  getUserLocation().then((loc)=>{
    console.log("User Location:", loc);
  });

}, []);
return (

<View style={styles.container}>

<Text style={styles.title}>Barber Slot Booking</Text>

<TextInput
style={styles.input}
placeholder="Enter Phone Number"
/>

<TextInput
style={styles.input}
placeholder="Enter Password"
secureTextEntry
/>

<TouchableOpacity style={styles.button}>
<Text style={styles.buttonText}>Login</Text>
</TouchableOpacity>

</View>

);
}

const styles = StyleSheet.create({

container:{
flex:1,
padding:20,
paddingTop:80,
backgroundColor:"#fff",
justifyContent:"center"
},

title:{
fontSize:28,
fontWeight:"bold",
textAlign:"center",
marginBottom:40
},

input:{
borderWidth:1,
borderColor:"#ccc",
padding:14,
borderRadius:10,
marginBottom:15
},

button:{
backgroundColor:"#000",
padding:16,
borderRadius:10
},

buttonText:{
color:"#fff",
textAlign:"center",
fontSize:18
}

});
