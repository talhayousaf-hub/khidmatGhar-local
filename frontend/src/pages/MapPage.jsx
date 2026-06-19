import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { theme } from "../data/data";
import Btn from "../components/Btn";

// Fix marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function LocationPicker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });
  return position ? (
    <Marker position={position}>
      <Popup>Aapki location ✅</Popup>
    </Marker>
  ) : null;
}

function MapPage({ setPage, onLocationSelect }) {
  const [position, setPosition] = useState(null);
  const [address, setAddress] = useState("");

  const lahore = [31.5204, 74.3587];

  const handleConfirm = () => {
    if (position) {
      if (onLocationSelect) {
        onLocationSelect({ lat: position[0], lng: position[1], address });
      }
      setPage("booking");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: theme.bg }}>
      
      {/* Header */}
      <div style={{ background: "#fff", padding: "16px 20px", borderBottom: "1px solid " + theme.border, display: "flex", alignItems: "center", gap: 14 }}>
        <button onClick={() => setPage("booking")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: theme.textMuted }}>←</button>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: theme.dark }}>Apni Location Choose Karo</div>
          <div style={{ fontSize: 12, color: theme.textMuted }}>Map pe click karo apni location set karne ke liye</div>
        </div>
      </div>

      {/* Search Bar */}
      <div style={{ padding: "12px 16px", background: "#fff", borderBottom: "1px solid " + theme.border }}>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            value={address}
            onChange={e => setAddress(e.target.value)}
            placeholder="📍 Ghar ka address likho... (e.g. Gulberg, Lahore)"
            style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: "1.5px solid " + theme.borderMid, fontSize: 14, outline: "none", fontFamily: "Outfit, sans-serif", color: theme.text }}
          />
        </div>
      </div>

      {/* Map */}
      <div style={{ height: "calc(100vh - 200px)" }}>
        <MapContainer center={lahore} zoom={13} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationPicker position={position} setPosition={setPosition} />
        </MapContainer>
      </div>

      {/* Bottom Bar */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", padding: "12px 16px", borderTop: "1px solid " + theme.border }}>
        {position ? (
          <div>
            <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 8 }}>
              📍 Selected: {position[0].toFixed(4)}, {position[1].toFixed(4)}
            </div>
            <Btn onClick={handleConfirm} style={{ width: "100%", padding: "14px", fontSize: 15 }}>
              Is Location Ko Confirm Karo ✓
            </Btn>
          </div>
        ) : (
          <div style={{ textAlign: "center", color: theme.textMuted, fontSize: 13, padding: "8px 0" }}>
            📍 Map pe kisi bhi jagah click karo apni location set karne ke liye
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;
