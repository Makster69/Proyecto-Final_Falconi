import mapboxgl from "mapbox-gl";
import { antennas } from "../main";
mapboxgl.accessToken = "pk.eyJ1IjoiYW5kcmVzeGF2aWVyOTkiLCJhIjoiY20zbWUyMWdqMTFzZDJrcHhidjlhZjFwaCJ9.JxyJSYQBmQI77epaw4xUaQ";

const markersById: { [key: string]: mapboxgl.Marker } = {};

export function initMap(): void {
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center: [-79.88,-2.17],
    zoom: 10,});

  map.on("load", () => {
  antennas.forEach((antenna) => {
    const popup = new mapboxgl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 25
    }).setHTML(`
      <div style="font-size:13px; line-height:1.4">
        <b>${antenna.name}</b><br/>
        <b>Operator:</b> ${antenna.operator}<br/>
        <b>Type:</b> ${antenna.type}<br/>
        <b>Status:</b> ${antenna.status}<br/>
        <b>Power:</b> ${antenna.powerKw} kW<br/>
        <b>Neighborhood:</b> ${antenna.neighborhood}
      </div>
    `);

    let marker = new mapboxgl.Marker()
      .setLngLat([antenna.longitude,antenna.latitude])
      .setPopup(popup) 
      .addTo(map);

    const markerElement = marker.getElement();

    markerElement.addEventListener("mouseenter", () => {
      popup.addTo(map);
    });

    markerElement.addEventListener("mouseleave", () => {
      popup.remove();
    });

    markersById[antenna.id] = marker;  
  });
});
}; 

export function showMarker(id: string): void {
  const marker = markersById[id];
  if (!marker) return;

  marker.getElement().style.display = "block";
}

export function hideMarker(id: string): void {
  const marker = markersById[id];
  if (!marker) return;

  marker.getElement().style.display = "none";
}

