export async function getNearbyBarbers(lat, lon){

const url = `https://photon.komoot.io/api/?q=salon&lat=${lat}&lon=${lon}&limit=50`;

const res = await fetch(url);
const data = await res.json();

if(!data.features) return [];

const filtered = data.features.filter(place => {
const name = place.properties.name || "";
const type = place.properties.osm_value || "";

return (
name.toLowerCase().includes("salon") ||
name.toLowerCase().includes("barber") ||
type === "hairdresser"
);
});

return filtered.map((place)=>({
id: place.properties.osm_id,
lat: place.geometry.coordinates[1],
lon: place.geometry.coordinates[0],
tags:{
name: place.properties.name || "Barber Shop"
}
}));

}
