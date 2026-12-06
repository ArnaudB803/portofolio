const lierCoordinaten = [51.1313, 4.5704];

const kaart = L.map("kaart").setView(lierCoordinaten, 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

const abIcoon = L.icon({
  iconUrl: "assets/images/LogoPin.svg",
  iconSize: [64, 64],
  iconAnchor: [32, 32],
  popupAnchor: [0, -32]
});

const marker = L.marker(lierCoordinaten, {
  icon: abIcoon,
  alt: "AB-icoon op de kaart bij Lier",
  title: "Arnaud Boydens - Lier"
}).addTo(kaart);

marker.bindPopup("Lier, België").openPopup();