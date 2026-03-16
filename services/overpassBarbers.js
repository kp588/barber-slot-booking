export async function getNearbyBarbers(lat, lon) {

const radius = 5000;

const query = `
[out:json];
(
node["shop"="hairdresser"](around:${radius},${lat},${lon});
node["amenity"="barber"](around:${radius},${lat},${lon});
);
out;
`;

const response = await fetch(
"https://overpass-api.de/api/interpreter?data=" +
encodeURIComponent(query)
);

const data = await response.json();

if (!data.elements) return [];

return data.elements.map((place) => ({
id: place.id,
lat: place.lat,
lon: place.lon,
tags: {
name: place.tags?.name || "Barber Shop",
},
}));

}
