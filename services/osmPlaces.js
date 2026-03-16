export async function getNearbyBarbers(lat, lon){

const radius = 10000;

const query = `
[out:json];
(
node["shop"="hairdresser"](around:${radius},${lat},${lon});
node["amenity"="barber"](around:${radius},${lat},${lon});
node["shop"="beauty"](around:${radius},${lat},${lon});
node["shop"="cosmetics"](around:${radius},${lat},${lon});
);
out body;
`;

const url = "https://overpass-api.de/api/interpreter";

const res = await fetch(url,{
method:"POST",
body:query
});

const data = await res.json();

if(!data.elements) return [];

return data.elements;

}
