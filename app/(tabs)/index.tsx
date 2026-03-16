import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Barber Slot Booking</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Phone Number"
        keyboardType="phone-pad"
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
    justifyContent:"center",
    padding:20,
    backgroundColor:"#fff"
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:30
  },

  input:{
    borderWidth:1,
    borderColor:"#ccc",
    padding:12,
    marginBottom:15,
    borderRadius:8
  },

  button:{
    backgroundColor:"#000",
    padding:15,
    borderRadius:8
  },

  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontSize:18
  }
});
