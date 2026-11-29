const lierCoordinaten = [51.1313, 4.5704];

const kaart = L.map("kaart").setView(lierCoordinaten, 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

const marker = L.marker(lierCoordinaten).addTo(kaart);
marker.bindPopup("Lier, België").openPopup();