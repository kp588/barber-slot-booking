import * as Location from "expo-location";

export async function getUserLocation() {

const { status } = await Location.requestForegroundPermissionsAsync();

if (status !== "granted") {
console.log("Permission denied");
return null;
}

const location = await Location.getCurrentPositionAsync({});

return location.coords;

}
