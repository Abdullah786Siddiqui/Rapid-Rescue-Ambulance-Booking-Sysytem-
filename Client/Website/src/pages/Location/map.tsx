// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { useState } from "react";

// Attach to window
window.Pusher = Pusher;

window.Echo = new Echo({
  broadcaster: "reverb",
  key: "f5fo2aefzxjtimdadfd7",
  wsHost: window.location.hostname, // localhost by default
  wsPort: 8080,
  wssPort: 8080,
  forceTLS: false,
  enabledTransports: ["ws", "wss"],
  authEndpoint: "http://localhost:8000/broadcasting/auth",
  auth: {
    headers: {
      Authorization:
        "Bearer 1|7gLox1EleEADuSy4LG9BF4f94NjBz6obEj3wISQI874bf0d5",
    },
  },
});

const Map = () => {
  // const [msg, setMsg] = useState(null);

  window.Echo.channel("my-public-channel").listen("PublicChannelEvent", (e) => {
         console.log(e);


  });

  window.Echo.private("my-private-channel.user.1").listen(
    "PrivateChannelEvent",
    (e) => {
      console.log(e);

    }
  );


  // // Manual markers
  // const markers = [
  //   { lat: 31.5204, lng: 74.3587, name: "Lahore" },
  //   { lat: 24.8607, lng: 67.0011, name: "Karachi" },
  //   { lat: 33.6844, lng: 73.0479, name: "Islamabad" },
  //   { lat: 25.396, lng: 68.3578, name: "Hyderabad" },
  // ];

///return (
  // <h1 className="text-2xl text-black text-center mt-3">Socket Message : {msg}</h1>

  //   <MapContainer
  //     className="mt-10"
  //     center={[30.3753, 69.3451]}
  //     zoom={5}
  //     style={{ height: "500px", width: "100%" }}
  //   >
  //     <TileLayer
  //       url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
  //       attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
  //     />

  //     {markers.map((m, idx) => (
  //       <Marker key={idx} position={[m.lat, m.lng]}>
  //         <Popup>{m.name}</Popup>
  //       </Marker>
  //     ))}
  //   </MapContainer>
//);
};

export default Map;
